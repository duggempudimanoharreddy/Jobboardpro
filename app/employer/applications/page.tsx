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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, MoreHorizontal, Eye, CheckCircle, XCircle, Clock, Calendar, Mail, Phone } from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

interface Application {
  id: string
  candidate_name: string
  candidate_email: string
  candidate_phone?: string
  job_title: string
  job_id: string
  cover_letter?: string
  resume_url?: string
  status: "pending" | "reviewed" | "interviewed" | "accepted" | "rejected"
  applied_at: string
  experience_years?: number
  skills?: string[]
}

export default function EmployerApplicationsPage() {
  const [user, setUser] = useState<User | null>(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [filteredApplications, setFilteredApplications] = useState<Application[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [jobFilter, setJobFilter] = useState("all")
  const router = useRouter()

  // Mock applications data
  const mockApplications: Application[] = [
    {
      id: "1",
      candidate_name: "Jane Developer",
      candidate_email: "jane.dev@email.com",
      candidate_phone: "+1234567890",
      job_title: "Senior Full Stack Developer",
      job_id: "1",
      cover_letter:
        "I am very interested in this Senior Full Stack Developer position. My experience with React and Node.js makes me a great fit for your team.",
      status: "pending",
      applied_at: "2024-01-16T10:30:00Z",
      experience_years: 4,
      skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    },
    {
      id: "2",
      candidate_name: "Sarah Johnson",
      candidate_email: "sarah.j@email.com",
      candidate_phone: "+1234567891",
      job_title: "Frontend Developer",
      job_id: "2",
      cover_letter:
        "I would love to contribute to your fintech startup as a Frontend Developer. I have extensive experience with React and modern frontend technologies.",
      status: "reviewed",
      applied_at: "2024-01-15T14:20:00Z",
      experience_years: 3,
      skills: ["React", "Vue.js", "CSS", "JavaScript"],
    },
    {
      id: "3",
      candidate_name: "Mike Chen",
      candidate_email: "mike.chen@email.com",
      job_title: "DevOps Engineer",
      job_id: "3",
      status: "interviewed",
      applied_at: "2024-01-14T09:15:00Z",
      experience_years: 5,
      skills: ["Kubernetes", "Docker", "AWS", "Terraform"],
    },
    {
      id: "4",
      candidate_name: "Alex Rodriguez",
      candidate_email: "alex.r@email.com",
      job_title: "Senior Full Stack Developer",
      job_id: "1",
      status: "accepted",
      applied_at: "2024-01-13T16:45:00Z",
      experience_years: 6,
      skills: ["React", "Python", "Django", "PostgreSQL"],
    },
    {
      id: "5",
      candidate_name: "Emily Davis",
      candidate_email: "emily.d@email.com",
      job_title: "Frontend Developer",
      job_id: "2",
      status: "rejected",
      applied_at: "2024-01-12T11:30:00Z",
      experience_years: 2,
      skills: ["HTML", "CSS", "JavaScript"],
    },
  ]

  const jobTitles = Array.from(new Set(mockApplications.map((app) => app.job_title)))

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      if (currentUser.role !== "employer") {
        router.push("/")
        return
      }
      setUser(currentUser)
      setApplications(mockApplications)
      setFilteredApplications(mockApplications)
    } else {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    let filtered = applications

    if (searchTerm) {
      filtered = filtered.filter(
        (app) =>
          app.candidate_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.candidate_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.job_title.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((app) => app.status === statusFilter)
    }

    if (jobFilter !== "all") {
      filtered = filtered.filter((app) => app.job_title === jobFilter)
    }

    setFilteredApplications(filtered)
  }, [searchTerm, statusFilter, jobFilter, applications])

  const handleStatusChange = (applicationId: string, newStatus: Application["status"]) => {
    setApplications(applications.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app)))
  }

  const getStatusIcon = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />
      case "reviewed":
        return <Eye className="w-4 h-4" />
      case "interviewed":
        return <Calendar className="w-4 h-4" />
      case "accepted":
        return <CheckCircle className="w-4 h-4" />
      case "rejected":
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "reviewed":
        return "default"
      case "interviewed":
        return "outline"
      case "accepted":
        return "default"
      case "rejected":
        return "destructive"
      default:
        return "secondary"
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Applications</h1>
          <p className="text-gray-600 mt-2">Review and manage candidate applications</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total</p>
                  <p className="text-2xl font-bold">{applications.length}</p>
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
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold">{applications.filter((a) => a.status === "pending").length}</p>
                </div>
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Reviewed</p>
                  <p className="text-2xl font-bold">{applications.filter((a) => a.status === "reviewed").length}</p>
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
                  <p className="text-sm font-medium text-gray-600">Interviewed</p>
                  <p className="text-2xl font-bold">{applications.filter((a) => a.status === "interviewed").length}</p>
                </div>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Accepted</p>
                  <p className="text-2xl font-bold">{applications.filter((a) => a.status === "accepted").length}</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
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
                    placeholder="Search candidates or jobs..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="interviewed">Interviewed</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={jobFilter} onValueChange={setJobFilter}>
                <SelectTrigger className="w-full md:w-64">
                  <SelectValue placeholder="Filter by job" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  {jobTitles.map((title) => (
                    <SelectItem key={title} value={title}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <Card key={application.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>
                        {application.candidate_name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{application.candidate_name}</h3>
                        <Badge variant={getStatusColor(application.status)} className="flex items-center gap-1">
                          {getStatusIcon(application.status)}
                          {application.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Applied for: <strong>{application.job_title}</strong>
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          <span>{application.candidate_email}</span>
                        </div>
                        {application.candidate_phone && (
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            <span>{application.candidate_phone}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(application.applied_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      {application.experience_years && (
                        <p className="text-sm text-gray-600 mb-2">
                          <strong>{application.experience_years}</strong> years of experience
                        </p>
                      )}
                      {application.skills && application.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {application.skills.slice(0, 4).map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {application.skills.length > 4 && (
                            <Badge variant="outline" className="text-xs">
                              +{application.skills.length - 4} more
                            </Badge>
                          )}
                        </div>
                      )}
                      {application.cover_letter && (
                        <p className="text-sm text-gray-700 line-clamp-2">{application.cover_letter}</p>
                      )}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => alert(`Viewing ${application.candidate_name}'s full application`)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Full Application
                      </DropdownMenuItem>
                      {application.status === "pending" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(application.id, "reviewed")}>
                          <Eye className="w-4 h-4 mr-2" />
                          Mark as Reviewed
                        </DropdownMenuItem>
                      )}
                      {(application.status === "pending" || application.status === "reviewed") && (
                        <DropdownMenuItem onClick={() => handleStatusChange(application.id, "interviewed")}>
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule Interview
                        </DropdownMenuItem>
                      )}
                      {application.status === "interviewed" && (
                        <>
                          <DropdownMenuItem onClick={() => handleStatusChange(application.id, "accepted")}>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept Candidate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(application.id, "rejected")}>
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject Candidate
                          </DropdownMenuItem>
                        </>
                      )}
                      <DropdownMenuItem onClick={() => alert(`Sending email to ${application.candidate_email}`)}>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Email
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Eye className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== "all" || jobFilter !== "all"
                  ? "Try adjusting your search criteria"
                  : "Applications will appear here when candidates apply to your jobs"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
