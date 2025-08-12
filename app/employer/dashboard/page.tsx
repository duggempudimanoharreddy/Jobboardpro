"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Users, Eye, Plus, Calendar, TrendingUp, Building2 } from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

export default function EmployerDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      if (currentUser.role !== "employer") {
        router.push("/")
        return
      }
      setUser(currentUser)
    } else {
      router.push("/login")
    }
  }, [router])

  const stats = {
    activeJobs: 3,
    totalApplications: 24,
    pendingReviews: 8,
    hiredCandidates: 2,
  }

  const recentJobs = [
    {
      id: "1",
      title: "Senior Full Stack Developer",
      status: "active",
      applications: 12,
      posted: "2024-01-15",
      location: "San Francisco, CA",
    },
    {
      id: "2",
      title: "Frontend Developer",
      status: "active",
      applications: 8,
      posted: "2024-01-14",
      location: "Seattle, WA",
    },
    {
      id: "3",
      title: "DevOps Engineer",
      status: "active",
      applications: 4,
      posted: "2024-01-13",
      location: "Remote",
    },
  ]

  const recentApplications = [
    {
      id: "1",
      candidateName: "Jane Developer",
      jobTitle: "Senior Full Stack Developer",
      appliedDate: "2024-01-16",
      status: "pending",
    },
    {
      id: "2",
      candidateName: "Sarah Johnson",
      jobTitle: "Frontend Developer",
      appliedDate: "2024-01-15",
      status: "reviewed",
    },
    {
      id: "3",
      candidateName: "Mike Chen",
      jobTitle: "DevOps Engineer",
      appliedDate: "2024-01-14",
      status: "interviewed",
    },
  ]

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.first_name}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeJobs}</div>
              <p className="text-xs text-muted-foreground">Currently hiring</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalApplications}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingReviews}</div>
              <p className="text-xs text-muted-foreground">Need attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hired</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.hiredCandidates}</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Jobs */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Job Postings</CardTitle>
                <Button onClick={() => alert("Job posting feature coming soon!")}>
                  <Plus className="w-4 h-4 mr-2" />
                  Post Job
                </Button>
              </div>
              <CardDescription>Your latest job postings and their performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{job.title}</h4>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Building2 className="w-4 h-4 mr-1" />
                        <span>{job.location}</span>
                        <span className="mx-2">•</span>
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{new Date(job.posted).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{job.applications} applications</div>
                      <Badge variant={job.status === "active" ? "default" : "secondary"}>{job.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 bg-transparent"
                onClick={() => alert("Job management feature coming soon!")}
              >
                View All Jobs
              </Button>
            </CardContent>
          </Card>

          {/* Recent Applications */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Latest candidates who applied to your jobs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplications.map((application) => (
                  <div key={application.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium">{application.candidateName}</h4>
                      <p className="text-sm text-gray-600">{application.jobTitle}</p>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{new Date(application.appliedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge
                      variant={
                        application.status === "pending"
                          ? "secondary"
                          : application.status === "reviewed"
                            ? "default"
                            : application.status === "interviewed"
                              ? "outline"
                              : "default"
                      }
                    >
                      {application.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 bg-transparent"
                onClick={() => alert("Application management feature coming soon!")}
              >
                View All Applications
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
