from sqlalchemy import create_engine

DATABASE_URL = "mysql+pymysql://greengate:greengate123@localhost/greengate_db"

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    echo=True
)
