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
  Building2,
  Calendar,
  MapPin,
  ExternalLink,
} from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"

interface AdminCompany {
  id: string
  name: string
  description?: string
  website?: string
  industry?: string
  size?: string
  location?: string
  status: "active" | "suspended" | "pending_approval"
  created_by: string
  created_at: string
  jobs_count: number
  flagged: boolean
}

export default function AdminCompaniesPage() {
  const [user, setUser] = useState<User | null>(null)
  const [companies, setCompanies] = useState<AdminCompany[]>([])
  const [filteredCompanies, setFilteredCompanies] = useState<AdminCompany[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [industryFilter, setIndustryFilter] = useState("all")
  const router = useRouter()

  // Mock companies data for admin
  const mockAdminCompanies: AdminCompany[] = [
    {
      id: "1",
      name: "TechCorp Solutions",
      description: "Leading technology solutions provider specializing in cloud computing and AI.",
      website: "https://techcorp.com",
      industry: "Technology",
      size: "100-500",
      location: "San Francisco, CA",
      status: "active",
      created_by: "employer@techcorp.com",
      created_at: "2024-01-01T00:00:00Z",
      jobs_count: 5,
      flagged: false,
    },
    {
      id: "2",
      name: "StartupXYZ",
      description: "Innovative fintech startup disrupting the payment industry.",
      website: "https://startupxyz.com",
      industry: "Fintech",
      size: "10-50",
      location: "Seattle, WA",
      status: "active",
      created_by: "mike.cto@startup.com",
      created_at: "2024-01-05T00:00:00Z",
      jobs_count: 3,
      flagged: false,
    },
    {
      id: "3",
      name: "Global Consulting Inc",
      description: "Management consulting firm serving Fortune 500 companies.",
      website: "https://globalconsulting.com",
      industry: "Consulting",
      size: "500+",
      location: "New York, NY",
      status: "active",
      created_by: "hr@globalconsulting.com",
      created_at: "2024-01-10T00:00:00Z",
      jobs_count: 8,
      flagged: false,
    },
    {
      id: "4",
      name: "Suspicious Corp",
      description: "This company seems suspicious and needs review.",
      industry: "Unknown",
      size: "1-10",
      location: "Unknown",
      status: "pending_approval",
      created_by: "suspicious@email.com",
      created_at: "2024-01-16T00:00:00Z",
      jobs_count: 0,
      flagged: true,
    },
  ]

  const industries = Array.from(new Set(mockAdminCompanies.map((c) => c.industry).filter(Boolean)))

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (currentUser) {
      if (currentUser.role !== "admin") {
        router.push("/")
        return
      }
      setUser(currentUser)
      setCompanies(mockAdminCompanies)
      setFilteredCompanies(mockAdminCompanies)
    } else {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    let filtered = companies

    if (searchTerm) {
      filtered = filtered.filter(
        (company) =>
          company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.location?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((company) => company.status === statusFilter)
    }

    if (industryFilter !== "all") {
      filtered = filtered.filter((company) => company.industry === industryFilter)
    }

    setFilteredCompanies(filtered)
  }, [searchTerm, statusFilter, industryFilter, companies])

  const handleStatusChange = (companyId: string, newStatus: AdminCompany["status"]) => {
    setCompanies(companies.map((company) => (company.id === companyId ? { ...company, status: newStatus } : company)))
  }

  const handleFlagToggle = (companyId: string) => {
    setCompanies(
      companies.map((company) => (company.id === companyId ? { ...company, flagged: !company.flagged } : company)),
    )
  }

  const getStatusColor = (status: AdminCompany["status"]) => {
    switch (status) {
      case "active":
        return "default"
      case "suspended":
        return "destructive"
      case "pending_approval":
        return "secondary"
      default:
        return "outline"
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Company Management</h1>
          <p className="text-gray-600 mt-2">Monitor and manage all companies on the platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Companies</p>
                  <p className="text-2xl font-bold">{companies.length}</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Building2 className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold">{companies.filter((c) => c.status === "active").length}</p>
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
                  <p className="text-2xl font-bold">
                    {companies.filter((c) => c.status === "pending_approval").length}
                  </p>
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
                  <p className="text-2xl font-bold">{companies.filter((c) => c.flagged).length}</p>
                </div>
                <div className="p-2 bg-red-100 rounded-lg">
                  <Ban className="w-5 h-5 text-red-600" />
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
                    placeholder="Search companies..."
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
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="pending_approval">Pending Approval</SelectItem>
                </SelectContent>
              </Select>
              <Select value={industryFilter} onValueChange={setIndustryFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Companies List */}
        <div className="space-y-4">
          {filteredCompanies.map((company) => (
            <Card
              key={company.id}
              className={`hover:shadow-md transition-shadow ${company.flagged ? "border-red-200 bg-red-50" : ""}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Building2 className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{company.name}</h3>
                        <Badge variant={getStatusColor(company.status)}>{company.status.replace("_", " ")}</Badge>
                        {company.flagged && <Badge variant="destructive">Flagged</Badge>}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Created by: <strong>{company.created_by}</strong>
                      </p>
                      {company.description && (
                        <p className="text-sm text-gray-700 mb-3 line-clamp-2">{company.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        {company.location && (
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{company.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(company.created_at).toLocaleDateString()}</span>
                        </div>
                        {company.industry && <Badge variant="outline">{company.industry}</Badge>}
                        {company.size && <Badge variant="outline">{company.size} employees</Badge>}
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <span className="text-gray-600">
                          <strong>{company.jobs_count}</strong> active jobs
                        </span>
                        {company.website && (
                          <a
                            href={company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>Website</span>
                          </a>
                        )}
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
                      <DropdownMenuItem onClick={() => alert(`Viewing company: ${company.name}`)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => alert(`Editing company: ${company.name}`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Company
                      </DropdownMenuItem>
                      {company.status === "pending_approval" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(company.id, "active")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Company
                        </DropdownMenuItem>
                      )}
                      {company.status === "active" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(company.id, "suspended")}>
                          <Ban className="w-4 h-4 mr-2" />
                          Suspend Company
                        </DropdownMenuItem>
                      )}
                      {company.status === "suspended" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(company.id, "active")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Reactivate Company
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleFlagToggle(company.id)}>
                        <Ban className="w-4 h-4 mr-2" />
                        {company.flagged ? "Unflag Company" : "Flag Company"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Building2 className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
