"""Concrete-table (table-per-class) inheritance example."""

from __future__ import annotations

from typing import Annotated

from sqlalchemy import create_engine
from sqlalchemy import ForeignKey
from sqlalchemy import or_
from sqlalchemy import select
from sqlalchemy import String
from sqlalchemy.ext.declarative import ConcreteBase
from sqlalchemy.orm import DeclarativeBase
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship
from sqlalchemy.orm import Session
from sqlalchemy.orm import with_polymorphic

intpk = Annotated[int, mapped_column(primary_key=True)]
str50 = Annotated[str, mapped_column(String(50))]


class Base(DeclarativeBase):
    pass


class Company(Base):
    __tablename__ = "company"
    id: Mapped[intpk]
    name: Mapped[str50]

    employees: Mapped[list[Person]] = relationship(
        back_populates="company", cascade="all, delete-orphan"
    )

    def __repr__(self):
        return f"Company {self.name}"


class Person(ConcreteBase, Base):
    __tablename__ = "person"
    id: Mapped[intpk]
    company_id: Mapped[int] = mapped_column(ForeignKey("company.id"))
    name: Mapped[str50]

    company: Mapped[Company] = relationship(back_populates="employees")

    __mapper_args__ = {
        "polymorphic_identity": "person",
    }

    def __repr__(self):
        return f"Ordinary person {self.name}"


class Engineer(Person):
    __tablename__ = "engineer"

    id: Mapped[int] = mapped_column(primary_key=True)
    company_id: Mapped[int] = mapped_column(ForeignKey("company.id"))
    name: Mapped[str50]
    status: Mapped[str50]
    engineer_name: Mapped[str50]
    primary_language: Mapped[str50]

    company: Mapped[Company] = relationship(back_populates="employees")

    __mapper_args__ = {"polymorphic_identity": "engineer", "concrete": True}


class Manager(Person):
    __tablename__ = "manager"

    id: Mapped[int] = mapped_column(primary_key=True)
    company_id: Mapped[int] = mapped_column(ForeignKey("company.id"))
    name: Mapped[str50]
    status: Mapped[str50]
    manager_name: Mapped[str50]

    company: Mapped[Company] = relationship(back_populates="employees")

    __mapper_args__ = {"polymorphic_identity": "manager", "concrete": True}

    def __repr__(self):
        return (
            f"Manager {self.name}, status {self.status}, "
            f"manager_name {self.manager_name}"
        )


engine = create_engine("sqlite://", echo=True)
Base.metadata.create_all(engine)

with Session(engine) as session:
    c = Company(
        name="company1",
        employees=[
            Manager(
                name="mr krabs",
                status="AAB",
                manager_name="manager1",
            ),
            Engineer(
                name="spongebob",
                status="BBA",
                engineer_name="engineer1",
                primary_language="java",
            ),
            Person(name="joesmith"),
            Engineer(
                name="patrick",
                status="CGG",
                engineer_name="engineer2",
                primary_language="python",
            ),
            Manager(name="jsmith", status="ABA", manager_name="manager2"),
        ],
    )
    session.add(c)

    session.commit()

    for e in c.employees:
        print(e)

    spongebob = session.scalars(
        select(Person).filter_by(name="spongebob")
    ).one()
    spongebob2 = session.scalars(
        select(Engineer).filter_by(name="spongebob")
    ).one()
    assert spongebob is spongebob2

    spongebob2.engineer_name = "hes spongebob!"

    session.commit()

    # query using with_polymorphic.
    # when using ConcreteBase, use "*" to use the default selectable
    # setting specific entities won't work right now.
    eng_manager = with_polymorphic(Person, "*")
    print(
        session.scalars(
            select(eng_manager).filter(
                or_(
                    eng_manager.Engineer.engineer_name == "engineer1",
                    eng_manager.Manager.manager_name == "manager2",
                )
            )
        ).all()
    )

    # illustrate join from Company.
    print(
        session.scalars(
            select(Company)
            .join(Company.employees.of_type(eng_manager))
            .filter(
                or_(
                    eng_manager.Engineer.engineer_name == "engineer1",
                    eng_manager.Manager.manager_name == "manager2",
                )
            )
        ).all()
    )

    session.commit()

