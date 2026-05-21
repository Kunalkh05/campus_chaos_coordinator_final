"use client"

import { motion } from "motion/react"
import {
  AlertCircle,
  CheckCircle,
  FileText,
  Users,
  Activity,
  Clock,
  TrendingUp,
  BarChart3,
  BookOpen,
} from "lucide-react"
import { useState } from "react"

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "requests" | "notes" | "analysis">("overview")

  // Pending Requests Data
  const pendingRequests = [
    {
      id: 1,
      room: "Main Auditorium",
      requestedBy: "Prof. Kumar",
      department: "Computer Science",
      purpose: "Annual Tech Fest Inauguration",
      date: "Jan 18",
      time: "10:00 AM",
      duration: "3 hours",
      status: "pending" as const,
      priority: "high" as const,
      attendees: 500,
    },
    {
      id: 2,
      room: "Lab 501",
      requestedBy: "Dr. Patel",
      department: "Information Technology",
      purpose: "IoT Workshop for Students",
      date: "Jan 19",
      time: "02:00 PM",
      duration: "2 hours",
      status: "pending" as const,
      priority: "normal" as const,
      attendees: 40,
    },
    {
      id: 3,
      room: "Conference Room A",
      requestedBy: "Prof. Singh",
      department: "Electronics",
      purpose: "Department Faculty Meeting",
      date: "Jan 17",
      time: "11:00 AM",
      duration: "1 hour",
      status: "pending" as const,
      priority: "low" as const,
      attendees: 15,
    },
  ]

  // Uploaded Notes Data
  const uploadedNotes = [
    {
      id: 1,
      title: "Advanced Data Structures",
      subject: "Data Structures & Algorithms",
      uploadedBy: "Prof. Kumar",
      uploadedDate: "Jan 15",
      downloads: 156,
      size: "2.4 MB",
      status: "active",
    },
    {
      id: 2,
      title: "Quantum Computing Basics",
      subject: "Physics",
      uploadedBy: "Dr. Rajesh",
      uploadedDate: "Jan 16",
      downloads: 89,
      size: "3.1 MB",
      status: "active",
    },
    {
      id: 3,
      title: "Organic Chemistry Lab Manual",
      subject: "Chemistry",
      uploadedBy: "Prof. Sharma",
      uploadedDate: "Jan 14",
      downloads: 234,
      size: "5.2 MB",
      status: "active",
    },
  ]

  // System Analysis Data
  const systemStats = [
    { label: "Total Users", value: "2,847", change: "+12%", icon: Users, color: "from-blue-500 to-cyan-500" },
    { label: "Active Sessions", value: "342", change: "+8%", icon: Activity, color: "from-green-500 to-emerald-500" },
    { label: "Pending Requests", value: "23", change: "-5%", icon: Clock, color: "from-orange-500 to-amber-500" },
    { label: "Notes Uploaded", value: "156", change: "+18%", icon: BookOpen, color: "from-purple-500 to-pink-500" },
  ]

  const departmentAnalysis = [
    { dept: "Computer Science", requests: 45, notes: 34, complaints: 12, usage: "85%" },
    { dept: "Electronics", requests: 32, notes: 28, complaints: 8, usage: "72%" },
    { dept: "Mechanical", requests: 28, notes: 22, complaints: 15, usage: "68%" },
    { dept: "Civil", requests: 18, notes: 16, complaints: 6, usage: "55%" },
  ]

  return (
    <div>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-4xl font-bold text-[#1a2744] mb-2">Admin Control Center</h2>
        <p className="text-[#1a2744]/70 text-lg">Complete system oversight, management & analytics</p>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-2 mb-8 bg-white/50 backdrop-blur-sm p-2 rounded-2xl w-fit"
      >
        {[
          { id: "overview", label: "Overview", icon: BarChart3 },
          { id: "requests", label: "Pending Requests", icon: Clock },
          { id: "notes", label: "Uploaded Notes", icon: BookOpen },
          { id: "analysis", label: "Analytics", icon: TrendingUp },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl font-medium flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg"
                  : "text-[#1a2744] hover:bg-white/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          )
        })}
      </motion.div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemStats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.color} p-6 shadow-2xl group`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
                  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center mb-4 relative z-10">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <p className="text-white/80 text-sm font-medium mb-1 relative z-10">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mb-2 relative z-10">{stat.value}</p>
                  <p className="text-white/60 text-xs relative z-10">{stat.change} from last month</p>
                </motion.div>
              )
            })}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-[#1a2744] mb-6">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Clock, label: "Review Requests", count: "3 pending" },
                { icon: FileText, label: "View Notes", count: "2 awaiting" },
                { icon: AlertCircle, label: "View Issues", count: "5 active" },
                { icon: Users, label: "Manage Users", count: "2,847 users" },
              ].map((action, idx) => {
                const Icon = action.icon
                return (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 hover:shadow-lg transition-all text-left"
                  >
                    <Icon className="w-6 h-6 text-amber-600 mb-2" />
                    <p className="font-semibold text-[#1a2744]">{action.label}</p>
                    <p className="text-sm text-[#1a2744]/60">{action.count}</p>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Pending Requests Tab */}
      {activeTab === "requests" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#1a2744] mb-6">View & Manage Pending Requests</h3>
            <div className="space-y-4">
              {pendingRequests.map((request, idx) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-bold text-[#1a2744]">{request.room}</h4>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            request.priority === "high"
                              ? "bg-red-200 text-red-700"
                              : request.priority === "normal"
                                ? "bg-yellow-200 text-yellow-700"
                                : "bg-green-200 text-green-700"
                          }`}
                        >
                          {request.priority.toUpperCase()} PRIORITY
                        </span>
                      </div>
                      <p className="text-sm text-[#1a2744]/70">
                        By {request.requestedBy} ({request.department})
                      </p>
                    </div>
                    <span className="px-4 py-2 rounded-full bg-orange-500 text-white font-semibold text-sm">
                      PENDING
                    </span>
                  </div>

                  <p className="text-[#1a2744] font-medium mb-3">{request.purpose}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm text-[#1a2744]/70">
                    <div>
                      <p className="font-semibold text-[#1a2744]">Date & Time</p>
                      <p>
                        {request.date} at {request.time}
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">Duration</p>
                      <p>{request.duration}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">Expected Attendees</p>
                      <p>{request.attendees}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">Status</p>
                      <p>Awaiting Approval</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4 inline mr-2" />
                      Approve
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors"
                    >
                      <AlertCircle className="w-4 h-4 inline mr-2" />
                      Reject
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Uploaded Notes Tab */}
      {activeTab === "notes" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#1a2744] mb-6">View Uploaded Notes</h3>
            <div className="space-y-4">
              {uploadedNotes.map((note, idx) => (
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-6 h-6 text-purple-600" />
                        <div>
                          <h4 className="text-lg font-bold text-[#1a2744]">{note.title}</h4>
                          <p className="text-sm text-[#1a2744]/70">{note.subject}</p>
                        </div>
                      </div>
                    </div>
                    <span className="px-4 py-2 rounded-full bg-green-500 text-white font-semibold text-sm">ACTIVE</span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-[#1a2744]/70">
                    <div>
                      <p className="font-semibold text-[#1a2744]">Uploaded By</p>
                      <p>{note.uploadedBy}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">Upload Date</p>
                      <p>{note.uploadedDate}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">Downloads</p>
                      <p>{note.downloads}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a2744]">File Size</p>
                      <p>{note.size}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Analytics Tab */}
      {activeTab === "analysis" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-[#1a2744] mb-6">Comprehensive System Analysis</h3>

            {/* Department Analysis Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-amber-200">
                    <th className="px-4 py-3 text-left font-bold text-[#1a2744]">Department</th>
                    <th className="px-4 py-3 text-center font-bold text-[#1a2744]">Requests</th>
                    <th className="px-4 py-3 text-center font-bold text-[#1a2744]">Notes Uploaded</th>
                    <th className="px-4 py-3 text-center font-bold text-[#1a2744]">Complaints</th>
                    <th className="px-4 py-3 text-center font-bold text-[#1a2744]">Platform Usage</th>
                  </tr>
                </thead>
                <tbody>
                  {departmentAnalysis.map((dept, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="border-b border-amber-100 hover:bg-amber-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-semibold text-[#1a2744]">{dept.dept}</td>
                      <td className="px-4 py-3 text-center text-[#1a2744]">
                        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                          {dept.requests}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-[#1a2744]">
                        <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                          {dept.notes}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-[#1a2744]">
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 font-semibold">
                          {dept.complaints}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-24 h-2 rounded-full bg-amber-200 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                              style={{ width: dept.usage }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-[#1a2744]">{dept.usage}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
