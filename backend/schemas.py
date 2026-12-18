"""
Esquemas Pydantic para validação de entrada e serialização de saída da API MAGALT.
Garante integridade nos pedidos de cotação, contacto, pré-inscrição e candidaturas.
"""

import re
from datetime import datetime
from typing import Literal, Optional
from urllib.parse import urlparse
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


AreasValidas = Literal[
    "Serviços Logísticos",
    "Tecnologia da Informação",
    "Academia Profissional",
    "Produtos Comerciais",
]

TiposCandidaturaValidos = Literal[
    "Emprego",
    "Estágio Profissional",
    "Estágio Curricular",
]

_CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def _limpar_texto(valor: str) -> str:
    return _CONTROL_CHARS_RE.sub("", valor).strip()


class ContactCreate(BaseModel):
    """Esquema de validação para submissão do formulário de cotação/contacto."""

    area_interesse: AreasValidas = Field(
        ...,
        description="Área principal pretendida (Logística, TI, Academia ou Produtos Comerciais).",
    )
    servico_especifico: str = Field(
        ...,
        min_length=2,
        max_length=140,
        description="Serviço, produto ou programa de formação específico.",
    )
    nome_completo: str = Field(
        ...,
        min_length=3,
        max_length=120,
        description="Nome completo do solicitante.",
    )
    empresa: Optional[str] = Field(
        default="",
        max_length=140,
        description="Nome da empresa ou instituição (opcional).",
    )
    telefone: str = Field(
        ...,
        min_length=8,
        max_length=40,
        description="Número de telefone ou WhatsApp (formato angolano ou internacional).",
    )
    email: EmailStr = Field(
        ...,
        description="Endereço de correio electrónico válido.",
    )
    descricao: str = Field(
        ...,
        min_length=10,
        max_length=2000,
        description="Descrição detalhada da necessidade ou objectivo.",
    )

    @field_validator("nome_completo", "servico_especifico", "descricao")
    @classmethod
    def limpar_espacos(cls, valor: str) -> str:
        texto = _limpar_texto(valor)
        if not texto:
            raise ValueError("Este campo não pode estar vazio.")
        return texto

    @field_validator("empresa")
    @classmethod
    def limpar_empresa(cls, valor: Optional[str]) -> str:
        return _limpar_texto(valor or "")

    @field_validator("telefone")
    @classmethod
    def validar_telefone(cls, valor: str) -> str:
        limpo = re.sub(r"[\s\-\(\)]", "", valor.strip())
        if not re.match(r"^\+?[0-9]{8,15}$", limpo):
            raise ValueError(
                "Indique um número de telefone/WhatsApp válido (ex: +244 972 308 005)."
            )
        return valor.strip()


class CareerApplicationCreate(BaseModel):
    """Esquema de validação para candidaturas a emprego e estágios."""

    tipo_candidatura: TiposCandidaturaValidos
    vaga_area: str = Field(..., min_length=2, max_length=140)
    nome_completo: str = Field(..., min_length=3, max_length=120)
    telefone: str = Field(..., min_length=8, max_length=40)
    email: EmailStr
    nivel_academico: str = Field(..., min_length=2, max_length=120)
    experiencia: str = Field(..., min_length=1, max_length=120)
    portfolio_cv_url: Optional[str] = Field(default="", max_length=260)
    mensagem: str = Field(..., min_length=15, max_length=2500)

    @field_validator(
        "vaga_area",
        "nome_completo",
        "nivel_academico",
        "experiencia",
        "mensagem",
    )
    @classmethod
    def limpar_campos(cls, valor: str) -> str:
        texto = _limpar_texto(valor)
        if not texto:
            raise ValueError("Este campo não pode estar vazio.")
        return texto

    @field_validator("telefone")
    @classmethod
    def validar_telefone_candidato(cls, valor: str) -> str:
        limpo = re.sub(r"[\s\-\(\)]", "", valor.strip())
        if not re.match(r"^\+?[0-9]{8,15}$", limpo):
            raise ValueError(
                "Indique um número de telefone/WhatsApp válido (ex: +244 972 308 005)."
            )
        return valor.strip()

    @field_validator("portfolio_cv_url")
    @classmethod
    def validar_url_cv(cls, valor: Optional[str]) -> str:
        texto = _limpar_texto(valor or "")
        if not texto:
            return ""
        parsed = urlparse(texto)
        if parsed.scheme.lower() not in ("http", "https") or not parsed.netloc:
            raise ValueError(
                "O link do CV ou portfólio deve iniciar por https:// ou http://."
            )
        return texto


class ContactResponse(BaseModel):
    """Resposta devolvida ao cliente após registo bem-sucedido da solicitação."""

    sucesso: bool
    mensagem: str
    protocolo: str
    id: int
    criado_em: datetime


class LeadOut(BaseModel):
    """Representação completa de uma solicitação armazenada na base de dados."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    protocolo: str
    area_interesse: str
    servico_especifico: str
    nome_completo: str
    empresa: Optional[str] = ""
    telefone: str
    email: str
    descricao: str
    origem: str
    estado: str
    criado_em: datetime


class CareerApplicationOut(BaseModel):
    """Representação de uma candidatura de emprego ou estágio."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    protocolo: str
    tipo_candidatura: str
    vaga_area: str
    nome_completo: str
    telefone: str
    email: str
    nivel_academico: str
    experiencia: str
    portfolio_cv_url: Optional[str] = ""
    mensagem: str
    estado: str
    criado_em: datetime


class HealthResponse(BaseModel):
    """Estado de funcionamento da API."""

    status: str
    servico: str
    versao: str
    timestamp: datetime
