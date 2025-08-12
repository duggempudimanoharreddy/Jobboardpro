"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/layout/navbar"
import JobCard from "@/components/jobs/job-card"
import JobFiltersComponent from "@/components/jobs/job-filters"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search } from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

interface JobFilters {
  search: string
  location: string
  jobType: string
  experienceLevel: string
  remote: boolean
  salaryMin: string
}

// Mock job data
const mockJobs = [
  {
    id: "750e8400-e29b-41d4-a716-446655440001",
    title: "Senior Full Stack Developer",
    description:
      "We are seeking a talented Senior Full Stack Developer to join our growing team. You will be responsible for developing and maintaining web applications using modern technologies like React, Node.js, and PostgreSQL.",
    requirements:
      "Bachelor's degree in Computer Science or related field. 5+ years of experience with React, Node.js, and PostgreSQL.",
    salary_min: 120000,
    salary_max: 160000,
    currency: "USD",
    job_type: "full-time" as const,
    experience_level: "senior" as const,
    location: "San Francisco, CA",
    remote: true,
    skills: ["React", "Node.js", "PostgreSQL", "AWS", "TypeScript"],
    company_id: "650e8400-e29b-41d4-a716-446655440001",
    posted_by: "550e8400-e29b-41d4-a716-446655440002",
    status: "active" as const,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
    company: {
      id: "650e8400-e29b-41d4-a716-446655440001",
      name: "TechCorp Solutions",
      location: "San Francisco, CA",
    },
  },
  {
    id: "750e8400-e29b-41d4-a716-446655440002",
    title: "Frontend Developer",
    description:
      "Join our startup as a Frontend Developer and help build the next generation of fintech applications. Work with cutting-edge technologies in a fast-paced environment.",
    requirements: "3+ years of experience with React or Vue.js. Strong understanding of HTML, CSS, and JavaScript.",
    salary_min: 80000,
    salary_max: 120000,
    currency: "USD",
    job_type: "full-time" as const,
    experience_level: "mid" as const,
    location: "Seattle, WA",
    remote: true,
    skills: ["React", "Vue.js", "JavaScript", "CSS", "HTML", "Webpack"],
    company_id: "650e8400-e29b-41d4-a716-446655440002",
    posted_by: "550e8400-e29b-41d4-a716-446655440004",
    status: "active" as const,
    created_at: "2024-01-14T10:00:00Z",
    updated_at: "2024-01-14T10:00:00Z",
    company: {
      id: "650e8400-e29b-41d4-a716-446655440002",
      name: "StartupXYZ",
      location: "Seattle, WA",
    },
  },
  {
    id: "750e8400-e29b-41d4-a716-446655440003",
    title: "DevOps Engineer",
    description:
      "Looking for an experienced DevOps Engineer to manage our cloud infrastructure and deployment pipelines. You will work with Kubernetes, Docker, and CI/CD tools.",
    requirements:
      "Experience with Kubernetes, Docker, CI/CD pipelines. Knowledge of cloud platforms and infrastructure as code.",
    salary_min: 100000,
    salary_max: 140000,
    currency: "USD",
    job_type: "full-time" as const,
    experience_level: "mid" as const,
    location: "Remote",
    remote: true,
    skills: ["Kubernetes", "Docker", "AWS", "Terraform", "Jenkins"],
    company_id: "650e8400-e29b-41d4-a716-446655440001",
    posted_by: "550e8400-e29b-41d4-a716-446655440002",
    status: "active" as const,
    created_at: "2024-01-13T10:00:00Z",
    updated_at: "2024-01-13T10:00:00Z",
    company: {
      id: "650e8400-e29b-41d4-a716-446655440001",
      name: "TechCorp Solutions",
      location: "Remote",
    },
  },
]

export default function JobsPage() {
  const [jobs, setJobs] = useState(mockJobs)
  const [filteredJobs, setFilteredJobs] = useState(mockJobs)
  const [user, setUser] = useState<User | null>(null)
  const [applicationMessage, setApplicationMessage] = useState("")

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  const handleFiltersChange = (filters: JobFilters) => {
    let filtered = [...jobs]

    if (filters.search) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.company.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          job.skills?.some((skill) => skill.toLowerCase().includes(filters.search.toLowerCase())),
      )
    }

    if (filters.location) {
      filtered = filtered.filter(
        (job) =>
          job.location?.toLowerCase().includes(filters.location.toLowerCase()) ||
          (filters.location.toLowerCase() === "remote" && job.remote),
      )
    }

    if (filters.jobType && filters.jobType !== "all") {
      filtered = filtered.filter((job) => job.job_type === filters.jobType)
    }

    if (filters.experienceLevel && filters.experienceLevel !== "all") {
      filtered = filtered.filter((job) => job.experience_level === filters.experienceLevel)
    }

    if (filters.remote) {
      filtered = filtered.filter((job) => job.remote)
    }

    if (filters.salaryMin) {
      const minSalary = Number.parseInt(filters.salaryMin)
      filtered = filtered.filter(
        (job) => (job.salary_min && job.salary_min >= minSalary) || (job.salary_max && job.salary_max >= minSalary),
      )
    }

    setFilteredJobs(filtered)
  }

  const handleApply = (jobId: string) => {
    if (!user) {
      setApplicationMessage("Please log in to apply for jobs.")
      return
    }

    if (user.role !== "job_seeker") {
      setApplicationMessage("Only job seekers can apply for jobs.")
      return
    }

    // Mock application submission
    setApplicationMessage("Application submitted successfully! The employer will review your application.")
    setTimeout(() => setApplicationMessage(""), 5000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Find Jobs</h1>
          <p className="text-gray-600 mt-2">Discover your next career opportunity</p>
        </div>

        {applicationMessage && (
          <Alert className="mb-6">
            <AlertDescription>{applicationMessage}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <JobFiltersComponent onFiltersChange={handleFiltersChange} />
          </div>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-gray-600">
                {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="space-y-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} onApply={handleApply} showApplyButton={user?.role === "job_seeker"} />
                ))
              ) : (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600">Try adjusting your search criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
