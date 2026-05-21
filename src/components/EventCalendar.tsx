"use client"

import { useState, useMemo } from "react"
import { motion } from "motion/react"
import { ChevronLeft, ChevronRight, Calendar, MapPin, Clock, Users, Filter, X, BookMarked } from "lucide-react"

interface CalendarEvent {
  id: string
  title: string
  type: "exam" | "event" | "deadline"
  date: string
  time: string
  location: string
  course?: string
  description?: string
  attendees?: number
}

const allEvents: CalendarEvent[] = [
  {
    id: "EXM001",
    title: "Data Structures Exam",
    type: "exam",
    date: "2024-02-15",
    time: "10:00 AM",
    location: "Lab Block A",
    course: "DS",
    description: "Comprehensive exam covering arrays, linked lists, and trees",
  },
  {
    id: "EXM002",
    title: "Web Development Exam",
    type: "exam",
    date: "2024-02-20",
    time: "2:00 PM",
    location: "Lecture Hall 101",
    course: "WD",
    description: "HTML, CSS, JavaScript, and React fundamentals",
  },
  {
    id: "EVT001",
    title: "Tech Fest 2024",
    type: "event",
    date: "2024-03-01",
    time: "9:00 AM",
    location: "Campus Ground",
    description: "Annual tech fest with competitions and workshops",
    attendees: 500,
  },
  {
    id: "EVT002",
    title: "Code Sprint Competition",
    type: "event",
    date: "2024-03-10",
    time: "11:00 AM",
    location: "Lab Block B",
    description: "24-hour coding competition",
    attendees: 150,
  },
  {
    id: "DEAD001",
    title: "Project Submission Deadline",
    type: "deadline",
    date: "2024-02-28",
    time: "5:00 PM",
    location: "Online",
    description: "Final project submission for Web Development",
  },
  {
    id: "EXM003",
    title: "DBMS Exam",
    type: "exam",
    date: "2024-03-18",
    time: "10:00 AM",
    location: "Lecture Hall 102",
    course: "DBMS",
    description: "Database design, SQL, and normalization",
  },
  {
    id: "EVT003",
    title: "Guest Lecture - AI in Industry",
    type: "event",
    date: "2024-02-22",
    time: "3:00 PM",
    location: "Auditorium",
    description: "Industry expert discussing AI applications",
    attendees: 200,
  },
  {
    id: "DEAD002",
    title: "Assignment 2 Due",
    type: "deadline",
    date: "2024-02-25",
    time: "11:59 PM",
    location: "Online",
    description: "Data Structures assignment submission",
  },
]

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 1))
  const [selectedFilters, setSelectedFilters] = useState<("exam" | "event" | "deadline")[]>([
    "exam",
    "event",
    "deadline",
  ])
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [sortBy, setSortBy] = useState<"date" | "type">("date")

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay()

  const filteredEvents = useMemo(() => {
    return allEvents.filter((event) => selectedFilters.includes(event.type))
  }, [selectedFilters])

  const sortedEvents = useMemo(() => {
    const sorted = [...filteredEvents]
    if (sortBy === "date") {
      sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    } else {
      sorted.sort((a, b) => a.type.localeCompare(b.type))
    }
    return sorted
  }, [filteredEvents, sortBy])

  const eventsInMonth = useMemo(() => {
    return filteredEvents.filter(
      (event) =>
        new Date(event.date).getMonth() === currentDate.getMonth() &&
        new Date(event.date).getFullYear() === currentDate.getFullYear(),
    )
  }, [filteredEvents, currentDate])

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))

  const toggleFilter = (type: "exam" | "event" | "deadline") => {
    setSelectedFilters((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "exam":
        return "bg-red-100 border-red-500 text-red-700"
      case "event":
        return "bg-blue-100 border-blue-500 text-blue-700"
      case "deadline":
        return "bg-yellow-100 border-yellow-500 text-yellow-700"
      default:
        return "bg-gray-100 border-gray-500 text-gray-700"
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "exam":
        return <BookMarked className="w-4 h-4" />
      case "event":
        return <Users className="w-4 h-4" />
      case "deadline":
        return <Clock className="w-4 h-4" />
      default:
        return null
    }
  }

  const calendarDays = Array.from({ length: getDaysInMonth(currentDate) }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: getFirstDayOfMonth(currentDate) }, (_, i) => i)

  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" })

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h2 className="text-3xl font-bold text-[#1a2744] mb-2">Event Calendar</h2>
        <p className="text-[#1a2744]/70">View all exams, events, and deadlines</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2 space-y-6">
          {/* Filter Controls */}
          <div className="rounded-2xl bg-white p-6 shadow-lg border-2 border-amber-100">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-amber-600" />
              <h3 className="text-lg font-bold text-[#1a2744]">Filter Events</h3>
            </div>

            <div className="flex gap-3 flex-wrap">
              {(["exam", "event", "deadline"] as const).map((type) => (
                <motion.button
                  key={type}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleFilter(type)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                    selectedFilters.includes(type)
                      ? `${getEventColor(type).split(" ")[0]} ${getEventColor(type).split(" ")[2]}`
                      : "bg-gray-100 text-gray-600 opacity-50"
                  }`}
                >
                  {getEventIcon(type)}
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </motion.button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm text-[#1a2744]/70 font-semibold">Sort by:</span>
              {(["date", "type"] as const).map((sort) => (
                <motion.button
                  key={sort}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSortBy(sort)}
                  className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${
                    sortBy === sort
                      ? "bg-amber-500 text-white shadow-lg"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {sort.charAt(0).toUpperCase() + sort.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Calendar Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white p-6 shadow-lg border-2 border-blue-100"
          >
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevMonth}
                className="p-2 rounded-lg hover:bg-gray-100 transition-all"
              >
                <ChevronLeft className="w-5 h-5 text-[#1a2744]" />
              </motion.button>

              <h2 className="text-2xl font-bold text-[#1a2744]">{monthName}</h2>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNextMonth}
                className="p-2 rounded-lg hover:bg-gray-100 transition-all"
              >
                <ChevronRight className="w-5 h-5 text-[#1a2744]" />
              </motion.button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-bold text-[#1a2744]/70 text-sm py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {emptyDays.map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {calendarDays.map((day) => {
                const dateStr = `2024-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                const dayEvents = eventsInMonth.filter((e) => e.date === dateStr)
                const hasEvents = dayEvents.length > 0

                return (
                  <motion.div
                    key={day}
                    whileHover={{ scale: 1.05 }}
                    className={`aspect-square rounded-lg p-2 flex flex-col justify-between cursor-pointer transition-all ${
                      hasEvents ? "bg-amber-100 border-2 border-amber-500" : "bg-gray-50 border-2 border-gray-200"
                    }`}
                    onClick={() => {
                      if (dayEvents.length > 0) setSelectedEvent(dayEvents[0])
                    }}
                  >
                    <span className={`text-sm font-bold ${hasEvents ? "text-amber-700" : "text-[#1a2744]/50"}`}>
                      {day}
                    </span>
                    {dayEvents.length > 0 && (
                      <div className="flex gap-1">
                        {dayEvents.slice(0, 2).map((evt) => (
                          <div key={evt.id} className="w-2 h-2 rounded-full bg-amber-600" />
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="text-xs text-amber-600">+{dayEvents.length - 2}</span>
                        )}
                      </div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Events List Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl bg-white p-6 shadow-lg border-2 border-purple-100 h-fit sticky top-32"
        >
          <h3 className="text-xl font-bold text-[#1a2744] mb-4">Upcoming Events</h3>

          {sortedEvents.length === 0 ? (
            <p className="text-[#1a2744]/60 text-sm">No events match the selected filters</p>
          ) : (
            <motion.div className="space-y-3 max-h-[600px] overflow-y-auto">
              {sortedEvents.slice(0, 10).map((event) => (
                <motion.div
                  key={event.id}
                  whileHover={{ x: 4, scale: 1.02 }}
                  onClick={() => setSelectedEvent(event)}
                  className={`p-3 rounded-lg border-l-4 cursor-pointer transition-all ${getEventColor(event.type)}`}
                >
                  <div className="flex items-start gap-2">
                    {getEventIcon(event.type)}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm line-clamp-2">{event.title}</p>
                      <p className="text-xs opacity-70 mt-1">{event.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-[#1a2744]" />
            </motion.button>

            {/* Event Details */}
            <div className={`p-4 rounded-lg mb-4 flex items-center gap-3 ${getEventColor(selectedEvent.type)}`}>
              {getEventIcon(selectedEvent.type)}
              <span className="font-bold text-sm">{selectedEvent.type.toUpperCase()}</span>
            </div>

            <h3 className="text-2xl font-bold text-[#1a2744] mb-4">{selectedEvent.title}</h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-[#1a2744]/70">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>{selectedEvent.date}</span>
              </div>

              <div className="flex items-center gap-3 text-[#1a2744]/70">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>{selectedEvent.time}</span>
              </div>

              <div className="flex items-center gap-3 text-[#1a2744]/70">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{selectedEvent.location}</span>
              </div>

              {selectedEvent.course && (
                <div className="flex items-center gap-3 text-[#1a2744]/70">
                  <BookMarked className="w-4 h-4 flex-shrink-0" />
                  <span>{selectedEvent.course}</span>
                </div>
              )}

              {selectedEvent.attendees && (
                <div className="flex items-center gap-3 text-[#1a2744]/70">
                  <Users className="w-4 h-4 flex-shrink-0" />
                  <span>{selectedEvent.attendees} expected attendees</span>
                </div>
              )}
            </div>

            {selectedEvent.description && (
              <div className="p-4 rounded-lg bg-gray-100 mb-6">
                <p className="text-sm text-[#1a2744]">{selectedEvent.description}</p>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold"
            >
              Add to My Calendar
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
