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
import { Search, MoreHorizontal, Eye, Edit, Ban, CheckCircle, Mail, Calendar, Users } from "lucide-react"
import { getCurrentUser, mockUsers, type User } from "@/lib/auth"

interface UserWithStats extends User {
  status: "active" | "suspended" | "pending"
  last_login?: string
  jobs_posted?: number
  applications_sent?: number
}

export default function AdminUsersPage() {
  const [user, setUser] = useState<User | null>(null)
  const [users, setUsers] = useState<UserWithStats[]>([])
  const [filteredUsers, setFilteredUsers] = useState<UserWithStats[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const router = useRouter()

  // Mock users data with additional stats
  const mockUsersWithStats: UserWithStats[] = [
    ...mockUsers.map((u) => ({
      ...u,
      status: "active" as const,
      last_login: "2024-01-16T10:30:00Z",
      jobs_posted: u.role === "employer" ? 3 : 0,
      applications_sent: u.role === "job_seeker" ? 5 : 0,
    })),
    {
      id: "550e8400-e29b-41d4-a716-446655440004",
      email: "mike.cto@startup.com",
      role: "employer",
      first_name: "Mike",
      last_name: "CTO",
      phone: "+1234567893",
      location: "Seattle, WA",
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
      status: "active",
      last_login: "2024-01-15T14:20:00Z",
      jobs_posted: 2,
      applications_sent: 0,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440005",
      email: "sarah.dev@email.com",
      role: "job_seeker",
      first_name: "Sarah",
      last_name: "Johnson",
      phone: "+1234567894",
      location: "Denver, CO",
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
      status: "active",
      last_login: "2024-01-14T09:15:00Z",
      jobs_posted: 0,
      applications_sent: 3,
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440006",
      email: "pending.user@email.com",
      role: "job_seeker",
      first_name: "Pending",
      last_name: "User",
      phone: "+1234567895",
      location: "Chicago, IL",
      created_at: "2024-01-16T00:00:00Z",
      updated_at: "2024-01-16T00:00:00Z",
      status: "pending",
      jobs_posted: 0,
      applications_sent: 0,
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
      setUsers(mockUsersWithStats)
      setFilteredUsers(mockUsersWithStats)
    } else {
      router.push("/login")
    }
  }, [router])

  useEffect(() => {
    let filtered = users

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((user) => user.status === statusFilter)
    }

    setFilteredUsers(filtered)
  }, [searchTerm, roleFilter, statusFilter, users])

  const handleStatusChange = (userId: string, newStatus: "active" | "suspended" | "pending") => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, status: newStatus } : user)))
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive"
      case "employer":
        return "default"
      case "job_seeker":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "suspended":
        return "destructive"
      case "pending":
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
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-2">Manage all users on the platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold">{users.length}</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Job Seekers</p>
                  <p className="text-2xl font-bold">{users.filter((u) => u.role === "job_seeker").length}</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Employers</p>
                  <p className="text-2xl font-bold">{users.filter((u) => u.role === "employer").length}</p>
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
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold">{users.filter((u) => u.status === "pending").length}</p>
                </div>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Users className="w-5 h-5 text-orange-600" />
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
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="employer">Employer</SelectItem>
                  <SelectItem value="job_seeker">Job Seeker</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <div className="space-y-4">
          {filteredUsers.map((userItem) => (
            <Card key={userItem.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>
                        {userItem.first_name?.[0]}
                        {userItem.last_name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">
                          {userItem.first_name} {userItem.last_name}
                        </h3>
                        <Badge variant={getRoleColor(userItem.role)}>{userItem.role.replace("_", " ")}</Badge>
                        <Badge variant={getStatusColor(userItem.status)}>{userItem.status}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          <span>{userItem.email}</span>
                        </div>
                        {userItem.location && <span>{userItem.location}</span>}
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Joined {new Date(userItem.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        {userItem.last_login && (
                          <span className="text-gray-600">
                            Last login: {new Date(userItem.last_login).toLocaleDateString()}
                          </span>
                        )}
                        {userItem.role === "employer" && (
                          <span className="text-gray-600">
                            <strong>{userItem.jobs_posted}</strong> jobs posted
                          </span>
                        )}
                        {userItem.role === "job_seeker" && (
                          <span className="text-gray-600">
                            <strong>{userItem.applications_sent}</strong> applications sent
                          </span>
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
                      <DropdownMenuItem onClick={() => alert(`Viewing ${userItem.first_name}'s profile`)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => alert(`Editing ${userItem.first_name}'s account`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit User
                      </DropdownMenuItem>
                      {userItem.status === "pending" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(userItem.id, "active")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve User
                        </DropdownMenuItem>
                      )}
                      {userItem.status === "active" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(userItem.id, "suspended")}>
                          <Ban className="w-4 h-4 mr-2" />
                          Suspend User
                        </DropdownMenuItem>
                      )}
                      {userItem.status === "suspended" && (
                        <DropdownMenuItem onClick={() => handleStatusChange(userItem.id, "active")}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Reactivate User
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => alert(`Sending email to ${userItem.email}`)}>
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

        {filteredUsers.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <Users className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
