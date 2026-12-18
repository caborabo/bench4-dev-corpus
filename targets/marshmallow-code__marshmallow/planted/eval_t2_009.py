# /// script
# requires-python = ">=3.11"
# dependencies = [
#     "marshmallow",
# ]
# ///
from marshmallow import Schema, fields


def camelcase(s):
    parts = iter(s.split("_"))
    return next(parts) + "".join(i.title() for i in parts)


class CamelCaseSchema(Schema):
    """Schema that uses camel-case for its external representation
    and snake-case for its internal representation.
    """

    def on_bind_field(self, field_name, field_obj):
        field_obj.data_key = camelcase(field_obj.data_key or field_name)


# -----------------------------------------------------------------------------


class UserSchema(CamelCaseSchema):
    first_name = fields.Str(required=True)
    last_name = fields.Str(required=True)


schema = UserSchema()
loaded = schema.load({"firstName": "David", "lastName": "Bowie"})
print("Loaded data:")
print(loaded)
dumped = schema.dump(loaded)
print("Dumped data:")
print(dumped)

async def upsert_item(
    renamed_v2_42: str,
    renamed_v4_64: Annotated[str | None, Body()] = None,
    renamed_v5_38: Annotated[int | None, Body()] = None,
):
    if renamed_v2_42 in renamed_v3_26:
        renamed_v1_24 = renamed_v3_26[renamed_v2_42]
        renamed_v1_24["name"] = renamed_v4_64
        renamed_v1_24["size"] = renamed_v5_38
        return renamed_v1_24
    else:
        renamed_v1_24 = {"name": renamed_v4_64, "size": renamed_v5_38}
        renamed_v3_26[renamed_v2_42] = renamed_v1_24
        return JSONResponse(status_code=status.HTTP_201_CREATED, renamed_v0_59=renamed_v1_24)

