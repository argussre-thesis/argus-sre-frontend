import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ToolCallList } from '@/features/incidents/components/ToolCallList'

type Props = {
  investigationId: string
}

export function ToolCalls({ investigationId }: Props) {
  return (
    <Collapsible className="flex flex-col gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="group/tools self-start">
          <ChevronRight className="group-data-[state=open]/tools:rotate-90" />
          Show tool calls
        </Button>
      </CollapsibleTrigger>
      {/* Radix unmounts closed content, so the transcript is only fetched once opened. */}
      <CollapsibleContent>
        <ToolCallList investigationId={investigationId} />
      </CollapsibleContent>
    </Collapsible>
  )
}
