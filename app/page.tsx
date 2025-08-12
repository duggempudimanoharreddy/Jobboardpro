"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Users, Briefcase, TrendingUp } from "lucide-react"
import Navbar from "@/components/layout/navbar"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
              Find Your <span className="text-blue-600">Dream Job</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Connect with top employers and discover opportunities that match your skills and aspirations.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div className="rounded-md shadow">
                <Link href="/jobs">
                  <Button className="w-full flex items-center justify-center px-8 py-3 text-base font-medium">
                    <Search className="w-5 h-5 mr-2" />
                    Browse Jobs
                  </Button>
                </Link>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <Link href="/register">
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center px-8 py-3 text-base font-medium bg-transparent"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose JobBoard Pro?</h2>
            <p className="mt-4 text-lg text-gray-600">Everything you need to find or fill your next position</p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Smart Job Search</CardTitle>
                <CardDescription>
                  Advanced filters and AI-powered matching to find jobs that fit your skills and preferences.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Top Companies</CardTitle>
                <CardDescription>
                  Connect with leading companies across industries looking for talented professionals.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg">
                  <Briefcase className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Easy Applications</CardTitle>
                <CardDescription>
                  Apply to jobs with one click and track your application status in real-time.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-blue-200" />
              </div>
              <div className="mt-4">
                <div className="text-4xl font-bold text-white">10K+</div>
                <div className="text-blue-200">Active Jobs</div>
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Users className="w-8 h-8 text-blue-200" />
              </div>
              <div className="mt-4">
                <div className="text-4xl font-bold text-white">500+</div>
                <div className="text-blue-200">Companies</div>
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center">
                <Briefcase className="w-8 h-8 text-blue-200" />
              </div>
              <div className="mt-4">
                <div className="text-4xl font-bold text-white">50K+</div>
                <div className="text-blue-200">Success Stories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold">JobBoard Pro</h3>
            <p className="mt-4 text-gray-400">Connecting talent with opportunity since 2024</p>
            <div className="mt-8 flex justify-center space-x-6">
              <Link href="/jobs" className="text-gray-400 hover:text-white">
                Jobs
              </Link>
              <Link href="/companies" className="text-gray-400 hover:text-white">
                Companies
              </Link>
              <Link href="/login" className="text-gray-400 hover:text-white">
                Sign In
              </Link>
              <Link href="/register" className="text-gray-400 hover:text-white">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
