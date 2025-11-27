'use client'

import { useState } from 'react'
import {
  LayoutDashboard,
  GitBranch,
  Zap,
  History,
  Bell,
  Menu,
  X,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  Play,
  Download,
  ExternalLink,
  Search,
  ChevronDown,
  LogOut,
  Separator as SeparatorIcon,
  TrendingUp,
  Loader2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

// Sample Data Types
interface Pipeline {
  id: string
  repository: string
  branch: string
  status: 'success' | 'failure' | 'running' | 'pending'
  lastCommit: string
  commitAuthor: string
  lastRun: string
  duration: string
  successRate: number
}

interface PipelineRun {
  id: string
  commitHash: string
  branch: string
  user: string
  duration: string
  status: 'success' | 'failure' | 'running'
  timestamp: string
}

interface Deployment {
  id: string
  version: string
  environment: string
  deployer: string
  timestamp: string
  status: 'success' | 'in-progress' | 'failure'
}

// Sample data
const samplePipelines: Pipeline[] = [
  {
    id: '1',
    repository: 'repo-frontend',
    branch: 'main',
    status: 'failure',
    lastCommit: 'Fix authentication flow',
    commitAuthor: 'john.doe@company.com',
    lastRun: '2 min ago',
    duration: '3m 42s',
    successRate: 85
  },
  {
    id: '2',
    repository: 'repo-backend',
    branch: 'main',
    status: 'success',
    lastCommit: 'Add user validation middleware',
    commitAuthor: 'jane.smith@company.com',
    lastRun: '15 min ago',
    duration: '5m 18s',
    successRate: 92
  },
  {
    id: '3',
    repository: 'repo-api',
    branch: 'develop',
    status: 'running',
    lastCommit: 'Update API endpoints',
    commitAuthor: 'mike.johnson@company.com',
    lastRun: 'now',
    duration: 'calculating...',
    successRate: 88
  },
  {
    id: '4',
    repository: 'repo-mobile',
    branch: 'main',
    status: 'success',
    lastCommit: 'Implement dark mode',
    commitAuthor: 'sarah.williams@company.com',
    lastRun: '45 min ago',
    duration: '2m 15s',
    successRate: 90
  },
  {
    id: '5',
    repository: 'repo-devops',
    branch: 'main',
    status: 'success',
    lastCommit: 'Update deployment config',
    commitAuthor: 'alex.brown@company.com',
    lastRun: '1 hour ago',
    duration: '1m 30s',
    successRate: 95
  },
  {
    id: '6',
    repository: 'repo-database',
    branch: 'main',
    status: 'pending',
    lastCommit: 'Add migration scripts',
    commitAuthor: 'emma.davis@company.com',
    lastRun: 'pending',
    duration: 'pending',
    successRate: 87
  },
  {
    id: '7',
    repository: 'repo-testing',
    branch: 'develop',
    status: 'success',
    lastCommit: 'Expand test coverage',
    commitAuthor: 'chris.miller@company.com',
    lastRun: '30 min ago',
    duration: '4m 5s',
    successRate: 93
  },
  {
    id: '8',
    repository: 'repo-docs',
    branch: 'main',
    status: 'success',
    lastCommit: 'Update API documentation',
    commitAuthor: 'lisa.anderson@company.com',
    lastRun: '2 hours ago',
    duration: '45s',
    successRate: 98
  }
]

const sampleRuns: PipelineRun[] = [
  { id: '1', commitHash: '3a7f9e2', branch: 'main', user: 'john.doe@company.com', duration: '3m 42s', status: 'failure', timestamp: '2 min ago' },
  { id: '2', commitHash: '5d2c8b1', branch: 'main', user: 'john.doe@company.com', duration: '3m 35s', status: 'success', timestamp: '25 min ago' },
  { id: '3', commitHash: '9f1a4e6', branch: 'main', user: 'jane.smith@company.com', duration: '3m 28s', status: 'success', timestamp: '1 hour ago' },
  { id: '4', commitHash: '2b8d3c5', branch: 'develop', user: 'mike.johnson@company.com', duration: '3m 45s', status: 'failure', timestamp: '2 hours ago' },
  { id: '5', commitHash: '7e4a9f1', branch: 'main', user: 'sarah.williams@company.com', duration: '3m 30s', status: 'success', timestamp: '4 hours ago' }
]

const sampleDeployments: Deployment[] = [
  { id: '1', version: 'v1.2.5', environment: 'production', deployer: 'sarah.williams@company.com', timestamp: '30 min ago', status: 'success' },
  { id: '2', version: 'v1.2.4', environment: 'staging', deployer: 'mike.johnson@company.com', timestamp: '2 hours ago', status: 'success' },
  { id: '3', version: 'v1.2.3', environment: 'production', deployer: 'jane.smith@company.com', timestamp: '1 day ago', status: 'success' },
  { id: '4', version: 'v1.2.2', environment: 'staging', deployer: 'john.doe@company.com', timestamp: '2 days ago', status: 'failure' },
  { id: '5', version: 'v1.2.1', environment: 'production', deployer: 'alex.brown@company.com', timestamp: '3 days ago', status: 'success' }
]

// Status Badge Component with consistent styling
function StatusBadge({ status }: { status: string }) {
  const configs = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-200 dark:border-emerald-800',
      icon: CheckCircle2
    },
    failure: {
      bg: 'bg-red-50 dark:bg-red-950',
      text: 'text-red-700 dark:text-red-300',
      border: 'border-red-200 dark:border-red-800',
      icon: XCircle
    },
    running: {
      bg: 'bg-amber-50 dark:bg-amber-950',
      text: 'text-amber-700 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-800',
      icon: Clock
    },
    pending: {
      bg: 'bg-slate-100 dark:bg-slate-800',
      text: 'text-slate-700 dark:text-slate-300',
      border: 'border-slate-200 dark:border-slate-700',
      icon: Clock
    },
    'in-progress': {
      bg: 'bg-blue-50 dark:bg-blue-950',
      text: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-200 dark:border-blue-800',
      icon: Clock
    }
  }
  const config = configs[status as keyof typeof configs]
  const Icon = config.icon

  return (
    <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
      <Icon className="w-3 h-3 mr-1.5" />
      <span className="capitalize">{status}</span>
    </Badge>
  )
}

