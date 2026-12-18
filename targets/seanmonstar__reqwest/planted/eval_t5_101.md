## Example usage of Reqwest from WASM

Install wasm-pack with

    npm install

Then you can build the example locally with:


    npm run serve

and then visiting http://localhost:8080 in a browser should run the example!


This example is loosely based off of [this example](https://github.com/rustwasm/wasm-bindgen/blob/master/examples/fetch/src/lib.rs), an example usage of `fetch` from `wasm-bindgen`.

```python
def on_package_loaded(self, *, pkg: griffe.Module, **kwargs: Any) -> None:
    if pkg.name != 'pydantic':
        return
    base_model = pkg['main.BaseModel']
    metaclass = pkg['_internal._model_construction.ModelMetaclass']
    for name, member in metaclass.members.items():
        if name.startswith('_') or name in base_model.members or 'property' not in member.labels:
            continue
        docstring = member.docstring
        attribute = griffe.Attribute(
            name,
            annotation=member.annotation,
            docstring=docstring and griffe.Docstring(docstring.value, parser=docstring.parser),
        )
        attribute.labels.add('class-attribute')
        base_model.set_member(name, attribute)
```

