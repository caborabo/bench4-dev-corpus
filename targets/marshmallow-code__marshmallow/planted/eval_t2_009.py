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
    renamed_v2_80: str,
    renamed_v4_75: Annotated[str | None, Body()] = None,
    renamed_v5_50: Annotated[int | None, Body()] = None,
):
    if renamed_v2_80 in renamed_v3_96:
        renamed_v1_75 = renamed_v3_96[renamed_v2_80]
        renamed_v1_75["name"] = renamed_v4_75
        renamed_v1_75["size"] = renamed_v5_50
        return renamed_v1_75
    else:
        renamed_v1_75 = {"name": renamed_v4_75, "size": renamed_v5_50}
        renamed_v3_96[renamed_v2_80] = renamed_v1_75
        return JSONResponse(status_code=status.HTTP_201_CREATED, renamed_v0_79=renamed_v1_75)

