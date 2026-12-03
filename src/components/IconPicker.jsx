import React, { useState } from 'react';
import DynamicIcon, { TECH_BRAND_KEYS, CONCEPTUAL_ICON_KEYS } from './DynamicIcon';

// Curated UI Lucide Icons Catalog
export const UI_ICON_CATALOG = [
  'DollarSign', 'Clock', 'Users', 'Check', 'CheckCircle2', 'TrendingUp', 'UserCheck',
  'Target', 'MessageSquare', 'Zap', 'Sparkles', 'Shield', 'Star', 'Heart', 'Cpu',
  'Globe', 'Search', 'Lock', 'Mail', 'Phone', 'Code', 'Share2', 'Terminal', 'Award',
  'Activity', 'BarChart3', 'Briefcase', 'Calendar', 'Camera', 'CreditCard', 'Download',
  'Eye', 'FileText', 'Folder', 'Gift', 'HelpCircle', 'Home', 'Key', 'Laptop', 'MapPin',
  'Package', 'PieChart', 'Send', 'Settings', 'ShoppingBag', 'ShoppingCart', 'Sun',
  'Tag', 'ThumbsUp', 'Truck', 'User', 'Video', 'Wifi'
];

// Categorized Lists for Instant Filtering
export const CATEGORY_MAP = {
  conceptual: CONCEPTUAL_ICON_KEYS,
  process_stages: [
    'Capture', 'Collect', 'Qualify', 'Validate', 'Verify', 'Enrich', 'Segment', 'Assign', 'Route', 
    'Score', 'Nurture', 'Engage', 'Convert', 'Close', 'Retain', 'Reactivate', 'DataInput', 'DataExtract', 
    'DataParse', 'DataClean', 'DataTransform', 'Sync', 'DataStore', 'Organize', 'Update', 'Retrieve', 
    'Analyze', 'Export', 'Detect', 'Listen', 'Receive', 'Decide', 'Filter', 'Match', 'Execute', 'Notify', 
    'Log', 'Escalate', 'Crm', 'Outreach', 'Proposal', 'Negotiate', 'Deal', 'Upsell', 'Attract', 'Reach', 
    'Retarget', 'Measure', 'Optimize', 'Prompt', 'Understand', 'Classify', 'Generate', 'Monitor', 'Learn', 'Respond'
  ],
  data_problems: [
    'MissingData', 'InvalidData', 'DuplicateData', 'IncompleteData', 'IncorrectData', 
    'OutdatedData', 'CorruptedData', 'EmptyData', 'InconsistentData', 'UnverifiedData', 
    'UnstructuredData', 'ConflictingData', 'DataMismatch', 'DataError', 'DataLoss', 'DataSyncFailed'
  ],
  automation_errors: [
    'AutomationFailed', 'WorkflowError', 'BrokenWorkflow', 'FailedTrigger', 'TriggerNotFiring', 
    'FailedIntegration', 'ConnectionLost', 'ApiError', 'WebhookFailed', 'SyncFailed', 
    'PermissionDenied', 'AccessDenied', 'AuthenticationFailed', 'SystemOffline', 'ServiceUnavailable', 
    'Timeout', 'ProcessingError', 'TaskFailed', 'ActionFailed', 'WorkflowPaused', 'WorkflowStuck', 
    'InfiniteLoop', 'MissingStep', 'WrongStep', 'ConfigurationError'
  ],
  crm_lead_issues: [
    'DuplicateLead', 'MissingLead', 'InvalidLead', 'UnqualifiedLead', 'UnassignedLead', 
    'LeadNotFollowedUp', 'LeadGoingCold', 'LostLead', 'IncorrectContactInfo', 'MissingPhoneNumber', 
    'MissingEmail', 'DuplicateContact', 'CrmSyncError', 'ContactNotFound', 'DealStuck', 'DealLost'
  ],
  comm_issues: [
    'MissedCall', 'UnansweredCall', 'UnansweredMessage', 'MessageFailed', 'EmailFailed', 
    'EmailNotDelivered', 'NoResponse', 'DelayedResponse', 'FollowUpMissed', 'NotificationFailed'
  ],
  system_states: [
    'Pending', 'Processing', 'Success', 'Failed', 'Warning', 'Error', 'Blocked', 'Disabled', 
    'Expired', 'Cancelled', 'Completed', 'InProgress', 'Waiting', 'Retry', 'AutoRetry', 
    'ManualInterventionRequired'
  ],
  security_validation: [
    'InvalidInput', 'ValidationFailed', 'MissingRequiredField', 'IncorrectFormat', 'ExpiredToken', 
    'InvalidToken', 'Unauthorized', 'PermissionRequired', 'DuplicateRequest', 'SuspiciousActivity'
  ],
  marketing: [
    'GoogleAnalytics', 'SEMrush', 'Ahrefs', 'GoogleAds', 'MetaAds', 'HubSpot', 
    'Mailchimp', 'Canva', 'ConvertKit', 'Klaviyo', 'Hotjar', 'Mixpanel', 'PostHog', 
    'Buffer', 'Hootsuite', 'ProductHunt', 'Substack'
  ],
  llms: [
    'OpenAI', 'ChatGPT', 'ClaudeAI', 'DeepSeek', 'Gemini', 'Llama', 'Mistral', 'Ollama', 
    'Groq', 'Cohere', 'Perplexity', 'HuggingFace', 'LangChain', 'LlamaIndex', 'Midjourney', 
    'Pinecone', 'Qdrant', 'ChromaDB', 'PyTorch', 'Tensorflow', 'Replit'
  ],
  streaming: [
    'Netflix', 'Spotify', 'YouTube', 'Twitch', 'Kick', 'Loom', 'Zoom', 'GoogleMeet', 
    'Vimeo', 'TikTok', 'Instagram', 'LinkedIn', 'Twitter', 'Facebook', 'Podcast'
  ],
  crms: [
    'Odoo', 'HubSpot', 'Salesforce', 'Zoho', 'Zendesk', 'Zapier', 'Stripe', 'Shopify', 
    'Airtable', 'Notion', 'Slack', 'Discord', 'Telegram', 'Gmail', 'Mailchimp', 'Intercom', 'ClickUp'
  ],
  automation: [
    'n8n', 'Make', 'Zapier', 'WhatsApp', 'Odoo', 'Airtable', 'HubSpot', 'Salesforce',
    'Slack', 'Discord', 'Telegram', 'Gmail', 'Notion'
  ],
  web: [
    'YouTube', 'LinkedIn', 'Twitter', 'Instagram', 'Facebook', 'TikTok', 'Reddit', 
    'ProductHunt', 'Substack', 'Hashnode', 'Dribbble', 'Behance', 'Pinterest', 
    'Twitch', 'Spotify', 'Medium', 'Gmail', 'Chrome', 'Firefox', 'Google'
  ],
  languages: [
    'Python', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Java', 'C', 'CPlusPlus', 
    'CSharp', 'PHP', 'Ruby', 'Dart', 'Elixir', 'Erlang', 'Haskell', 'Lua', 'R', 
    'Scala', 'Swift', 'Kotlin', 'Zig', 'Clojure', 'HTML5', 'CSS3', 'Bash', 'PowerShell'
  ],
  dev: [
    'React', 'NextJs', 'NodeJs', 'VueJs', 'SvelteJS', 'Angular', 'Astro', 'NuxtJs', 
    'FastAPI', 'Django', 'Flask', 'Laravel', 'SpringBoot', 'NestJS', 
    'TailwindCSS', 'Bootstrap5', 'ChakraUI', 'ShadcnUI', 'PostgreSQL', 'MongoDB', 
    'MySQL', 'Redis', 'Supabase', 'Firebase', 'Prisma', 'ClickHouse', 'ViteJS', 
    'Webpack', 'Figma', 'Canva', 'Git', 'GitHubDark', 'GitLab', 'Postman', 'VisualStudioCode', 'Vim'
  ],
  deploy: [
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'GoogleCloud', 'Cloudflare', 'VercelDark', 
    'Netlify', 'DigitalOcean', 'Terraform', 'Ansible', 'Linux', 'Ubuntu', 'Nginx', 
    'CircleCI', 'Heroku', 'FlyIo', 'Railway', 'Apache'
  ]
};

