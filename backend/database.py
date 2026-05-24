from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://admin:password@postgres:5432/portfolio"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(bind=engine)