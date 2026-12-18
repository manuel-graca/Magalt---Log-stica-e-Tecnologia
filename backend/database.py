"""
Módulo de base de dados (SQLAlchemy + SQLite) para a plataforma MAGALT.
Responsável pela ligação à base de dados local e definição do modelo ORM de contactos/cotações.
"""

import os
from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, Integer, String, Text, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# URL de ligação à base de dados SQLite (pode ser substituída via variável de ambiente)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./magalt.db")

# Para SQLite é necessário check_same_thread=False devido às requisições assíncronas do FastAPI
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args, echo=False)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


class Lead(Base):
    """
    Modelo ORM que representa uma solicitação de cotação, contacto comercial
    ou pré-inscrição na Academia Profissional MAGALT.
    """

    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    protocolo = Column(String(32), unique=True, index=True, nullable=False)
    area_interesse = Column(String(80), nullable=False)
    servico_especifico = Column(String(140), nullable=False)
    nome_completo = Column(String(120), nullable=False)
    empresa = Column(String(140), nullable=True, default="")
    telefone = Column(String(40), nullable=False)
    email = Column(String(140), nullable=False, index=True)
    descricao = Column(Text, nullable=False)
    origem = Column(String(60), nullable=False, default="website_magalt")
    estado = Column(String(40), nullable=False, default="pendente")
    criado_em = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )


class CareerApplication(Base):
    """
    Modelo ORM para candidaturas de emprego e vagas de estágio na MAGALT.
    """

    __tablename__ = "career_applications"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    protocolo = Column(String(32), unique=True, index=True, nullable=False)
    tipo_candidatura = Column(String(60), nullable=False)
    vaga_area = Column(String(140), nullable=False)
    nome_completo = Column(String(120), nullable=False)
    telefone = Column(String(40), nullable=False)
    email = Column(String(140), nullable=False, index=True)
    nivel_academico = Column(String(120), nullable=False)
    experiencia = Column(String(120), nullable=False)
    portfolio_cv_url = Column(String(260), nullable=True, default="")
    mensagem = Column(Text, nullable=False)
    estado = Column(String(40), nullable=False, default="recebida")
    criado_em = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )


def init_db() -> None:
    """Cria as tabelas na base de dados SQLite caso ainda não existam."""
    Base.metadata.create_all(bind=engine)


def get_db():
    """Dependência FastAPI para fornecer uma sessão de base de dados por pedido."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
