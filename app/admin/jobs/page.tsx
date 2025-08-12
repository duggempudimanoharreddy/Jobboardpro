"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/layout/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Ban,
  CheckCircle,
  Briefcase,
  Calendar,
  MapPin,
  DollarSign,
} from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

interface AdminJob {
  id: string
  title: string
  company_name: string
  location: string
  job_type: string
  experience_level: string
  status: "active" | "paused" | "closed" | "pending_approval"
  applications: number
  views: number
  created_at: string
  salary_min?: number
  salary_max?: number
  remote: boolean
  posted_by: string
  flagged: boolean
}

export default function AdminJobsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [jobs, setJobs] = useState<AdminJob[]>([])
  const [filteredJobs, setFilteredJobs] = useState<AdminJob[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const router = useRouter()

  // Mock jobs data for admin
  const mockAdminJobs: AdminJob[] = [
    {
      id: "1",
      title: "Senior Full Stack Developer",
      company_name: "TechCorp Solutions",
      location: "San Francisco, CA",
      job_type: "full-time",
      experience_level: "senior",
      status: "active",
      applications: 12,
      views: 156,
      created_at: "2024-01-15T10:00:00Z",
      salary_min: 120000,
      salary_max: 160000,
      remote: true,
      posted_by: "employer@techcorp.com",
      flagged: false,
    },
    {
      id: "2",
      title: "Frontend Developer",
      company_name: "StartupXYZ",
      location: "Seattle, WA",
      job_type: "full-time",
      experience_level: "mid",
      status: "active",
      applications: 8,
      views: 89,
      created_at: "2024-01-14T10:00:00Z",
      salary_min: 80000,
      salary_max: 120000,
      remote: true,
      posted_by: "mike.cto@startup.com",
      flagged: false,
    },
    {
      id: "3",
      title: "DevOps Engineer",
      company_name: "TechCorp Solutions",
      location: "Remote",
      job_type: "full-time",
      experience_level: "mid",
      status: "paused",
      applications: 4,
      views: 67,
      created_at: "2024-01-13T10:00:00Z",
      salary_min: 100000,
      salary_max: 140000,
      remote: true,
      posted_by: "employer@techcorp.com",
      flagged: false,
    },
    {
      id: "4",
      title: "Suspicious Job Posting",
      company_name: "Fake Company Inc",
      location: "Unknown",
      job_type: "full-time",
      experience_level: "entry",
      status: "pending_approval",
      applications: 0,
      views: 5,
      created_at: "2024-01-16T10:00:00Z",
      remote: false,
      posted_by: "suspicious@email.com",
      flagged: true,
    },
  ]

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      if (currentUser.role !== "admin") {
        router.push("/")
        return
      }
      setUser(currentUser)
      setJobs(mockAdminJobs)
      setFilteredJobs(mockAdminJobs)
    } else {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    let filtered = jobs

    if (searchTerm) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((job) => job.status === statusFilter)
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((job) => job.job_type === typeFilter)
    }

    setFilteredJobs(filtered)
  }, [searchTerm, statusFilter, typeFilter, jobs])

  const handleStatusChange = (jobId: string, newStatus: AdminJob["status"]) => {
    setJobs(jobs.map((job) => (job.id === jobId ? { ...job, status: newStatus } : job)))
  }

  const handleFlagToggle = (jobId: string) => {
    setJobs(jobs.map((job) => (job.id === jobId ? { ...job, flagged: !job.flagged } : job)))
  }

  const getStatusColor = (status: AdminJob["status"]) => {
    switch (status) {
      case "active":
        return "default"
      case "paused":
        return "secondary"
      case "closed":
        return "outline"
      case "pending_approval":
        return "destructive"
      default:
        return "outline"
    }
  }

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return "Not specified"
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    })
    if (min && max) {
      return `${formatter.format(min)} - ${formatter.format(max)}`
    }
    return formatter.format(min || max || 0)
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Job Management</h1>
          <p className="text-gray-600 mt-2">Monitor and manage all job postings on the platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                  <p className="text-2xl font-bold">{jobs.length}</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold">{jobs.filter((j) => j.status === "active").length}</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold">{jobs.filter((j) => j.status === "pending_approval").length}</p>
                </div>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Eye className="w-5 h-5 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Flagged</p>
                  <p className="text-2xl font-bold">{jobs.filter((j) => j.flagged).length}</p>
                </div>
                <div className="p-2 bg-red-100 rounded-lg">
                  <Ban className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Applications</p>
                  <p className="text-2xl font-bold">{jobs.reduce((sum, job) => sum + job.applications, 0)}</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Eye className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search jobs, companies, or locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                  <SelectItem value="pending_approval">Pending Approval</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="freelance">Freelance</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card
              key={job.id}
              className={`hover:shadow-md transition-shadow ${job.flagged ? "border-red-200 bg-red-50" : ""}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <Badge variant={getStatusColor(job.status)}>{job.status.replace("_", " ")}</Badge>
                      {job.remote && <Badge variant="outline">Remote</Badge>}
                      {job.flagged && <Badge variant="destructive">Flagged</Badge>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>{job.company_name}</strong> • Posted by {job.posted_by}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(job.created_at).toLocaleDateString()}</span>
                      </div>
                      <Badge variant="outline">{job.job_type}</Badge>
                      <Badge variant="outline">{job.experience_level}</Badge>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="text-gray-600">
                        <strong>{job.applications}</strong> applications
                      </span>
                      <span className="text-gray-600">
                        <strong>{job.views}</strong> views
                      </span>
                      <div className="flex items-center gap-1 text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>{formatSalary(job.salary_min, job.salary_max)}</span>
                      </div>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => alert(`Viewing job: ${job.title}`)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => alert(`Editing job: ${job.title}`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Job
                      </DropdownMenuItem>
                      {job.status === "pending_approval" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, "active")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Job
                        </DropdownMenuItem>
                      )}
                      {job.status === "active" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, "paused")}>
                          <Ban className="w-4 h-4 mr-2" />
                          Pause Job
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleFlagToggle(job.id)}>
                        <Ban className="w-4 h-4 mr-2" />
                        {job.flagged ? "Unflag Job" : "Flag Job"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleStatusChange(job.id, "closed")} className="text-red-600">
                        <Ban className="w-4 h-4 mr-2" />
                        Close Job
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Briefcase className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
