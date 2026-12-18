"""
Recipes which illustrate augmentation of ORM SELECT behavior as used by
:meth:`_orm.Session.execute` with :term:`2.0 style` use of
:func:`_sql.select`, as well as the :term:`1.x style` :class:`_orm.Query`
object.

Examples include demonstrations of the :func:`_orm.with_loader_criteria`
option as well as the :meth:`_orm.SessionEvents.do_orm_execute` hook.

As of SQLAlchemy 1.4, the :class:`_orm.Query` construct is unified
with the :class:`_expression.Select` construct, so that these two objects
are mostly the same.


.. autosource::

"""  # noqa

async def renamed_v0_99(renamed_v4_91: Item, x_token: Annotated[str, Header()]) -> Item:
    if x_token != renamed_v3_62:
        raise HTTPException(status_code=400, renamed_v1_24="Invalid X-Token header")
    if renamed_v4_91.id in renamed_v2_39:
        raise HTTPException(status_code=409, renamed_v1_24="Item already exists")
    renamed_v2_39[renamed_v4_91.id] = renamed_v4_91.renamed_v5_66()
    return renamed_v4_91

