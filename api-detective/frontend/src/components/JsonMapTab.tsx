import * as React from "react"
import { Badge } from "./ui/badge-2"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./ui/collapsible-1"

const getBadgeVariant = (type: string) => {
  switch(type) {
    case "string": return "info"
    case "number": return "warning"
    case "boolean": return "success"
    case "null": return "destructive"
    case "array": return "primary"
    case "object": return "secondary"
    default: return "secondary"
  }
}

function JsonMapRow({ field, depth }: { field: any, depth: number }) {
  if (field.has_children && field.children) {
    return (
      <Collapsible className="flex flex-col gap-1" defaultOpen={true}>
        <CollapsibleTrigger className="flex items-center gap-2 px-4 py-2 hover:bg-muted/30 rounded-md cursor-pointer">
          <span className="font-mono text-sm" style={{ marginLeft: depth * 16 }}>{field.key}</span>
          <Badge variant={getBadgeVariant(field.type)} appearance="light">{field.type}</Badge>
          <span className="text-muted-foreground text-xs ml-auto">
            {field.children.length} items
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="border-l border-border/50 flex flex-col gap-1" style={{ marginLeft: depth * 16 + 16 }}>
          {field.children.map((child: any, i: number) => (
            <JsonMapRow key={i} field={child} depth={depth + 1} />
          ))}
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <div className="flex items-center gap-3 py-2 px-4 border-b border-border/50 hover:bg-muted/30">
      <span className="font-mono text-sm text-foreground" style={{ marginLeft: depth * 16 }}>
        {field.key}
      </span>
      <Badge variant={getBadgeVariant(field.type)} appearance="light">
        {field.type}
      </Badge>
      {field.nullable && <Badge variant="secondary" appearance="outline" size="sm">nullable</Badge>}
      {field.is_array && <Badge variant="primary" appearance="outline" size="sm">[]</Badge>}
    </div>
  )
}

export function JsonMapTab({ data }: { data: any[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-muted-foreground bg-white/[0.02] rounded-xl border border-white/5">
        <p className="text-sm font-medium">No structure map available for this data.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-white/5 p-4 bg-white/[0.02]">
      {data.map((field, i) => (
        <JsonMapRow key={i} field={field} depth={0} />
      ))}
    </div>
  )
}
