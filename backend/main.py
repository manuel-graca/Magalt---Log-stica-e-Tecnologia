"""
Aplicação principal FastAPI da MAGALT – Logística e Tecnologia.
Fornece endpoints REST para verificação de saúde, captação de cotações/contactos,
candidaturas de emprego/estágio com persistência SQLite e consulta autenticada.
"""

import logging
import os
import secrets
import smtplib
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from email.message import EmailMessage
from typing import List

from dotenv import load_dotenv
from fastapi import BackgroundTasks, Depends, FastAPI, Header, HTTPException, Response, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import CareerApplication, Lead, get_db, init_db
from schemas import (
    CareerApplicationCreate,
    CareerApplicationOut,
    ContactCreate,
    ContactResponse,
    HealthResponse,
    LeadOut,
)

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("magalt.api")

ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "").strip()
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173"
    ).split(",")
    if origin.strip()
]


def _sanitizar_cabecalho_email(texto: str) -> str:
    """Previne injecção de cabeçalhos SMTP removendo quebras de linha."""
    return texto.replace("\r", " ").replace("\n", " ").strip()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Inicializa as tabelas SQLite no arranque do servidor."""
    init_db()
    logger.info("Base de dados SQLite inicializada com sucesso.")
    yield


app = FastAPI(
    title="API MAGALT – Logística e Tecnologia",
    description="Serviço REST para recepção de solicitações comerciais, propostas, pré-inscrições e candidaturas.",
    version="1.2.0",
    lifespan=lifespan,
)

# Configuração restritiva de CORS para comunicar com o Front-end autorizado
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-API-Key", "Authorization"],
)


def disparar_notificacao_email(lead_dados: dict) -> None:
    """
    Tarefa em segundo plano preparada para envio de notificação por e-mail
    via SMTP sempre que uma nova cotação ou pré-inscrição for recebida.
    """
    smtp_host = os.getenv("SMTP_HOST")
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    destino = os.getenv("NOTIFICATION_EMAIL", "geral@magalt.com")

    if not (smtp_host and smtp_user and smtp_password):
        logger.info(
            "Notificação por e-mail registada em log (SMTP não configurado) para protocolo %s.",
            lead_dados.get("protocolo"),
        )
        return

    try:
        msg = EmailMessage()
        protocolo_seguro = _sanitizar_cabecalho_email(str(lead_dados["protocolo"]))
        area_segura = _sanitizar_cabecalho_email(str(lead_dados["area_interesse"]))
        msg["Subject"] = (
            f"[MAGALT Portal] Nova Solicitação ({protocolo_seguro}) - {area_segura}"
        )
        msg["From"] = smtp_user
        msg["To"] = destino
        msg.set_content(
            f"Protocolo: {protocolo_seguro}\n"
            f"Área: {area_segura}\n"
            f"Serviço: {lead_dados['servico_especifico']}\n"
            f"Nome: {lead_dados['nome_completo']}\n"
            f"Empresa: {lead_dados.get('empresa') or 'Não informada'}\n"
            f"Telefone/WhatsApp: {lead_dados['telefone']}\n"
            f"E-mail: {lead_dados['email']}\n\n"
            f"Descrição da necessidade:\n{lead_dados['descricao']}\n"
        )

        smtp_port = int(os.getenv("SMTP_PORT", "587"))
        with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
        logger.info("E-mail de notificação enviado para %s.", destino)
    except Exception as exc:
        logger.error("Falha ao enviar notificação SMTP: %s", exc)


def verificar_chave_api(x_api_key: str = Header(..., alias="X-API-Key")) -> str:
    """
    Valida a chave administrativa configurada em variável de ambiente usando
    comparação de tempo constante. Recusa acesso se ADMIN_API_KEY não estiver definida.
    """
    if not ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Acesso administrativo indisponível: configure ADMIN_API_KEY no servidor.",
        )
    if not secrets.compare_digest(x_api_key, ADMIN_API_KEY):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Chave de API inválida ou sem autorização.",
        )
    return x_api_key


@app.get("/api/health", response_model=HealthResponse, tags=["Sistema"])
def health_check():
    """Endpoint de verificação de disponibilidade do servidor FastAPI."""
    return HealthResponse(
        status="ok",
        servico="MAGALT API",
        versao="1.2.0",
        timestamp=datetime.now(timezone.utc),
    )


@app.post(
    "/api/contact",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Solicitações"],
)
def criar_contacto(
    payload: ContactCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """
    Recebe, valida e persiste na base de dados SQLite uma solicitação de proposta,
    contacto empresarial, cotação de produtos ou pré-inscrição na Academia.
    """
    data_codigo = datetime.now(timezone.utc).strftime("%y%m%d")
    sufixo = secrets.token_hex(2).upper()
    protocolo = f"MGL-{data_codigo}-{sufixo}"

    novo_lead = Lead(
        protocolo=protocolo,
        area_interesse=payload.area_interesse,
        servico_especifico=payload.servico_especifico,
        nome_completo=payload.nome_completo,
        empresa=(payload.empresa or "").strip(),
        telefone=payload.telefone,
        email=str(payload.email).lower(),
        descricao=payload.descricao,
        origem="website_magalt",
        estado="pendente",
    )

    db.add(novo_lead)
    db.commit()
    db.refresh(novo_lead)

    background_tasks.add_task(
        disparar_notificacao_email,
        {
            "protocolo": novo_lead.protocolo,
            "area_interesse": novo_lead.area_interesse,
            "servico_especifico": novo_lead.servico_especifico,
            "nome_completo": novo_lead.nome_completo,
            "empresa": novo_lead.empresa,
            "telefone": novo_lead.telefone,
            "email": novo_lead.email,
            "descricao": novo_lead.descricao,
        },
    )

    return ContactResponse(
        sucesso=True,
        mensagem="Solicitação registada com sucesso. A nossa equipa comercial responderá brevemente.",
        protocolo=novo_lead.protocolo,
        id=novo_lead.id,
        criado_em=novo_lead.criado_em,
    )


@app.post(
    "/api/careers/apply",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Carreiras"],
)
def criar_candidatura(
    payload: CareerApplicationCreate,
    db: Session = Depends(get_db),
):
    """Recebe, valida e regista candidaturas a emprego e estágios na MAGALT."""
    data_codigo = datetime.now(timezone.utc).strftime("%y%m%d")
    sufixo = secrets.token_hex(2).upper()
    protocolo = f"MGL-RH-{data_codigo}-{sufixo}"

    nova_candidatura = CareerApplication(
        protocolo=protocolo,
        tipo_candidatura=payload.tipo_candidatura,
        vaga_area=payload.vaga_area,
        nome_completo=payload.nome_completo,
        telefone=payload.telefone,
        email=str(payload.email).lower(),
        nivel_academico=payload.nivel_academico,
        experiencia=payload.experiencia,
        portfolio_cv_url=payload.portfolio_cv_url or "",
        mensagem=payload.mensagem,
        estado="recebida",
    )

    db.add(nova_candidatura)
    db.commit()
    db.refresh(nova_candidatura)

    return ContactResponse(
        sucesso=True,
        mensagem="Candidatura registada com sucesso na equipa de Capital Humano da MAGALT.",
        protocolo=nova_candidatura.protocolo,
        id=nova_candidatura.id,
        criado_em=nova_candidatura.criado_em,
    )


@app.get(
    "/api/leads",
    response_model=List[LeadOut],
    dependencies=[Depends(verificar_chave_api)],
    tags=["Administração"],
)
def listar_leads(response: Response, limit: int = 50, db: Session = Depends(get_db)):
    """
    Lista as solicitações registadas por ordem decrescente de criação.
    Requer o cabeçalho HTTP `X-API-Key` válido.
    """
    response.headers["Cache-Control"] = "no-store"
    limite_seguro = max(1, min(limit, 200))
    leads = db.query(Lead).order_by(Lead.id.desc()).limit(limite_seguro).all()
    return leads


@app.get(
    "/api/careers",
    response_model=List[CareerApplicationOut],
    dependencies=[Depends(verificar_chave_api)],
    tags=["Administração"],
)
def listar_candidaturas(response: Response, limit: int = 50, db: Session = Depends(get_db)):
    """
    Lista as candidaturas de emprego e estágio recebidas.
    Requer o cabeçalho HTTP `X-API-Key` válido.
    """
    response.headers["Cache-Control"] = "no-store"
    limite_seguro = max(1, min(limit, 200))
    return (
        db.query(CareerApplication)
        .order_by(CareerApplication.id.desc())
        .limit(limite_seguro)
        .all()
    )
