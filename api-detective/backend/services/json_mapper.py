def map_json(data: dict | list) -> list[dict]:
    result = []
    
    def process(value, key: str, path: str, depth: int):
        is_array = isinstance(value, list)
        is_dict = isinstance(value, dict)
        nullable = value is None
        
        # Determine type string
        if isinstance(value, str):
            t = "string"
        elif isinstance(value, bool):
            t = "boolean"
        elif isinstance(value, int) or isinstance(value, float):
            t = "number"
        elif nullable:
            t = "null"
        elif is_array:
            t = "array"
        elif is_dict:
            t = "object"
        else:
            t = "unknown"
            
        has_children = is_array or is_dict
        
        item = {
            "key": key,
            "type": t,
            "path": path,
            "depth": depth,
            "nullable": nullable,
            "is_array": is_array,
            "has_children": has_children,
            "children": []
        }
        
        if is_dict:
            for k, v in value.items():
                child_path = f"{path}.{k}" if path else k
                item["children"].append(process(v, k, child_path, depth + 1))
        elif is_array and len(value) > 0:
            # Just take the first item to represent the array structure
            v = value[0]
            child_path = f"{path}[0]"
            item["children"].append(process(v, "0", child_path, depth + 1))
            
        return item

    if isinstance(data, dict):
        for k, v in data.items():
            result.append(process(v, k, k, 0))
    elif isinstance(data, list):
        if data:
            result.append(process(data[0], "0", "[0]", 0))
            
    return result
