"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, DollarSign, Building2 } from "lucide-react"
import { getCurrentUser, type User } from "@/lib/auth"
import type { Job } from "@/lib/auth"

interface JobCardProps {
  job: Job & { company: { name: string; location?: string } }
  onApply?: (jobId: string) => void
  showApplyButton?: boolean
}

export default function JobCard({ job, onApply, showApplyButton = true }: JobCardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [hasApplied, setHasApplied] = useState(false)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  const formatSalary = (min?: number, max?: number, currency = "USD") => {
    if (!min && !max) return "Salary not specified"
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    })
    if (min && max) {
      return `${formatter.format(min)} - ${formatter.format(max)}`
    }
    return formatter.format(min || max || 0)
  }

  const handleApply = () => {
    if (onApply) {
      onApply(job.id)
      setHasApplied(true)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{job.title}</CardTitle>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <Building2 className="w-4 h-4 mr-1" />
              <span>{job.company.name}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{job.location || "Location not specified"}</span>
              {job.remote && (
                <Badge variant="secondary" className="ml-2">
                  Remote
                </Badge>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center text-sm text-gray-600 mb-1">
              <DollarSign className="w-4 h-4 mr-1" />
              <span>{formatSalary(job.salary_min, job.salary_max, job.currency)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              <span>{new Date(job.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge variant="outline">{job.job_type}</Badge>
          <Badge variant="outline">{job.experience_level}</Badge>
          {job.skills?.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
          {job.skills && job.skills.length > 3 && <Badge variant="secondary">+{job.skills.length - 3} more</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 text-sm mb-4 line-clamp-3">{job.description}</p>
        {showApplyButton && user?.role === "job_seeker" && (
          <Button onClick={handleApply} disabled={hasApplied} className="w-full">
            {hasApplied ? "Applied" : "Apply Now"}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
