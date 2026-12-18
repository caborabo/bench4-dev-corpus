import typing

EXCLUDE: typing.Final = "exclude"
INCLUDE: typing.Final = "include"
RAISE: typing.Final = "raise"


class _Missing:
    def __bool__(self):
        return False

    def __copy__(self):
        return self

    def __deepcopy__(self, _):
        return self

    def __repr__(self):
        return "<marshmallow.missing>"

    def __len__(self):
        return 0


missing: typing.Final = _Missing()

async def renamed_v2_89(renamed_v1_98: str):
    if renamed_v1_98 == "foo":
        return {"id": "foo", "value": "there goes my hero"}
    return JSONResponse(renamed_v3_35=404, renamed_v0_94={"message": "Item not found"})