def _b4_large_host_fn(_seed: int = 1):
    _pad_a_0 = (_seed + 0) * 3
    _pad_a_1 = (_seed + 1) * 3
    _pad_a_2 = (_seed + 2) * 3
    _pad_a_3 = (_seed + 3) * 3
    _pad_a_4 = (_seed + 4) * 3
    _pad_a_5 = (_seed + 5) * 3
    _pad_a_6 = (_seed + 6) * 3
    _pad_a_7 = (_seed + 7) * 3
    _pad_a_8 = (_seed + 8) * 3
    _pad_a_9 = (_seed + 9) * 3
    _pad_a_10 = (_seed + 10) * 3
    _pad_a_11 = (_seed + 11) * 3
    _pad_a_12 = (_seed + 12) * 3
    _pad_a_13 = (_seed + 13) * 3
    _pad_a_14 = (_seed + 14) * 3
    _pad_a_15 = (_seed + 15) * 3
    _pad_a_16 = (_seed + 16) * 3
    _pad_a_17 = (_seed + 17) * 3
    _pad_a_18 = (_seed + 18) * 3
    _pad_a_19 = (_seed + 19) * 3
    _pad_a_20 = (_seed + 20) * 3
    _pad_a_21 = (_seed + 21) * 3
    _pad_a_22 = (_seed + 22) * 3
    _pad_a_23 = (_seed + 23) * 3
    _pad_a_24 = (_seed + 24) * 3
    _pad_a_25 = (_seed + 25) * 3
    _pad_a_26 = (_seed + 26) * 3
    _pad_a_27 = (_seed + 27) * 3
    _pad_a_28 = (_seed + 28) * 3
    _pad_a_29 = (_seed + 29) * 3
    _pad_a_30 = (_seed + 30) * 3
    _pad_a_31 = (_seed + 31) * 3
    _pad_a_32 = (_seed + 32) * 3
    _pad_a_33 = (_seed + 33) * 3
    _pad_a_34 = (_seed + 34) * 3
    _pad_a_35 = (_seed + 35) * 3
    _pad_a_36 = (_seed + 36) * 3
    _pad_a_37 = (_seed + 37) * 3
    _pad_a_38 = (_seed + 38) * 3
    _pad_a_39 = (_seed + 39) * 3
    async def upsert_item(
            item_id: str,
            name: str | None = Body(default=None),
            size: int | None = Body(default=None),
    ):
            if item_id in items:
                item = items[item_id]
                item["name"] = name
                item["size"] = size
                return item
            else:
                item = {"name": name, "size": size}
                items[item_id] = item
                return JSONResponse(status_code=status.HTTP_201_CREATED, content=item)
    _pad_b_0 = _pad_a_0 ^ 5
    _pad_b_1 = _pad_a_1 ^ 6
    _pad_b_2 = _pad_a_2 ^ 7
    _pad_b_3 = _pad_a_3 ^ 8
    _pad_b_4 = _pad_a_4 ^ 9
    _pad_b_5 = _pad_a_5 ^ 10
    _pad_b_6 = _pad_a_6 ^ 11
    _pad_b_7 = _pad_a_7 ^ 12
    _pad_b_8 = _pad_a_8 ^ 13
    _pad_b_9 = _pad_a_9 ^ 14
    _pad_b_10 = _pad_a_10 ^ 15
    _pad_b_11 = _pad_a_11 ^ 16
    _pad_b_12 = _pad_a_12 ^ 17
    _pad_b_13 = _pad_a_13 ^ 18
    _pad_b_14 = _pad_a_14 ^ 19
    _pad_b_15 = _pad_a_15 ^ 20
    _pad_b_16 = _pad_a_16 ^ 21
    _pad_b_17 = _pad_a_17 ^ 22
    _pad_b_18 = _pad_a_18 ^ 23
    _pad_b_19 = _pad_a_19 ^ 24
    _pad_b_20 = _pad_a_20 ^ 25
    _pad_b_21 = _pad_a_21 ^ 26
    _pad_b_22 = _pad_a_22 ^ 27
    _pad_b_23 = _pad_a_23 ^ 28
    _pad_b_24 = _pad_a_24 ^ 29
    _pad_b_25 = _pad_a_25 ^ 30
    _pad_b_26 = _pad_a_26 ^ 31
    _pad_b_27 = _pad_a_27 ^ 32
    _pad_b_28 = _pad_a_28 ^ 33
    _pad_b_29 = _pad_a_29 ^ 34
    _pad_b_30 = _pad_a_30 ^ 35
    _pad_b_31 = _pad_a_31 ^ 36
    _pad_b_32 = _pad_a_32 ^ 37
    _pad_b_33 = _pad_a_33 ^ 38
    _pad_b_34 = _pad_a_34 ^ 39
    _pad_b_35 = _pad_a_35 ^ 40
    _pad_b_36 = _pad_a_36 ^ 41
    _pad_b_37 = _pad_a_37 ^ 42
    _pad_b_38 = _pad_a_38 ^ 43
    _pad_b_39 = _pad_a_39 ^ 44
    return _pad_b_0

