"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Navbar from "@/components/layout/navbar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, Search, MoreHorizontal, Eye, Edit, Pause, Play, Trash2, Calendar, MapPin, Users } from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

interface JobListing {
  id: string
  title: string
  location: string
  job_type: string
  experience_level: string
  status: "active" | "paused" | "closed"
  applications: number
  views: number
  created_at: string
  salary_min?: number
  salary_max?: number
  remote: boolean
}

export default function EmployerJobsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [jobs, setJobs] = useState<JobListing[]>([])
  const [filteredJobs, setFilteredJobs] = useState<JobListing[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const router = useRouter()

  // Mock job data
  const mockJobs: JobListing[] = [
    {
      id: "1",
      title: "Senior Full Stack Developer",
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
    },
    {
      id: "2",
      title: "Frontend Developer",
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
    },
    {
      id: "3",
      title: "DevOps Engineer",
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
    },
    {
      id: "4",
      title: "UI/UX Designer",
      location: "New York, NY",
      job_type: "contract",
      experience_level: "mid",
      status: "closed",
      applications: 15,
      views: 203,
      created_at: "2024-01-10T10:00:00Z",
      salary_min: 70000,
      salary_max: 90000,
      remote: false,
    },
  ]

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      if (currentUser.role !== "employer") {
        router.push("/")
        return
      }
      setUser(currentUser)
      setJobs(mockJobs)
      setFilteredJobs(mockJobs)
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
          job.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((job) => job.status === statusFilter)
    }

    setFilteredJobs(filtered)
  }, [searchTerm, statusFilter, jobs])

  const handleStatusChange = (jobId: string, newStatus: "active" | "paused" | "closed") => {
    setJobs(jobs.map((job) => (job.id === jobId ? { ...job, status: newStatus } : job)))
  }

  const handleDelete = (jobId: string) => {
    if (confirm("Are you sure you want to delete this job posting?")) {
      setJobs(jobs.filter((job) => job.id !== jobId))
    }
  }

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return "Salary not specified"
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
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
              <p className="text-gray-600 mt-2">Manage your job postings and track applications</p>
            </div>
            <Link href="/employer/jobs/new">
              <Button className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Post New Job
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                  <p className="text-2xl font-bold">{jobs.length}</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Eye className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                  <p className="text-2xl font-bold">{jobs.filter((j) => j.status === "active").length}</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <Play className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold">{jobs.reduce((sum, job) => sum + job.applications, 0)}</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Views</p>
                  <p className="text-2xl font-bold">{jobs.reduce((sum, job) => sum + job.views, 0)}</p>
                </div>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Eye className="w-5 h-5 text-orange-600" />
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
                    placeholder="Search jobs..."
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
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <Badge
                        variant={
                          job.status === "active" ? "default" : job.status === "paused" ? "secondary" : "outline"
                        }
                      >
                        {job.status}
                      </Badge>
                      {job.remote && <Badge variant="outline">Remote</Badge>}
                    </div>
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
                      <span className="text-gray-600">{formatSalary(job.salary_min, job.salary_max)}</span>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/employer/jobs/${job.id}`)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push(`/employer/jobs/${job.id}/edit`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Job
                      </DropdownMenuItem>
                      {job.status === "active" ? (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, "paused")}>
                          <Pause className="w-4 h-4 mr-2" />
                          Pause Job
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem onClick={() => handleStatusChange(job.id, "active")}>
                          <Play className="w-4 h-4 mr-2" />
                          Activate Job
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleDelete(job.id)} className="text-red-600">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Job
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
                <Eye className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search criteria"
                  : "Get started by posting your first job"}
              </p>
              {!searchTerm && statusFilter === "all" && (
                <Link href="/employer/jobs/new">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Post Your First Job
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