// Repository Card Component
function RepositoryCard({ pipeline, onViewDetails, onTrigger }: { pipeline: Pipeline; onViewDetails: () => void; onTrigger: () => void }) {
  return (
    <Card className="hover:shadow-md transition-all duration-200 hover:border-primary/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <CardTitle className="text-base">{pipeline.repository}</CardTitle>
              <StatusBadge status={pipeline.status} />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <GitBranch className="w-3.5 h-3.5" />
              <span>{pipeline.branch}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <Separator className="my-0" />
      <CardContent className="pt-4 space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium">{pipeline.lastCommit}</p>
          <p className="text-xs text-muted-foreground">by {pipeline.commitAuthor}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last run: {pipeline.lastRun}</span>
            <span>{pipeline.duration}</span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Success Rate</span>
              <span className="text-emerald-600 dark:text-emerald-400">{pipeline.successRate}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 dark:bg-emerald-600 rounded-full transition-all duration-300"
                style={{ width: `${pipeline.successRate}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" className="flex-1" onClick={onViewDetails}>
            View Details
          </Button>
          <Button size="sm" className="flex-1" onClick={onTrigger}>
            <Play className="w-3.5 h-3.5 mr-1.5" />
            Trigger
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Dashboard Screen
function DashboardScreen({ onNavigate, onRefresh, isRefreshing, onTrigger }: { onNavigate: (screen: string, data?: any) => void; onRefresh: () => void; isRefreshing: boolean; onTrigger: (pipeline: Pipeline) => void }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredPipelines = samplePipelines.filter(p => {
    const matchesSearch = p.repository.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = statusFilter === 'all' || p.status === statusFilter
    return matchesSearch && matchesFilter
  })

  const successCount = samplePipelines.filter(p => p.status === 'success').length
  const failureCount = samplePipelines.filter(p => p.status === 'failure').length
  const runningCount = samplePipelines.filter(p => p.status === 'running').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-100">Pipeline Dashboard</h1>
        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={onRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh Pipelines'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-gray-100">{samplePipelines.length}</div>
            <p className="text-gray-400 text-sm mt-1">Total Pipelines</p>
          </CardContent>
        </Card>
        <Card className="bg-green-900 border-green-700">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-green-200">{successCount}</div>
            <p className="text-green-400 text-sm mt-1">Successful</p>
          </CardContent>
        </Card>
        <Card className="bg-red-900 border-red-700">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-red-200">{failureCount}</div>
            <p className="text-red-400 text-sm mt-1">Failed</p>
          </CardContent>
        </Card>
        <Card className="bg-amber-900 border-amber-700">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-amber-200">{runningCount}</div>
            <p className="text-amber-400 text-sm mt-1">Running</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-2 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Search repositories..."
            className="pl-10 bg-gray-700 border-gray-600 text-gray-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 bg-gray-700 border-gray-600 text-gray-100">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="success">Success</SelectItem>
            <SelectItem value="failure">Failure</SelectItem>
            <SelectItem value="running">Running</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPipelines.map(pipeline => (
          <RepositoryCard
            key={pipeline.id}
            pipeline={pipeline}
            onViewDetails={() => onNavigate('details', { pipeline })}
            onTrigger={() => onTrigger(pipeline)}
          />
        ))}
      </div>
    </div>
  )
}

// Pipeline Details Screen
function PipelineDetailsScreen({ pipeline, onNavigate }: { pipeline: Pipeline; onNavigate: (screen: string) => void }) {
  const [selectedTab, setSelectedTab] = useState('overview')
  const [expandedLog, setExpandedLog] = useState(false)

  const successRate = Math.round((sampleRuns.filter(r => r.status === 'success').length / sampleRuns.length) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-gray-400">
        <LayoutDashboard className="w-4 h-4" />
        <button onClick={() => onNavigate('dashboard')} className="hover:text-gray-300">Dashboard</button>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-300">{pipeline.repository}</span>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">{pipeline.repository}</h1>
          <p className="text-gray-400 mt-2">{pipeline.lastCommit}</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => onNavigate('trigger')}>
            <Play className="w-4 h-4 mr-2" />
            Trigger New Run
          </Button>
          <Button variant="outline">
            <ExternalLink className="w-4 h-4 mr-2" />
            View on GitHub
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="bg-gray-700 border-gray-600">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="runs">Runs</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <StatusBadge status={pipeline.status} />
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-400">{successRate}%</div>
                <div className="bg-gray-700 h-1 rounded-full mt-2">
                  <div className="bg-green-500 h-full rounded-full" style={{ width: `${successRate}%` }} />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">Last Run</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg text-gray-300">{pipeline.lastRun}</div>
                <div className="text-xs text-gray-500 mt-1">{pipeline.duration}</div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Commit Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Author:</span>
                <span className="text-gray-300">{pipeline.commitAuthor}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Message:</span>
                <span className="text-gray-300">{pipeline.lastCommit}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Branch:</span>
                <span className="text-gray-300">{pipeline.branch}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="runs" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Pipeline Runs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-gray-700">
                    <tr>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Run ID</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Commit</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">User</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Duration</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Status</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Time</th>
                      <th className="text-left py-2 px-2 text-gray-400 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {sampleRuns.map(run => (
                      <tr key={run.id} className="hover:bg-gray-700 transition-colors">
                        <td className="py-2 px-2 text-gray-300">#{run.id}</td>
                        <td className="py-2 px-2 text-gray-400 font-mono text-xs">{run.commitHash}</td>
                        <td className="py-2 px-2 text-gray-400">{run.user.split('@')[0]}</td>
                        <td className="py-2 px-2 text-gray-300">{run.duration}</td>
                        <td className="py-2 px-2"><StatusBadge status={run.status} /></td>
                        <td className="py-2 px-2 text-gray-400 text-xs">{run.timestamp}</td>
                        <td className="py-2 px-2">
                          <button className="text-blue-400 hover:text-blue-300 text-xs">View Logs</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100 flex items-center justify-between">
                <span>Execution Logs - Latest Run</span>
                <button
                  onClick={() => setExpandedLog(!expandedLog)}
                  className="text-gray-400 hover:text-gray-300"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedLog ? 'rotate-180' : ''}`} />
                </button>
              </CardTitle>
            </CardHeader>
            {expandedLog && (
              <CardContent>
                <div className="bg-gray-900 p-4 rounded font-mono text-xs text-gray-300 max-h-96 overflow-y-auto space-y-1">
                  <div className="text-gray-500">Starting pipeline execution...</div>
                  <div>Installing dependencies: npm install</div>
                  <div>Successfully installed 245 packages</div>
                  <div>Running linter: eslint src/</div>
                  <div className="text-yellow-400">Warning: unused variable 'logger' in src/utils/helpers.ts:24</div>
                  <div>Running tests: jest</div>
                  <div>Test suites: 12 passed, 0 failed</div>
                  <div>Coverage: 87.5%</div>
                  <div>Building application: next build</div>
                  <div className="text-red-400">Error: TypeScript compilation failed</div>
                  <div className="text-red-400">src/components/Form.tsx:145 - Property 'value' does not exist on type 'Event'</div>
                  <div className="text-red-400">Build failed with 1 error</div>
                  <div className="text-red-500">Pipeline execution FAILED</div>
                </div>
              </CardContent>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="config" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Pipeline Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">Workflow File (.github/workflows/main.yml)</p>
                <div className="bg-gray-900 p-3 rounded font-mono text-xs text-gray-300 overflow-x-auto">
                  <pre>{`name: CI/CD Pipeline
on:
  push:
    branches: [main, develop]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run lint
      - run: npm test
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - run: npm run build`}</pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Deployments Screen
function DeploymentsScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  const [selectedEnv, setSelectedEnv] = useState('staging')
  const [isDeploying, setIsDeploying] = useState(false)

  const stagingDeployments = sampleDeployments.filter(d => d.environment === 'staging')
  const prodDeployments = sampleDeployments.filter(d => d.environment === 'production')
  const currentEnv = selectedEnv === 'staging' ? stagingDeployments[0] : prodDeployments[0]

  const handleDeploy = async () => {
    setIsDeploying(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsDeploying(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-100">Deployments</h1>
        <p className="text-gray-400 mt-2">Manage and control deployments across environments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Select Environment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {['staging', 'production'].map(env => (
                <button
                  key={env}
                  onClick={() => setSelectedEnv(env)}
                  className={`w-full p-3 rounded text-left transition-colors ${
                    selectedEnv === env
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="capitalize font-medium">{env}</div>
                  <div className="text-xs mt-1 opacity-75">
                    Current: v{currentEnv.version.substring(1)}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Current Deployment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Version</p>
                  <p className="text-2xl font-bold text-gray-100 mt-1">{currentEnv.version}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <div className="mt-1"><StatusBadge status={currentEnv.status} /></div>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Deployer</p>
                  <p className="text-gray-300 text-sm mt-1">{currentEnv.deployer.split('@')[0]}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Deployed</p>
                  <p className="text-gray-300 text-sm mt-1">{currentEnv.timestamp}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700 space-y-3">
                <div>
                  <label className="text-sm text-gray-400">Select Branch</label>
                  <Select defaultValue="main">
                    <SelectTrigger className="mt-2 bg-gray-700 border-gray-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-700 border-gray-600">
                      <SelectItem value="main">main</SelectItem>
                      <SelectItem value="develop">develop</SelectItem>
                      <SelectItem value="staging">staging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={handleDeploy}
                    disabled={isDeploying}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {isDeploying ? 'Deploying...' : `Deploy to ${selectedEnv}`}
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="text-orange-400 border-orange-600 hover:bg-orange-950">
                        Rollback
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-gray-800 border-gray-700">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-gray-100">Rollback Deployment</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                          Roll back to the previous version? This action cannot be undone immediately.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogCancel className="bg-gray-700 text-gray-100 hover:bg-gray-600">Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-red-600 hover:bg-red-700">Rollback</AlertDialogAction>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-gray-100">Deployment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(selectedEnv === 'staging' ? stagingDeployments : prodDeployments).map(deployment => (
                  <div key={deployment.id} className="flex items-center justify-between p-3 bg-gray-700 rounded">
                    <div>
                      <p className="text-gray-200 font-medium">{deployment.version}</p>
                      <p className="text-xs text-gray-400 mt-1">by {deployment.deployer.split('@')[0]} - {deployment.timestamp}</p>
                    </div>
                    <StatusBadge status={deployment.status} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// Pipeline History Screen
function PipelineHistoryScreen() {
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-100">Pipeline History</h1>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40 bg-gray-700 border-gray-600">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-gray-700 border-gray-600">
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="90d">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-100">Success Rate Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex items-end justify-between gap-2">
              {[85, 88, 86, 90, 92, 88, 91].map((rate, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-green-500 to-green-600 rounded-t"
                    style={{ height: `${(rate / 100) * 120}px` }}
                  />
                  <span className="text-xs text-gray-500 mt-2">{i + 1}d</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400 mt-4">Average: 88.6%</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-gray-100">Execution Time Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex items-end justify-between gap-2">
              {[3.5, 3.2, 3.8, 3.1, 3.6, 3.3, 3.4].map((time, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-600 rounded-t"
                    style={{ height: `${(time / 4) * 120}px` }}
                  />
                  <span className="text-xs text-gray-500 mt-2">{i + 1}d</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400 mt-4">Average: 3.4 minutes</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-800 border-gray-700">
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-gray-100">All Pipeline Runs</CardTitle>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-700">
                <tr>
                  <th className="text-left py-2 px-2 text-gray-400 font-medium">Repository</th>
                  <th className="text-left py-2 px-2 text-gray-400 font-medium">Branch</th>
                  <th className="text-left py-2 px-2 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-2 px-2 text-gray-400 font-medium">Duration</th>
                  <th className="text-left py-2 px-2 text-gray-400 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {sampleRuns.map((run, i) => (
                  <tr key={run.id} className="hover:bg-gray-700 transition-colors">
                    <td className="py-2 px-2 text-gray-300">{samplePipelines[i % samplePipelines.length].repository}</td>
                    <td className="py-2 px-2 text-gray-400">{run.branch}</td>
                    <td className="py-2 px-2"><StatusBadge status={run.status} /></td>
                    <td className="py-2 px-2 text-gray-300">{run.duration}</td>
                    <td className="py-2 px-2 text-gray-400 text-xs">{run.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Trigger Pipeline Dialog
function TriggerPipelineDialog({ pipeline, isOpen, onOpenChange }: { pipeline: Pipeline | null; isOpen: boolean; onOpenChange: (open: boolean) => void }) {
  const [branch, setBranch] = useState(pipeline?.branch || 'main')
  const [isTriggering, setIsTriggering] = useState(false)

  const handleTrigger = async () => {
    setIsTriggering(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsTriggering(false)
    onOpenChange(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-gray-800 border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-gray-100">Trigger Pipeline</DialogTitle>
          <DialogDescription className="text-gray-400">
            {pipeline ? `Trigger a new run for ${pipeline.repository}` : 'Select a pipeline to trigger'}
          </DialogDescription>
        </DialogHeader>

        {pipeline && (
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-gray-400">Repository</label>
              <div className="mt-2 p-3 bg-gray-700 rounded text-gray-300">{pipeline.repository}</div>
            </div>

            <div>
              <label className="text-sm text-gray-400">Branch</label>
              <Select value={branch} onValueChange={setBranch}>
                <SelectTrigger className="mt-2 bg-gray-700 border-gray-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  <SelectItem value="main">main</SelectItem>
                  <SelectItem value="develop">develop</SelectItem>
                  <SelectItem value="staging">staging</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-blue-900 border border-blue-700 p-3 rounded text-sm text-blue-200">
              This will trigger a new pipeline run on the selected branch.
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={handleTrigger}
                disabled={isTriggering}
              >
                {isTriggering ? 'Triggering...' : 'Trigger Pipeline'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

// Main App Component
export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState('dashboard')
  const [screenData, setScreenData] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [triggerDialogOpen, setTriggerDialogOpen] = useState(false)
  const [notificationCount, setNotificationCount] = useState(2)

  const handleNavigate = (screen: string, data?: any) => {
    setCurrentScreen(screen)
    setScreenData(data)
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsRefreshing(false)
  }

  const handleTrigger = (pipeline: Pipeline) => {
    setScreenData({ pipeline })
    setTriggerDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-800 border-r border-gray-700 transition-all duration-300 flex flex-col`}>
          <div className="p-4 border-b border-gray-700 flex items-center justify-between">
            {sidebarOpen && <h2 className="font-bold text-lg text-blue-400">CI/CD Pipeline</h2>}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-gray-700 rounded"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'deployments', label: 'Deployments', icon: Zap },
              { id: 'history', label: 'Pipeline History', icon: History }
            ].map(item => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded transition-colors ${
                    currentScreen === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </button>
              )
            })}
          </nav>

          {sidebarOpen && (
            <div className="p-4 border-t border-gray-700 text-xs text-gray-500">
              <p>Build v2.1.3</p>
              <p>Last updated 5m ago</p>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-100">CI/CD Pipeline Manager</h1>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-700 rounded">
                <Bell className="w-5 h-5 text-gray-400" />
                {notificationCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notificationCount}
                  </span>
                )}
              </button>
              <button className="p-2 hover:bg-gray-700 rounded" title="Logout">
                <LogOut className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {currentScreen === 'dashboard' && (
              <DashboardScreen
                onNavigate={handleNavigate}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
                onTrigger={handleTrigger}
              />
            )}
            {currentScreen === 'details' && screenData && (
              <PipelineDetailsScreen
                pipeline={screenData.pipeline}
                onNavigate={handleNavigate}
              />
            )}
            {currentScreen === 'deployments' && (
              <DeploymentsScreen onNavigate={handleNavigate} />
            )}
            {currentScreen === 'history' && (
              <PipelineHistoryScreen />
            )}
          </div>
        </div>
      </div>

      {/* Trigger Pipeline Dialog */}
      <TriggerPipelineDialog
        pipeline={screenData?.pipeline || null}
        isOpen={triggerDialogOpen}
        onOpenChange={setTriggerDialogOpen}
      />
    </div>
  )
}
