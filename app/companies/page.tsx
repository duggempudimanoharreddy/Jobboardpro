"use client"

import { useState } from "react"
import Navbar from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, ExternalLink, Building2 } from "lucide-react"

const mockCompanies = [
  {
    id: "650e8400-e29b-41d4-a716-446655440001",
    name: "TechCorp Solutions",
    description:
      "Leading technology solutions provider specializing in cloud computing and AI. We help businesses transform their operations with cutting-edge technology.",
    website: "https://techcorp.com",
    logo: "/placeholder.svg?height=80&width=80",
    industry: "Technology",
    size: "100-500",
    location: "San Francisco, CA",
    openJobs: 5,
    founded: "2015",
  },
  {
    id: "650e8400-e29b-41d4-a716-446655440002",
    name: "StartupXYZ",
    description:
      "Innovative fintech startup disrupting the payment industry with blockchain technology and modern user experiences.",
    website: "https://startupxyz.com",
    logo: "/placeholder.svg?height=80&width=80",
    industry: "Fintech",
    size: "10-50",
    location: "Seattle, WA",
    openJobs: 3,
    founded: "2020",
  },
  {
    id: "650e8400-e29b-41d4-a716-446655440003",
    name: "Global Consulting Inc",
    description:
      "Management consulting firm serving Fortune 500 companies with strategic planning, digital transformation, and operational excellence.",
    website: "https://globalconsulting.com",
    logo: "/placeholder.svg?height=80&width=80",
    industry: "Consulting",
    size: "500+",
    location: "New York, NY",
    openJobs: 8,
    founded: "2010",
  },
  {
    id: "650e8400-e29b-41d4-a716-446655440004",
    name: "HealthTech Innovations",
    description:
      "Healthcare technology company focused on improving patient outcomes through AI-powered diagnostic tools and telemedicine platforms.",
    website: "https://healthtech.com",
    logo: "/placeholder.svg?height=80&width=80",
    industry: "Healthcare",
    size: "50-100",
    location: "Boston, MA",
    openJobs: 4,
    founded: "2018",
  },
]

export default function CompaniesPage() {
  const [companies, setCompanies] = useState(mockCompanies)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCompanies = companies.filter(
    (company) =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.location.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Companies</h1>
          <p className="text-gray-600 mt-2">Discover companies that match your career goals</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {filteredCompanies.length} compan{filteredCompanies.length !== 1 ? "ies" : "y"} found
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCompanies.map((company) => (
            <Card key={company.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start space-x-4">
                  <img
                    src={company.logo || "/placeholder.svg"}
                    alt={`${company.name} logo`}
                    className="w-16 h-16 rounded-lg object-cover border"
                  />
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{company.name}</CardTitle>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">{company.industry}</Badge>
                      <Badge variant="outline">{company.size} employees</Badge>
                      <Badge variant="outline">Founded {company.founded}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{company.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Building2 className="w-4 h-4 mr-1" />
                      <span>
                        {company.openJobs} open position{company.openJobs !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4 line-clamp-3">{company.description}</CardDescription>
                <div className="flex space-x-2">
                  <Button variant="default" className="flex-1">
                    View Jobs ({company.openJobs})
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={company.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
