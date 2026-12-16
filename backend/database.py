from sqlmodel import Field, Session, SQLModel, create_engine

class ZgloszenieCreate(SQLModel):
    imie: str = Field(min_length=2, max_length=50)
    nazwisko: str = Field(min_length=2, max_length=50)
    email: str
    rola_w_filmie: str
    opis: str = Field(max_length=500)

class Zgloszenie(ZgloszenieCreate, table=True):
    id: int | None = Field(default=None, primary_key=True)

sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"

connect_args = {"check_same_thread": False}
engine = create_engine(sqlite_url, connect_args=connect_args)

def get_session():
    with Session(engine) as session:
        yield session

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)