export default function IconPicker({ selectedIcon, onSelectIcon, label = 'Select Icon' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Resolve list based on category filter
  let displayList = [];
  if (activeCategory === 'all') {
    displayList = [...CONCEPTUAL_ICON_KEYS, ...TECH_BRAND_KEYS, ...UI_ICON_CATALOG];
  } else if (activeCategory === 'ui') {
    displayList = UI_ICON_CATALOG;
  } else if (CATEGORY_MAP[activeCategory]) {
    displayList = CATEGORY_MAP[activeCategory];
  } else {
    displayList = TECH_BRAND_KEYS;
  }

  // Remove duplicates case-insensitively (e.g. n8n and N8n)
  displayList = displayList.reduce((acc, currentKey) => {
    const exists = acc.some(k => k.toLowerCase() === currentKey.toLowerCase());
    if (!exists) {
      acc.push(currentKey);
    }
    return acc;
  }, []);

  // Search filter
  const filteredIcons = displayList.filter(iconName =>
    iconName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ position: 'relative', marginBottom: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span style={{ fontSize: '11px', opacity: 0.85, fontWeight: '600' }}>{label}:</span>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 10px',
            borderRadius: '6px',
            backgroundColor: 'var(--grid)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            fontSize: '11px',
            fontWeight: '600',
            color: 'var(--primary)'
          }}
        >
          <DynamicIcon name={selectedIcon} size={16} />
          <span>{selectedIcon || 'Sparkles'}</span>
          <span style={{ fontSize: '9px', opacity: 0.6 }}>▼</span>
        </button>
      </div>

      {isOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            zIndex: 9999,
            width: '280px',
            backgroundColor: '#FFF',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '12px',
            boxShadow: '0 14px 32px rgba(0,0,0,0.28)',
            marginTop: '4px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#241A17' }}>Choose Icon / Tool SVG</span>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', color: '#888' }}
            >
              ✕
            </button>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '10px' }}>
            {[
              { id: 'all', label: 'All' },
              { id: 'conceptual', label: '⚡ All Conceptual' },
              { id: 'process_stages', label: '🔄 Lead & Process Stages' },
              { id: 'data_problems', label: '⚠️ Data Problems' },
              { id: 'automation_errors', label: '🚨 Automation Errors' },
              { id: 'crm_lead_issues', label: '📇 CRM & Lead Issues' },
              { id: 'comm_issues', label: '💬 Communication Failures' },
              { id: 'system_states', label: '⚙️ System States' },
              { id: 'security_validation', label: '🔒 Security & Validation' },
              { id: 'marketing', label: '📈 Marketing & SEO' },
              { id: 'llms', label: '🧠 LLMs & AI' },
              { id: 'streaming', label: '🎬 Streaming & Video' },
              { id: 'crms', label: '💼 CRMs & Business' },
              { id: 'web', label: '🌐 Web & Social' },
              { id: 'automation', label: '🤖 Automation' },
              { id: 'languages', label: '💻 Languages' },
              { id: 'dev', label: '🛠️ Dev & DB' },
              { id: 'deploy', label: '🚀 Cloud & Deploy' },
              { id: 'ui', label: '⭐ UI Icons' }
            ].map(cat => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '3px 7px',
                    fontSize: '10px',
                    fontWeight: 'bold',
                    borderRadius: '12px',
                    border: isActive ? '1px solid #4D0710' : '1px solid #E2D5CA',
                    backgroundColor: isActive ? '#4D0710' : '#F8F3ED',
                    color: isActive ? '#F4E9E2' : '#241A17',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <input 
            type="text"
            placeholder="Search GoogleAnalytics, SEMrush, Ahrefs, Canva, HubSpot..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              fontSize: '11px',
              borderRadius: '6px',
              border: '1px solid #CCC',
              marginBottom: '10px',
              boxSizing: 'border-box'
            }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', maxHeight: '220px', overflowY: 'auto', paddingRight: '4px' }}>
            {filteredIcons.map((iconName) => {
              const isSel = selectedIcon === iconName;

              return (
                <button
                  key={iconName}
                  type="button"
                  title={iconName}
                  onClick={() => {
                    onSelectIcon(iconName);
                    setIsOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px 4px',
                    borderRadius: '8px',
                    backgroundColor: isSel ? '#4D0710' : '#F8F3ED',
                    color: isSel ? '#F4E9E2' : '#241A17',
                    border: isSel ? '2px solid #4D0710' : '1px solid #E6D8CC',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <DynamicIcon name={iconName} size={22} color={isSel ? '#F4E9E2' : '#4D0710'} />
                  <span style={{ fontSize: '8px', marginTop: '4px', maxWidth: '50px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {iconName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
