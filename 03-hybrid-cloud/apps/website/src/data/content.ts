import type { LucideIcon } from 'lucide-react'
import {
  Blocks, Bot, BriefcaseBusiness, Building2, CloudCog, Factory, FileSearch, Gauge,
  HeartPulse, Landmark, Network, Orbit, RefreshCw, ShieldCheck, ShoppingBag,
  Sparkles, Workflow, Zap,
} from 'lucide-react'

export type Service = {
  slug: string; title: string; short: string; challenge: string; capability: string;
  capabilities: string[]; technologies: string[]; value: string; relatedSolution: string;
  relatedProduct: string; image: string; icon: LucideIcon
}

export const services: Service[] = [
  {
    slug: 'cloud-infrastructure', title: 'Cloud & Infrastructure', icon: CloudCog,
    short: 'Modern foundations engineered for reliability, clarity, and change.',
    challenge: 'Legacy estates, fragmented operations, and unclear ownership can make cloud adoption expensive and difficult to govern.',
    capability: 'We shape pragmatic cloud architectures, migration paths, and operating practices around the workloads an organization actually runs.',
    capabilities: ['Cloud architecture', 'Cloud readiness', 'Infrastructure modernization', 'Migration', 'Hybrid and multi-cloud', 'Containers and serverless', 'Backup and recovery', 'Monitoring and reliability', 'Infrastructure as code', 'Managed cloud operations'],
    technologies: ['Microsoft Azure', 'AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'OpenTofu', 'GitHub Actions', 'Azure DevOps'],
    value: 'A more observable, repeatable foundation that can support modernization without discarding working systems by default.',
    relatedSolution: 'Cloud modernization', relatedProduct: 'Machinato Nexus', image: '/images/cloud-infrastructure.webp',
  },
  {
    slug: 'data-ai', title: 'Data & AI', icon: Bot,
    short: 'Turn distributed data and content into governed, useful intelligence.',
    challenge: 'Knowledge is often trapped across documents, databases, teams, and applications while trust and access controls vary.',
    capability: 'We design data foundations, search experiences, and practical AI patterns that keep sources, governance, and human review visible.',
    capabilities: ['Data ingestion and pipelines', 'Data integration', 'Data lakes and warehousing', 'Analytics', 'Enterprise and semantic search', 'RAG', 'Document intelligence', 'AI assistants', 'Machine-learning prototypes', 'Data governance', 'Responsible AI'],
    technologies: ['Azure', 'AWS', 'Google Cloud', 'Databricks', 'Snowflake', 'PostgreSQL', 'Microsoft Fabric', 'Power BI'],
    value: 'Faster access to relevant information and a clearer path from experimental AI to governed operational use.',
    relatedSolution: 'AI-enabled knowledge', relatedProduct: 'Machinato Atlas', image: '/images/data-ai.webp',
  },
  {
    slug: 'automation-integration', title: 'Automation & Integration', icon: Network,
    short: 'Connect applications and orchestrate work without multiplying complexity.',
    challenge: 'Manual handoffs and brittle point-to-point connections slow work and hide failure.',
    capability: 'We connect events, APIs, workflows, and people through observable integration patterns and focused automations.',
    capabilities: ['APIs', 'Application integration', 'Workflow automation', 'Approvals', 'Event-driven architecture', 'Notifications', 'Data synchronization', 'Service-request automation'],
    technologies: ['Azure Functions', 'Logic Apps', 'Power Automate', 'AWS Lambda', 'Step Functions', 'EventBridge', 'Cloud Run', 'Google Workflows', 'n8n'],
    value: 'Clearer process ownership, fewer repetitive steps, and better visibility when an integration needs attention.',
    relatedSolution: 'Connected enterprise', relatedProduct: 'Machinato Nexus + Flow', image: '/images/integration.webp',
  },
  {
    slug: 'cybersecurity-resilience', title: 'Cybersecurity & Resilience', icon: ShieldCheck,
    short: 'Design protection, recovery, and observability into the operating model.',
    challenge: 'Security tools alone do not resolve unclear identity, recovery, logging, or response responsibilities.',
    capability: 'We design coordinated security and resilience controls aligned to architecture, operations, and realistic recovery needs.',
    capabilities: ['Cloud security architecture', 'Identity and access', 'Security monitoring', 'Security posture', 'Vulnerability-management coordination', 'Backup strategy', 'Recovery planning', 'Logging and observability', 'Security automation', 'Incident-response preparation'],
    technologies: ['Cloud-native security services', 'Identity platforms', 'SIEM integrations', 'Policy as code', 'Observability tooling'],
    value: 'A more defensible environment with clearer signals and recovery paths. No architecture can guarantee security or compliance.',
    relatedSolution: 'Secure digital infrastructure', relatedProduct: 'Machinato Nexus', image: '/images/cybersecurity.webp',
  },
  {
    slug: 'digital-workplace', title: 'Digital Workplace', icon: BriefcaseBusiness,
    short: 'Make knowledge, services, and collaboration easier to reach.',
    challenge: 'Employees lose time navigating fragmented portals, inconsistent requests, and duplicated knowledge.',
    capability: 'We design cohesive service and knowledge experiences that connect collaboration, search, approvals, and AI-assisted discovery.',
    capabilities: ['Employee portals', 'Knowledge hubs', 'Service catalogs', 'Requests and approvals', 'Collaboration', 'Search', 'AI-assisted knowledge'],
    technologies: ['Microsoft 365', 'SharePoint', 'Teams', 'Workspace APIs', 'Modern web platforms', 'Cloud search'],
    value: 'Less friction between a question, the right knowledge, and the next action.',
    relatedSolution: 'Modern workplace', relatedProduct: 'Machinato Atlas + Flow', image: '/images/technology-people.webp',
  },
  {
    slug: 'technology-advisory', title: 'Technology Advisory', icon: Orbit,
    short: 'Create a decision path that engineering teams can actually execute.',
    challenge: 'Technology portfolios can accumulate disconnected initiatives, overlapping platforms, and roadmaps with no delivery sequence.',
    capability: 'We connect business priorities to architecture choices, prototypes, governance, and phased delivery plans.',
    capabilities: ['Technology strategy', 'Architecture reviews', 'Cloud adoption', 'Data and AI roadmaps', 'Modernization', 'Security planning', 'Platform selection', 'Proofs of concept', 'Governance'],
    technologies: ['Architecture methods', 'Cloud well-architected guidance', 'Prototype stacks', 'Decision records', 'Roadmapping'],
    value: 'A smaller set of explicit decisions, tested assumptions, and buildable next steps.',
    relatedSolution: 'Application modernization', relatedProduct: 'Grand Machinato Platform', image: '/images/solutions.webp',
  },
]

export type Product = {
  slug: 'nexus' | 'atlas' | 'flow'; name: string; verb: string; category: string; complexity: string;
  positioning: string; overview: string; image: string; icon: LucideIcon; accent: string;
  capabilities: string[]; useCases: string[]; workflow: string[]; value: string[];
  architectures: Record<string, string[]>; future: string[]; relatedServices: string[]
}

export const products: Product[] = [
  {
    slug: 'nexus', name: 'Machinato Nexus', verb: 'Connect', category: 'Cloud Integration & Orchestration', complexity: 'Medium', icon: Network, accent: 'copper', image: '/images/nexus.webp',
    positioning: 'Connect applications, data, and cloud services without creating more complexity.',
    overview: 'Nexus is a product concept for focused, observable integrations. It is designed to move information reliably between endpoints while making execution state, failures, and retries visible.',
    capabilities: ['APIs', 'Connectors', 'Trigger/action workflows', 'Scheduling', 'Webhooks', 'Payload transformations', 'Execution monitoring', 'Integration logs', 'Failure visibility', 'Retries'],
    useCases: ['System synchronization', 'Form processing', 'File movement', 'Notifications', 'Portal integrations', 'Scheduled transfers'],
    workflow: ['Source', 'Integration', 'Orchestration', 'Destination'],
    value: ['Connect focused workflows without a sprawling platform', 'See execution status and failures', 'Reuse integration patterns across cloud environments'],
    architectures: {
      'Microsoft Azure': ['Functions', 'Logic Apps', 'API Management', 'Service Bus', 'Event Grid', 'Storage', 'Azure Monitor', 'Entra ID'],
      AWS: ['Lambda', 'Step Functions', 'API Gateway', 'EventBridge', 'SQS', 'S3', 'CloudWatch', 'IAM'],
      'Google Cloud': ['Cloud Run', 'Cloud Functions', 'Workflows', 'API Gateway', 'Eventarc', 'Pub/Sub', 'Cloud Storage'],
      'Open ecosystem': ['n8n', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
    },
    future: ['Authenticated connector framework', 'Secrets isolation', 'Dead-letter management', 'Integration templates', 'Operational dashboards'],
    relatedServices: ['Automation & Integration', 'Cloud & Infrastructure'],
  },
  {
    slug: 'atlas', name: 'Machinato Atlas', verb: 'Understand', category: 'Data, Enterprise Knowledge & AI', complexity: 'Easy to Medium', icon: FileSearch, accent: 'violet', image: '/images/atlas.webp',
    positioning: 'Turn distributed information into trusted, usable knowledge.',
    overview: 'Atlas is a product concept for organizing documents into governed knowledge spaces and retrieving grounded answers with visible sources. AI output requires source review and is not guaranteed to be correct.',
    capabilities: ['Document upload', 'Knowledge spaces', 'Text extraction', 'Indexing', 'Keyword search', 'Semantic search', 'Natural-language questions', 'Grounded answers', 'Citations', 'Summarization', 'Document comparison', 'Analytics', 'Access controls'],
    useCases: ['IT and support knowledge', 'HR and policies', 'Sales enablement', 'Marketing libraries', 'Product documentation', 'Technical documentation'],
    workflow: ['Ingest', 'Extract', 'Index', 'Connect', 'Retrieve sources', 'Compose grounded answer'],
    value: ['Find relevant knowledge across approved sources', 'Keep citations beside generated answers', 'Separate knowledge spaces and access'],
    architectures: {
      'Microsoft Azure': ['Blob Storage', 'Azure AI Search', 'Microsoft Foundry / Azure AI', 'Functions', 'Document Intelligence', 'SQL or Cosmos DB', 'Entra ID', 'Application Insights'],
      AWS: ['S3', 'Bedrock', 'Bedrock knowledge capabilities', 'OpenSearch', 'Lambda', 'Textract', 'DynamoDB or Aurora', 'Cognito'],
      'Google Cloud': ['Cloud Storage', 'Vertex AI', 'Gemini', 'Vertex AI Search', 'Document AI', 'Cloud Run', 'Firestore or Cloud SQL'],
      'Open ecosystem': ['PostgreSQL + pgvector', 'Qdrant', 'Weaviate', 'Elasticsearch', 'LangChain', 'LlamaIndex'],
    },
    future: ['Document lifecycle controls', 'Evaluation datasets', 'Source freshness signals', 'Review workflows', 'Multimodal extraction'],
    relatedServices: ['Data & AI', 'Digital Workplace'],
  },
  {
    slug: 'flow', name: 'Machinato Flow', verb: 'Automate', category: 'Workflow Automation & Approvals', complexity: 'Easy to Medium', icon: Workflow, accent: 'amber', image: '/images/flow.webp',
    positioning: 'Transform repetitive requests into clear, connected workflows.',
    overview: 'Flow is a deliberately focused product concept for forms, reviews, approvals, notifications, and status. It favors understandable process state over unlimited workflow complexity.',
    capabilities: ['Forms', 'Requests', 'Templates', 'Reviews', 'Approvals and rejections', 'Comments', 'Conditional steps', 'Notifications', 'Status tracking', 'Pending approvals', 'History', 'Basic analytics'],
    useCases: ['Access request', 'Software request', 'Equipment request', 'Purchase approval', 'Marketing approval', 'Customer discount', 'Onboarding', 'Offboarding', 'Travel', 'IT change'],
    workflow: ['Request', 'Validation', 'Decision', 'Approval', 'Action', 'Completion'],
    value: ['Give requesters and approvers a shared status', 'Reduce repetitive handoffs', 'Retain a visible decision history'],
    architectures: {
      'Microsoft Azure': ['Power Automate', 'Logic Apps', 'Azure Functions', 'Microsoft Graph', 'Teams integrations', 'Azure SQL or Dataverse', 'Entra ID'],
      AWS: ['Step Functions', 'Lambda', 'EventBridge', 'SES', 'API Gateway', 'DynamoDB', 'Cognito'],
      'Google Cloud': ['Google Workflows', 'Cloud Run', 'Cloud Functions', 'Pub/Sub', 'Workspace APIs', 'Firestore or Cloud SQL'],
      'Open ecosystem': ['n8n', 'Camunda', 'Temporal', 'PostgreSQL', 'Supabase', 'Firebase'],
    },
    future: ['Workflow designer', 'Delegation rules', 'SLA signals', 'Template marketplace', 'Deeper Nexus connectors'],
    relatedServices: ['Automation & Integration', 'Digital Workplace'],
  },
]

export const solutions = [
  ['Cloud modernization', 'Move from fragmented infrastructure toward a repeatable cloud operating model.', CloudCog],
  ['AI-enabled knowledge', 'Connect governed content to search, grounded answers, and visible sources.', Sparkles],
  ['Intelligent operations', 'Combine observability, automation, and human decisions for clearer operations.', Gauge],
  ['Connected enterprise', 'Link applications, data, events, and teams through observable integration.', Network],
  ['Data-driven decision making', 'Create reliable data paths from ingestion to usable analysis.', Blocks],
  ['Modern workplace', 'Unify knowledge, service requests, collaboration, and employee experiences.', BriefcaseBusiness],
  ['Application modernization', 'Refactor the architecture and delivery model around priority outcomes.', RefreshCw],
  ['Business continuity', 'Design backup, recovery, observability, and response as one operating concern.', Zap],
  ['Secure digital infrastructure', 'Build identity, posture, logging, and resilience into the foundation.', ShieldCheck],
] as const

export const industries = [
  { name: 'Financial services', icon: Landmark, challenge: 'Legacy integration, information controls, operational resilience, and changing customer expectations.', capabilities: 'Cloud modernization, secure integration, governed data, knowledge search, and workflow automation.' },
  { name: 'Healthcare & life sciences', icon: HeartPulse, challenge: 'Fragmented workflows, sensitive information, complex knowledge, and reliability needs.', capabilities: 'Resilient infrastructure, controlled knowledge access, integration, and process orchestration. No clinical outcomes are claimed.' },
  { name: 'Manufacturing', icon: Factory, challenge: 'Disconnected operational systems, manual coordination, and limited cross-site visibility.', capabilities: 'Event integration, data platforms, workflow automation, monitoring, and infrastructure modernization.' },
  { name: 'Retail', icon: ShoppingBag, challenge: 'Changing demand, distributed channels, data fragmentation, and service continuity.', capabilities: 'Connected applications, cloud operations, analytics foundations, automation, and knowledge support.' },
  { name: 'Energy & utilities', icon: Zap, challenge: 'Critical operations, aging systems, distributed assets, and recovery requirements.', capabilities: 'Resilient architecture, integration, observability, data engineering, and controlled modernization.' },
  { name: 'Professional services', icon: BriefcaseBusiness, challenge: 'Knowledge scattered across engagements, inconsistent delivery workflows, and manual approvals.', capabilities: 'Enterprise knowledge, modern workplace, workflow automation, cloud foundations, and secure search.' },
  { name: 'Public sector', icon: Building2, challenge: 'Legacy estates, accessibility obligations, procurement constraints, and public trust.', capabilities: 'Incremental modernization, accessible digital services, secure integration, and operational resilience. No contracts are implied.' },
]

export const principles = [
  ['Design with purpose', 'Begin with the operating need, not a fashionable tool.'],
  ['Engineer for resilience', 'Treat recovery, observability, and change as design inputs.'],
  ['Connect before adding complexity', 'Reuse context and pathways before introducing another platform.'],
  ['Build trust into every layer', 'Keep ownership, sources, controls, and limitations visible.'],
  ['Create progress with people', 'Technology becomes useful when people can understand and operate it.'],
]

export const careerCategories = ['Cloud Engineering', 'Infrastructure', 'Cybersecurity', 'Data & AI', 'Software Engineering', 'Consulting', 'Product', 'Sales', 'Marketing', 'Corporate Functions']
