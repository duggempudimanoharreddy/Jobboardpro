// Mock authentication system - no external dependencies

export interface User {
  id: string
  email: string
  role: "job_seeker" | "employer" | "admin"
  first_name?: string
  last_name?: string
  phone?: string
  location?: string
  profile_picture?: string
  created_at: string
  updated_at: string
}

export interface Job {
  id: string
  title: string
  description: string
  requirements?: string
  salary_min?: number
  salary_max?: number
  currency: string
  job_type: "full-time" | "part-time" | "contract" | "freelance" | "internship"
  experience_level: "entry" | "mid" | "senior" | "executive"
  location?: string
  remote: boolean
  skills?: string[]
  company_id: string
  posted_by: string
  status: "active" | "paused" | "closed"
  created_at: string
  updated_at: string
  company?: Company
}

export interface Company {
  id: string
  name: string
  description?: string
  website?: string
  logo?: string
  industry?: string
  size?: string
  location?: string
  created_by: string
  created_at: string
  updated_at: string
}

export interface Application {
  id: string
  job_id: string
  user_id: string
  cover_letter?: string
  resume_url?: string
  status: "pending" | "reviewed" | "interviewed" | "accepted" | "rejected"
  applied_at: string
  updated_at: string
  job?: Job
  user?: User
}

// Mock user database
export const mockUsers: User[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    email: "admin@jobboard.com",
    role: "admin",
    first_name: "Admin",
    last_name: "User",
    phone: "+1234567890",
    location: "New York, NY",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    email: "employer@techcorp.com",
    role: "employer",
    first_name: "John",
    last_name: "Manager",
    phone: "+1234567891",
    location: "San Francisco, CA",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    email: "jane.seeker@email.com",
    role: "job_seeker",
    first_name: "Jane",
    last_name: "Developer",
    phone: "+1234567892",
    location: "Austin, TX",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

// Mock authentication functions
export const authenticateUser = (email: string, password: string): User | null => {
  // Demo credentials
  const validCredentials = [
    { email: "admin@jobboard.com", password: "admin123" },
    { email: "employer@techcorp.com", password: "employer123" },
    { email: "jane.seeker@email.com", password: "seeker123" },
  ]

  const isValid = validCredentials.some((cred) => cred.email === email && cred.password === password)

  if (isValid) {
    return mockUsers.find((user) => user.email === email) || null
  }

  return null
}

export const getCurrentUser = (): User | null => {
  if (typeof window === "undefined") return null

  const userData = localStorage.getItem("user")
  return userData ? JSON.parse(userData) : null
}

export const setCurrentUser = (user: User): void => {
  if (typeof window === "undefined") return

  localStorage.setItem("user", JSON.stringify(user))
}

export const clearCurrentUser = (): void => {
  if (typeof window === "undefined") return

  localStorage.removeItem("user")
}
