"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  Bell,
  Users,
  TrendingUp,
  MapPin,
  MessageSquare,
  FileText,
  CreditCard,
  BookOpen,
  AlertCircle,
  Send,
  CheckCircle,
} from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { studentDatabase, notesDatabase, examResultsDatabase, feeDatabase } from "../data/mockDatabase"
import { EventCalendar } from "./EventCalendar"

type TabType = "overview" | "complaints" | "bonafide" | "fees" | "academics" | "events" | "notes" | "calendar"

export function StudentDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<TabType>("overview")
  const [complaintMessage, setComplaintMessage] = useState("")
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [complaints, setComplaints] = useState<
    Array<{ id: string; message: string; date: string; anonymous: boolean; status: string }>
  >([])
  const [bonafideSubmitted, setBonafideSubmitted] = useState(false)
  const [eventFilter, setEventFilter] = useState("all")

  const studentData = studentDatabase.find((s) => s.id === user?.collegeId)

  const todayClasses = [
    { time: "09:00 AM", subject: "Data Structures", room: "Lab 301", faculty: "Prof. Kumar", status: "upcoming" },
    { time: "11:30 AM", subject: "Machine Learning", room: "CR 204", faculty: "Dr. Sharma", status: "upcoming" },
    { time: "02:00 PM", subject: "Web Development", room: "Lab 105", faculty: "Prof. Patel", status: "completed" },
  ]

  const notices = [
    { title: "GDG Hackathon Registration Open", time: "2h ago", priority: "high", category: "Event" },
    { title: "Library Hours Extended", time: "5h ago", priority: "normal", category: "Facility" },
    { title: "Sports Day Schedule Released", time: "1d ago", priority: "low", category: "Sports" },
  ]

  const upcomingEvents = [
    { name: "GDG Tech Talk", date: "Jan 18", time: "10:00 AM", attendees: 120, venue: "Auditorium", enrolled: false },
    {
      name: "Placement Drive - TCS",
      date: "Jan 20",
      time: "09:00 AM",
      attendees: 85,
      venue: "Seminar Hall",
      enrolled: true,
    },
  ]

  const handleComplaintSubmit = () => {
    if (complaintMessage.trim()) {
      const newComplaint = {
        id: `complaint_${Date.now()}`,
        message: complaintMessage,
        date: new Date().toLocaleDateString(),
        anonymous: isAnonymous,
        status: "pending",
      }
      setComplaints([...complaints, newComplaint])
      setComplaintMessage("")
      setIsAnonymous(false)
    }
  }

  const handleBonafideSubmit = () => {
    setBonafideSubmitted(true)
    setTimeout(() => setBonafideSubmitted(false), 3000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  }

  // Render Overview Tab
  const renderOverview = () => (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-4xl font-bold text-[#1a2744] mb-2">Welcome, {studentData?.name}</h2>
        <p className="text-[#1a2744]/70 text-lg">Here's your campus overview for today</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Attendance Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-amber-50 p-6 shadow-2xl group border-2 border-amber-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 relative z-10">
            <TrendingUp className="w-7 h-7 text-[#1a2744]" />
          </div>
          <p className="text-[#1a2744]/70 text-sm font-medium mb-1 relative z-10">Attendance Rate</p>
          <p className="text-4xl font-bold text-[#1a2744] mb-3 relative z-10">87%</p>
          <div className="mt-4 h-2.5 bg-amber-100 rounded-full overflow-hidden relative z-10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "87%" }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-lg"
            />
          </div>
          <p className="text-[#1a2744]/50 text-xs mt-2 relative z-10">Target: 75% minimum</p>
        </motion.div>

        {/* Today's Classes */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-orange-50 p-6 shadow-2xl group border-2 border-orange-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 relative z-10">
            <Calendar className="w-7 h-7 text-[#1a2744]" />
          </div>
          <p className="text-[#1a2744]/70 text-sm font-medium mb-1 relative z-10">Today's Classes</p>
          <p className="text-4xl font-bold text-[#1a2744] mb-1 relative z-10">3</p>
          <div className="flex items-center gap-2 mt-2 relative z-10">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[#1a2744]/60 text-xs">1 completed</span>
          </div>
        </motion.div>

        {/* Unread Notices */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-blue-50 p-6 shadow-2xl group border-2 border-blue-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 relative z-10">
            <Bell className="w-7 h-7 text-[#1a2744]" />
          </div>
          <p className="text-[#1a2744]/70 text-sm font-medium mb-1 relative z-10">Notices</p>
          <p className="text-4xl font-bold text-[#1a2744] mb-1 relative z-10">5</p>
          <p className="text-[#1a2744]/60 text-xs relative z-10">2 unread</p>
        </motion.div>

        {/* Enrolled Events */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -8, scale: 1.02 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-purple-50 p-6 shadow-2xl group border-2 border-purple-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center mb-4 relative z-10">
            <Users className="w-7 h-7 text-[#1a2744]" />
          </div>
          <p className="text-[#1a2744]/70 text-sm font-medium mb-1 relative z-10">Enrolled Events</p>
          <p className="text-4xl font-bold text-[#1a2744] mb-1 relative z-10">2</p>
          <p className="text-[#1a2744]/60 text-xs relative z-10">1 upcoming</p>
        </motion.div>
      </motion.div>

      {/* Today's Schedule & Notices Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Today's Schedule */}
        <motion.div variants={itemVariants} className="rounded-2xl bg-white p-6 shadow-lg border-2 border-amber-100">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-600" />
            <h3 className="text-xl font-bold text-[#1a2744]">Today's Schedule</h3>
          </div>
          <div className="space-y-3">
            {todayClasses.map((cls, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 4 }}
                className="p-3 rounded-lg bg-amber-50 border-l-4 border-amber-500"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-[#1a2744]">{cls.subject}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${cls.status === "completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
                  >
                    {cls.status === "completed" ? "Completed" : "Upcoming"}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-[#1a2744]/70">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {cls.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {cls.room}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notices */}
        <motion.div variants={itemVariants} className="rounded-2xl bg-white p-6 shadow-lg border-2 border-blue-100">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-bold text-[#1a2744]">Latest Notices</h3>
          </div>
          <div className="space-y-3">
            {notices.map((notice, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 4 }}
                className={`p-3 rounded-lg border-l-4 ${
                  notice.priority === "high"
                    ? "bg-red-50 border-red-500"
                    : notice.priority === "normal"
                      ? "bg-blue-50 border-blue-500"
                      : "bg-green-50 border-green-500"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-[#1a2744] text-sm">{notice.title}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      notice.priority === "high"
                        ? "bg-red-100 text-red-700"
                        : notice.priority === "normal"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {notice.category}
                  </span>
                </div>
                <p className="text-xs text-[#1a2744]/60">{notice.time}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )

  // Render Complaints Tab
  const renderComplaints = () => (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Complaints & Feedback</h2>
        <p className="text-[#1a2744]/70">Submit your complaints or feedback to the administration</p>
      </motion.div>

      {/* Complaint Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gradient-to-br from-white to-red-50 p-6 shadow-lg border-2 border-red-100"
      >
        <h3 className="text-xl font-bold text-[#1a2744] mb-4">Submit a Complaint</h3>
        <textarea
          value={complaintMessage}
          onChange={(e) => setComplaintMessage(e.target.value)}
          placeholder="Describe your complaint or feedback..."
          className="w-full p-4 rounded-lg border-2 border-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
          rows={4}
        />

        <div className="flex items-center gap-4 mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="w-4 h-4 rounded accent-red-500"
            />
            <span className="text-[#1a2744] font-medium">Submit Anonymously</span>
          </label>
          {isAnonymous && (
            <span className="text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Your identity will not be disclosed
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleComplaintSubmit}
          disabled={!complaintMessage.trim()}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
        >
          <Send className="w-4 h-4" /> Submit Complaint
        </motion.button>
      </motion.div>

      {/* Submitted Complaints */}
      {complaints.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <h3 className="text-lg font-bold text-[#1a2744]">Your Complaints ({complaints.length})</h3>
          {complaints.map((complaint) => (
            <motion.div
              key={complaint.id}
              whileHover={{ x: 4 }}
              className="p-4 rounded-lg bg-white border-2 border-red-100"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-[#1a2744]">{complaint.anonymous ? "Anonymous" : "You"}</span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${complaint.status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}
                >
                  {complaint.status === "pending" ? "Pending" : "Resolved"}
                </span>
              </div>
              <p className="text-[#1a2744]/70 mb-2">{complaint.message}</p>
              <p className="text-xs text-[#1a2744]/50">{complaint.date}</p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )

  // Render Bonafide Tab
  const renderBonafide = () => (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Bonafide Certificate</h2>
        <p className="text-[#1a2744]/70">Apply for your bonafide certificate from the college</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-gradient-to-br from-white to-green-50 p-8 shadow-lg border-2 border-green-100"
      >
        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-lg bg-green-50 border-l-4 border-green-500">
            <p className="font-semibold text-[#1a2744]">{studentData?.name}</p>
            <p className="text-sm text-[#1a2744]/70">{studentData?.id}</p>
          </div>

          <div className="p-4 rounded-lg bg-amber-50 border-l-4 border-amber-500">
            <p className="text-sm text-[#1a2744]/70">
              Branch: <span className="font-semibold text-[#1a2744]">{studentData?.branch}</span>
            </p>
            <p className="text-sm text-[#1a2744]/70">
              Semester: <span className="font-semibold text-[#1a2744]">{studentData?.semester}</span>
            </p>
          </div>
        </div>

        {bonafideSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-lg bg-green-100 border-2 border-green-500 flex items-center gap-3 justify-center"
          >
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="font-bold text-green-600">Application Submitted Successfully!</span>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBonafideSubmit}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-bold flex items-center justify-center gap-2 transition-all"
          >
            <FileText className="w-4 h-4" /> Apply for Bonafide Certificate
          </motion.button>
        )}
      </motion.div>
    </div>
  )

  // Render Fees Tab
  const renderFees = () => {
    const studentFee = feeDatabase.find((f) => f.studentId === user?.collegeId)

    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Fee Management</h2>
          <p className="text-[#1a2744]/70">Check your fee payment status</p>
        </motion.div>

        {studentFee && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-gradient-to-br from-white to-purple-50 p-8 shadow-lg border-2 border-purple-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="p-4 rounded-lg bg-purple-50 border-l-4 border-purple-500">
                <p className="text-sm text-[#1a2744]/70 mb-1">Total Fee</p>
                <p className="text-3xl font-bold text-[#1a2744]">₹{studentFee.totalFee.toLocaleString()}</p>
              </div>

              <div className="p-4 rounded-lg bg-green-50 border-l-4 border-green-500">
                <p className="text-sm text-[#1a2744]/70 mb-1">Amount Paid</p>
                <p className="text-3xl font-bold text-green-600">₹{studentFee.paidAmount.toLocaleString()}</p>
              </div>

              <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500">
                <p className="text-sm text-[#1a2744]/70 mb-1">Remaining</p>
                <p className="text-3xl font-bold text-red-600">
                  ₹{(studentFee.totalFee - studentFee.paidAmount).toLocaleString()}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 border-l-4 border-blue-500">
                <p className="text-sm text-[#1a2744]/70 mb-1">Due Date</p>
                <p className="text-lg font-bold text-[#1a2744]">{studentFee.dueDate}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#1a2744] font-semibold">Payment Progress</span>
                <span className="text-sm text-[#1a2744]/70">
                  {((studentFee.paidAmount / studentFee.totalFee) * 100).toFixed(0)}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(studentFee.paidAmount / studentFee.totalFee) * 100}%` }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-600 rounded-full"
                />
              </div>
            </div>

            <div
              className={`p-4 rounded-lg flex items-center gap-2 ${studentFee.status === "paid" ? "bg-green-100 border-2 border-green-500" : "bg-yellow-100 border-2 border-yellow-500"}`}
            >
              {studentFee.status === "paid" ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              )}
              <span className={`font-bold ${studentFee.status === "paid" ? "text-green-600" : "text-yellow-600"}`}>
                {studentFee.status === "paid" ? "All fees paid" : "Payment pending"}
              </span>
            </div>
          </motion.div>
        )}
      </div>
    )
  }

  // Render Academics Tab
  const renderAcademics = () => {
    const studentResults = examResultsDatabase.filter((r) => r.studentId === user?.collegeId)

    return (
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Academic Information</h2>
          <p className="text-[#1a2744]/70">View your exam results and academic notes</p>
        </motion.div>

        {/* Exam Results */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <h3 className="text-xl font-bold text-[#1a2744] flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Exam Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studentResults.map((result) => (
              <motion.div
                key={result.id}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white to-blue-50 border-2 border-blue-100 shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-bold text-[#1a2744] text-lg">{result.course}</span>
                  <span
                    className={`px-3 py-1 rounded-full font-bold text-sm ${
                      result.grade === "A+"
                        ? "bg-green-100 text-green-700"
                        : result.grade === "A"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {result.grade}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-[#1a2744]/70 text-sm">
                    Marks:{" "}
                    <span className="font-bold text-[#1a2744]">
                      {result.marks}/{result.outOf}
                    </span>
                  </p>
                  <p className="text-[#1a2744]/70 text-sm">
                    Percentage:{" "}
                    <span className="font-bold text-[#1a2744]">
                      {((result.marks / result.outOf) * 100).toFixed(1)}%
                    </span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  }

  // Render Events Tab
  const renderEvents = () => (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Events & Enrollments</h2>
        <p className="text-[#1a2744]/70">View and enroll in upcoming campus events</p>
      </motion.div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {["all", "enrolled", "available"].map((filter) => (
          <motion.button
            key={filter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setEventFilter(filter)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              eventFilter === filter
                ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg"
                : "bg-white text-[#1a2744] border-2 border-amber-200"
            }`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* Events Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {upcomingEvents.map((event) => {
          const showEvent =
            eventFilter === "all" ||
            (eventFilter === "enrolled" && event.enrolled) ||
            (eventFilter === "available" && !event.enrolled)
          return showEvent ? (
            <motion.div
              key={event.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white to-purple-50 border-2 border-purple-100 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-[#1a2744] text-lg">{event.name}</h4>
                {event.enrolled && <CheckCircle className="w-5 h-5 text-green-500" />}
              </div>
              <div className="space-y-2 text-sm text-[#1a2744]/70 mb-4">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> {event.date} at {event.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> {event.venue}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> {event.attendees} attendees
                </p>
              </div>
              {!event.enrolled && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold transition-all"
                >
                  Enroll Now
                </motion.button>
              )}
            </motion.div>
          ) : null
        })}
      </motion.div>
    </div>
  )

  // Render Notes Tab
  const renderNotes = () => (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Academic Notes</h2>
        <p className="text-[#1a2744]/70">Access study materials uploaded by faculty</p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {notesDatabase.map((note) => (
          <motion.div
            key={note.id}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-white to-green-50 border-2 border-green-100 shadow-lg"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-[#1a2744]">{note.title}</h4>
                <p className="text-sm text-[#1a2744]/70">By {note.staffName}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-[#1a2744]/70 mb-4">
              <span>{note.views} views</span>
              <span>{note.downloads} downloads</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold transition-all"
            >
              Download PDF
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Tabs Navigation */}
      <div className="flex gap-2 flex-wrap">
        {[
          { id: "overview" as TabType, label: "Overview", icon: null },
          { id: "academics" as TabType, label: "Academics", icon: BookOpen },
          { id: "notes" as TabType, label: "Notes", icon: FileText },
          { id: "calendar" as TabType, label: "Calendar", icon: Calendar },
          { id: "complaints" as TabType, label: "Complaints", icon: MessageSquare },
          { id: "bonafide" as TabType, label: "Bonafide", icon: FileText },
          { id: "fees" as TabType, label: "Fees", icon: CreditCard },
          { id: "events" as TabType, label: "Events", icon: Calendar },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg"
                  : "bg-white text-[#1a2744] border-2 border-amber-200 hover:border-amber-400"
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {tab.label}
            </motion.button>
          )
        })}
      </div>

      {/* Tab Content */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {activeTab === "overview" && renderOverview()}
        {activeTab === "complaints" && renderComplaints()}
        {activeTab === "bonafide" && renderBonafide()}
        {activeTab === "fees" && renderFees()}
        {activeTab === "academics" && renderAcademics()}
        {activeTab === "events" && renderEvents()}
        {activeTab === "notes" && renderNotes()}
        {activeTab === "calendar" && <EventCalendar />}
      </motion.div>
    </div>
  )
}
