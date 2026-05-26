export interface ScrapeNode {
  id: string;
  label: string;
  type: 'page' | 'api' | 'form' | 'button' | 'table' | 'auth' | 'database' | 'input' | 'list';
  role: string;
  details: string;
  x?: number;
  y?: number;
}

export interface NodeRelationship {
  source: string;
  target: string;
  label: string;
}

export interface PatternDefinition {
  id: string;
  name: string;
  category: 'authentication' | 'rate-limit' | 'data-load' | 'navigation' | 'security';
  confidence: number;
  description: string;
  remediationPlan: string;
}

export interface StimulationStep {
  id: string;
  action: string;
  payload: string;
  outcomeType: 'success' | 'blocked' | 'rate-limited' | 'redirect' | 'processed';
  expectedResponseTime: number; // in ms
  explanation: string;
}

export interface WorkflowPlan {
  title: string;
  runtimeGoal: string;
  technologyStack: string[];
  crawlerCode: string; // Script code block
  ragIngestionPlan: string;
  simulationModel: string;
}

export interface SimulationResult {
  url: string;
  extractedTitle: string;
  scrapedAt: string;
  nodes: ScrapeNode[];
  edges: NodeRelationship[];
  patterns: PatternDefinition[];
  stimulationSteps: StimulationStep[];
  workflowPlan: WorkflowPlan;
}

// ==========================================
// LAYER 2: SEMANTIC UNDERSTANDING ENGINE TYPES
// ==========================================

export interface ContextualCascadeNode {
  id: string;
  phase: 'market' | 'suppliers' | 'branding' | 'pricing' | 'ads' | 'logistics' | 'revenue' | 'workflow';
  label: string;
  status: 'active' | 'pending' | 'simulated';
  description: string;
  insight: string;
}

export interface SimulatedTask {
  id: string;
  title: string;
  assignedRole: string;
  status: 'todo' | 'in_progress' | 'completed';
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  description: string;
}

export interface AutomationTrigger {
  id: string;
  triggerName: string;
  action: string;
  isActive: boolean;
  webhookUrl: string;
}

export interface WorkflowSchedule {
  id: string;
  timeframe: string;
  milestone: string;
  deliverables: string;
}

export interface SimulatedDocument {
  id: string;
  title: string;
  category: string;
  content: string; // simulated text or rich markdown description
}

export interface SimulatedCode {
  id: string;
  fileName: string;
  language: string;
  codeBlock: string;
}

export interface DashboardMetric {
  label: string;
  value: string;
  category: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface IntentSimulationResult {
  intent: string;
  responseTitle: string;
  summary: string;
  reasoningCascade: ContextualCascadeNode[];
  tasks: SimulatedTask[];
  automations: AutomationTrigger[];
  schedules: WorkflowSchedule[];
  documents: SimulatedDocument[];
  codeSnippets: SimulatedCode[];
  projectedMetrics: DashboardMetric[];
}
