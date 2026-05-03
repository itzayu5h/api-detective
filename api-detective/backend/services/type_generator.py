def get_type_name(key: str) -> str:
    # Convert string to PascalCase
    parts = key.replace("-", "_").split("_")
    return "".join(p.capitalize() for p in parts if p)

def generate_typescript_types(data: dict | list, root_name: str = "API") -> tuple[str, list[str]]:
    interfaces = {}
    interface_names = []

    def infer_type(value, key: str = "Item") -> str:
        if isinstance(value, str):
            return "string"
        elif isinstance(value, bool):
            return "boolean"
        elif isinstance(value, int) or isinstance(value, float):
            return "number"
        elif value is None:
            return "any"
        elif isinstance(value, dict):
            name = get_type_name(key)
            if name not in interfaces:
                interfaces[name] = value
                interface_names.append(name)
            return name
        elif isinstance(value, list):
            if not value:
                return "any[]"
            types = set()
            for item in value:
                types.add(infer_type(item, key))
            if len(types) == 1:
                return f"{list(types)[0]}[]"
            return f"({(' | '.join(sorted(types)))})[]"
        return "any"

    def build_interface(name: str, obj: dict) -> str:
        lines = [f"export interface {name} {{"]
        for k, v in obj.items():
            is_optional = v is None
            opt_flag = "?" if is_optional else ""
            t = infer_type(v, k)
            lines.append(f"  {k}{opt_flag}: {t};")
        lines.append("}")
        return "\n".join(lines)

    root_type_name = get_type_name(root_name)
    if isinstance(data, list):
        # Data is a list
        item_type = infer_type(data, root_name)
        # item_type will be something like "RootName[]" if it's objects
    else:
        interfaces[root_type_name] = data
        if root_type_name not in interface_names:
            interface_names.append(root_type_name)

    # Resolve interfaces iteratively
    output_interfaces = []
    processed = set()
    
    # We use a while loop because infer_type inside build_interface might add new interfaces to the dict
    while len(processed) < len(interfaces):
        for name in list(interfaces.keys()):
            if name not in processed:
                obj = interfaces[name]
                if isinstance(obj, dict):
                    output_interfaces.append(build_interface(name, obj))
                processed.add(name)

    return "\n\n".join(output_interfaces), list(processed)
