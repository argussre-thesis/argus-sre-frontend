import { Wrench } from 'lucide-react'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { useInvestigationToolCalls } from '@/features/incidents/hooks'

type Props = {
  investigationId: string
}

export function ToolCallList({ investigationId }: Props) {
  const toolCalls = useInvestigationToolCalls(investigationId)

  if (toolCalls.isPending) {
    return <Skeleton className="h-16 w-full" />
  }
  if (toolCalls.isError) {
    return (
      <ErrorState
        title="Couldn't load the tool calls"
        error={toolCalls.error}
        onRetry={() => toolCalls.refetch()}
      />
    )
  }
  if (toolCalls.data.length === 0) {
    return (
      <EmptyState icon={Wrench} title="No tool calls" description="The agent called no tools." />
    )
  }
  return (
    <ol className="flex flex-col gap-2">
      {toolCalls.data.map((call) => (
        <li key={call.id} className="flex flex-col gap-1 rounded-lg border p-3">
          <span className="font-mono text-xs font-medium">{call.name}</span>
          <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
            {JSON.stringify(call.args, null, 2)}
          </pre>
        </li>
      ))}
    </ol>
  )
}
