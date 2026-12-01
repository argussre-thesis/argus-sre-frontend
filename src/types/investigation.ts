import type { AgentLevel } from '@/types/organization'

export type InvestigationStatus = 'running' | 'done' | 'failed'

export type Investigation = {
  id: string
  tenantId: string
  incidentId: string
  cluster: string
  // The level this run used, not the org's current setting. Null for an unknown model.
  effort: AgentLevel | null
  status: InvestigationStatus
  // Markdown RCA, null until done.
  report: string | null
  // Why it failed, null unless failed.
  error: string | null
  startedAt: string
  finishedAt: string | null
}

export type ToolCall = {
  id: string
  name: string
  args: Record<string, unknown>
}

// LangChain's stored message, as the agent saved it. Only the fields the UI reads.
export type InvestigationMessage = {
  seq: number
  data: {
    type: 'human' | 'ai' | 'tool'
    data: { tool_calls?: ToolCall[] }
  }
  createdAt: string
}
