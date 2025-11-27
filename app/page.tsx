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
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar
} from '@/components/ui/sidebar'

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
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pipeline Dashboard</h1>
          <p className="text-muted-foreground mt-2">Monitor and manage CI/CD pipelines across all repositories</p>
        </div>
        <Button onClick={onRefresh} disabled={isRefreshing} size="lg">
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pipelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{samplePipelines.length}</div>
            <p className="text-xs text-muted-foreground mt-1">repositories monitored</p>
          </CardContent>
        </Card>

        <Card className="border-emerald-200 dark:border-emerald-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">Successful</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{successCount}</div>
            <p className="text-xs text-muted-foreground mt-1">passing pipelines</p>
          </CardContent>
        </Card>

        <Card className="border-red-200 dark:border-red-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-red-700 dark:text-red-300">Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600 dark:text-red-400">{failureCount}</div>
            <p className="text-xs text-muted-foreground mt-1">require attention</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 dark:border-amber-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-amber-700 dark:text-amber-300">Running</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{runningCount}</div>
            <p className="text-xs text-muted-foreground mt-1">in progress</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Pipelines</CardTitle>
          <CardDescription>Search and filter repositories by status</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search repositories..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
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

          {filteredPipelines.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No pipelines found</p>
            </div>
          )}
        </CardContent>
      </Card>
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
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <LayoutDashboard className="w-4 h-4" />
        <button onClick={() => onNavigate('dashboard')} className="hover:text-foreground transition-colors">
          Dashboard
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium">{pipeline.repository}</span>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{pipeline.repository}</h1>
          <p className="text-muted-foreground mt-2">{pipeline.lastCommit}</p>
          <div className="flex items-center gap-3 mt-4">
            <StatusBadge status={pipeline.status} />
            <span className="text-sm text-muted-foreground">{pipeline.lastRun}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => onNavigate('trigger')}>
            <Play className="w-4 h-4 mr-2" />
            Trigger New Run
          </Button>
          <Button variant="outline">
            <ExternalLink className="w-4 h-4 mr-2" />
            View on GitHub
          </Button>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="runs">Runs</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground">Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <StatusBadge status={pipeline.status} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{successRate}%</div>
                <div className="h-1.5 bg-secondary rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 dark:bg-emerald-600 rounded-full transition-all duration-300"
                    style={{ width: `${successRate}%` }}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-muted-foreground">Last Run</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-semibold">{pipeline.lastRun}</div>
                <div className="text-xs text-muted-foreground mt-1">{pipeline.duration}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Commit Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Author:</span>
                <span className="font-medium">{pipeline.commitAuthor}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Message:</span>
                <span className="font-medium">{pipeline.lastCommit}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Branch:</span>
                <span className="font-medium">{pipeline.branch}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="runs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pipeline Runs</CardTitle>
              <CardDescription>Recent execution history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">ID</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">Commit</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">User</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">Duration</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">Status</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">Time</th>
                      <th className="text-left py-3 px-3 text-muted-foreground font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {sampleRuns.map(run => (
                      <tr key={run.id} className="hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-3">#{run.id}</td>
                        <td className="py-3 px-3 font-mono text-xs text-muted-foreground">{run.commitHash}</td>
                        <td className="py-3 px-3 text-sm">{run.user.split('@')[0]}</td>
                        <td className="py-3 px-3">{run.duration}</td>
                        <td className="py-3 px-3"><StatusBadge status={run.status} /></td>
                        <td className="py-3 px-3 text-xs text-muted-foreground">{run.timestamp}</td>
                        <td className="py-3 px-3">
                          <button className="text-primary hover:underline text-xs font-medium">View Logs</button>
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
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div>
                <CardTitle>Execution Logs</CardTitle>
                <CardDescription>Latest pipeline run output</CardDescription>
              </div>
              <button
                onClick={() => setExpandedLog(!expandedLog)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedLog ? 'rotate-180' : ''}`} />
              </button>
            </CardHeader>
            {expandedLog && (
              <CardContent>
                <div className="bg-muted p-4 rounded-lg font-mono text-xs text-foreground max-h-96 overflow-y-auto space-y-1 border">
                  <div className="text-muted-foreground">Starting pipeline execution...</div>
                  <div>Installing dependencies: npm install</div>
                  <div>Successfully installed 245 packages</div>
                  <div>Running linter: eslint src/</div>
                  <div className="text-amber-600 dark:text-amber-400">Warning: unused variable 'logger' in src/utils/helpers.ts:24</div>
                  <div>Running tests: jest</div>
                  <div>Test suites: 12 passed, 0 failed</div>
                  <div>Coverage: 87.5%</div>
                  <div>Building application: next build</div>
                  <div className="text-red-600 dark:text-red-400">Error: TypeScript compilation failed</div>
                  <div className="text-red-600 dark:text-red-400">src/components/Form.tsx:145 - Property 'value' does not exist on type 'Event'</div>
                  <div className="text-red-600 dark:text-red-400">Build failed with 1 error</div>
                  <div className="text-red-600 dark:text-red-400 font-bold">Pipeline execution FAILED</div>
                </div>
              </CardContent>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="config" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pipeline Configuration</CardTitle>
              <CardDescription>Workflow configuration (.github/workflows/main.yml)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg font-mono text-xs text-foreground overflow-x-auto border">
                <pre className="whitespace-pre-wrap break-words">{`name: CI/CD Pipeline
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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Deployments</h1>
        <p className="text-muted-foreground mt-2">Manage and control deployments across environments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Select Environment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {['staging', 'production'].map(env => (
                <button
                  key={env}
                  onClick={() => setSelectedEnv(env)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    selectedEnv === env
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/80'
                  }`}
                >
                  <div className="capitalize font-semibold text-sm">{env}</div>
                  <div className="text-xs mt-1 opacity-75">
                    Current: v{currentEnv.version.substring(1)}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Deployment</CardTitle>
              <CardDescription>{selectedEnv} environment</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Version</p>
                  <p className="text-2xl font-bold">{currentEnv.version}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</p>
                  <StatusBadge status={currentEnv.status} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Deployer</p>
                  <p className="text-sm">{currentEnv.deployer.split('@')[0]}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Deployed</p>
                  <p className="text-sm">{currentEnv.timestamp}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Select Branch</label>
                  <Select defaultValue="main">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">main</SelectItem>
                      <SelectItem value="develop">develop</SelectItem>
                      <SelectItem value="staging">staging</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    className="flex-1"
                    onClick={handleDeploy}
                    disabled={isDeploying}
                  >
                    {isDeploying && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {!isDeploying && <Play className="w-4 h-4 mr-2" />}
                    {isDeploying ? 'Deploying...' : `Deploy to ${selectedEnv}`}
                  </Button>
                  <AlertDialog>
                    <AlertDialog open={false}>
                      <div>
                        <Button variant="destructive" size="sm" onClick={() => {}}>
                          Rollback
                        </Button>
                      </div>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Rollback Deployment</AlertDialogTitle>
                          <AlertDialogDescription>
                            Roll back {selectedEnv} to the previous version? This action cannot be undone immediately.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <div className="flex gap-2 justify-end">
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction>Rollback</AlertDialogAction>
                        </div>
                      </AlertDialogContent>
                    </AlertDialog>
                  </AlertDialog>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Deployment History</CardTitle>
              <CardDescription>Recent deployments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {(selectedEnv === 'staging' ? stagingDeployments : prodDeployments).map(deployment => (
                  <div key={deployment.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors">
                    <div>
                      <p className="font-medium">{deployment.version}</p>
                      <p className="text-xs text-muted-foreground mt-1">by {deployment.deployer.split('@')[0]} • {deployment.timestamp}</p>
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
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pipeline History</h1>
          <p className="text-muted-foreground mt-2">Historical trends and performance metrics</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="90d">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Success Rate Trend</CardTitle>
            <CardDescription>Pipeline success percentage over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex items-end justify-between gap-2">
              {[85, 88, 86, 90, 92, 88, 91].map((rate, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-emerald-500 to-emerald-600 dark:from-emerald-600 dark:to-emerald-500 rounded-t transition-all duration-300"
                    style={{ height: `${(rate / 100) * 120}px` }}
                  />
                  <span className="text-xs text-muted-foreground mt-2">D{i + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">Average: 88.6%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Execution Time Trend</CardTitle>
            <CardDescription>Average pipeline duration over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex items-end justify-between gap-2">
              {[3.5, 3.2, 3.8, 3.1, 3.6, 3.3, 3.4].map((time, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-500 rounded-t transition-all duration-300"
                    style={{ height: `${(time / 4) * 120}px` }}
                  />
                  <span className="text-xs text-muted-foreground mt-2">D{i + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">Average: 3.4 min</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <div>
            <CardTitle>All Pipeline Runs</CardTitle>
            <CardDescription>Complete execution history</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium">Repository</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium">Branch</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium">Status</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium">Duration</th>
                  <th className="text-left py-3 px-3 text-muted-foreground font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {sampleRuns.map((run, i) => (
                  <tr key={run.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-3 font-medium">{samplePipelines[i % samplePipelines.length].repository}</td>
                    <td className="py-3 px-3">{run.branch}</td>
                    <td className="py-3 px-3"><StatusBadge status={run.status} /></td>
                    <td className="py-3 px-3">{run.duration}</td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{run.timestamp}</td>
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
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Trigger Pipeline</DialogTitle>
          <DialogDescription>
            {pipeline ? `Trigger a new run for ${pipeline.repository}` : 'Select a pipeline to trigger'}
          </DialogDescription>
        </DialogHeader>

        {pipeline && (
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Repository</label>
              <div className="mt-2 p-3 bg-secondary rounded-lg text-sm">{pipeline.repository}</div>
            </div>

            <div>
              <label className="text-sm font-medium">Branch</label>
              <Select value={branch} onValueChange={setBranch}>
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="main">main</SelectItem>
                  <SelectItem value="develop">develop</SelectItem>
                  <SelectItem value="staging">staging</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-3 rounded-lg text-sm text-blue-900 dark:text-blue-300">
              This will trigger a new pipeline run on the selected branch.
            </div>

            <div className="flex gap-2 pt-4">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button
                className="flex-1"
                onClick={handleTrigger}
                disabled={isTriggering}
              >
                {isTriggering && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isTriggering ? 'Triggering...' : 'Trigger Pipeline'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

// Sidebar Navigation Component
function SidebarNav({ currentScreen, onNavigate }: { currentScreen: string; onNavigate: (screen: string) => void }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'deployments', label: 'Deployments', icon: Zap },
    { id: 'history', label: 'Pipeline History', icon: History }
  ]

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2">
          <h2 className="font-bold text-lg">CI/CD Pipeline</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  asChild
                  isActive={currentScreen === item.id}
                  onClick={() => onNavigate(item.id)}
                  className="cursor-pointer"
                >
                  <button className="w-full justify-start">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}

// Header Component
function AppHeader({ notificationCount }: { notificationCount: number }) {
  return (
    <div className="border-b bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold tracking-tight">CI/CD Pipeline Manager</h1>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  {notificationCount > 0 && (
                    <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">
                      {notificationCount}
                    </span>
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>You have {notificationCount} notification{notificationCount !== 1 ? 's' : ''}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button variant="ghost" size="icon">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Main App Component
export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState('dashboard')
  const [screenData, setScreenData] = useState<any>(null)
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
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <SidebarNav currentScreen={currentScreen} onNavigate={handleNavigate} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <AppHeader notificationCount={notificationCount} />

          <div className="flex-1 overflow-y-auto">
            <main className="p-6">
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
            </main>
          </div>
        </div>
      </div>

      <TriggerPipelineDialog
        pipeline={screenData?.pipeline || null}
        isOpen={triggerDialogOpen}
        onOpenChange={setTriggerDialogOpen}
      />
    </SidebarProvider>
  )
}
