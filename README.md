# 🎓 Campus Chaos Coordinator — "The Campus Brain"

An ultra-premium, real-time campus administration and student portal built with **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Firebase**. 

This system coordinate classes, timetables, events, room bookings, notices, notes, complaints, and fees, making university management smooth and elegant. It features role-based dashboards (Student, Faculty/Staff, and Admin), a **real-time Study Space Finder**, and an interactive **Campus AI Assistant** with immediate access to university knowledge bases.

---

## 🚀 Key Modules & Capabilities

### 👨‍🎓 1. Student Dashboard
An all-in-one personalized portal tailored for college life:
*   **Overview Tab**: Interactive cards showing real-time **Attendance Rate** (with progress bar towards the 75% target), **Today's Classes**, **Latest Notices**, and **Enrolled Events**.
*   **Academics**: Direct display of course-wise exam results, grading analysis, and overall percentages.
*   **Academic Notes**: Seamless searching and downloading of PDF lecture materials shared by professors.
*   **Calendar**: Visual tracking of upcoming exams, club events, and assignment deadlines.
*   **Complaints & Feedback**: Anonymous or named complaint submission tool with real-time status tracking.
*   **Bonafide Application**: Instant digital submission for bonafide academic certificates.
*   **Fee Management**: Real-time visualization of outstanding vs paid fees with an interactive fee payment progress bar.
*   **Event Enrollment**: View available workshops, hackathons, and placement drives with one-click enrollment.

### 👩‍🏫 2. Faculty / Staff Dashboard
A comprehensive command center designed for professors and department heads:
*   **Today's Schedule**: Structured timetable showing current and upcoming lectures, specific room numbers, and enrolled students counts.
*   **Recent Uploads**: Manage course handouts, lab manuals, and assignments, tracking download statistics per resource.
*   **Space Requests**: Streamlined room booking system to book auditoriums, labs, or seminar halls with real-time approvals.
*   **Student Queries & Inbox**: Integrated communication center to address student queries, featuring priority flags for urgent matters.
*   **Complaints Section**: Filtered visibility to respond to department-specific student grievances.

### 👑 3. Admin Control Center
A bird's-eye view control panel for high-level administration:
*   **System Overview**: Live stats showing **Total Users**, **Active Sessions**, **Pending Bookings**, and **Uploaded Materials**.
*   **Pending Requests**: Central authority panel to **Approve** or **Reject** room reservation requests with one-click triggers.
*   **Uploaded Notes**: Complete system log of all academic uploads, enabling file deletion or content review.
*   **System Analytics**: Deep-dive department-wise analytics table mapping platform usage, total complaints, requests, and documents.

### 🤖 4. Campus AI Assistant
A 24/7 intelligent digital companion available directly on the portal:
*   **Context-Aware Dialogues**: Answers questions regarding timetables, library hours, events, and room details based on the user's role.
*   **Quick Commands**: One-click prompt triggers for *Today's Classes*, *Find Study Room*, *Latest Notices*, and *Library Hours*.
*   **Interactive Typing**: Real-time typing indicators with smooth spring transitions.

### 🔍 5. Study Space Finder
A visual, real-time room capacity tracker and reservation manager:
*   **Real-time Availability Status**: Quick coloring (`available`, `requested`, `booked`) indicating room usage.
*   **Occupancy progress bars**: Visual representation of current seat usage inside reading rooms, labs, and lecture halls.
*   **Amenities Badges**: Icons detailing facilities like High-Speed WiFi, Air Conditioning, Projectors, and Whiteboards.
*   **Live Booking Loop**: Request booking, watch processing states, and trigger state changes instantly.

---

## 🛠️ Technology Stack & Styling Architecture

The project has been crafted to deliver 60fps rendering, rich aesthetics, and instant database updates.

1.  **Frontend Core**: `React 18` + `TypeScript` + `Vite` (Dev Server & Bundling) + `Next.js` (Optional build configuration).
2.  **Styling**: `Tailwind CSS v4` featuring custom utility layers, a sophisticated warm sunset theme palette, and smooth glassmorphic containers.
3.  **Animations**: `Framer Motion` and `Motion/React` for GPU-accelerated micro-animations, slide-ins, and layout-preserving transitions.
4.  **Icons**: `Lucide React` for optimized modern vector glyphs.
5.  **Database & Backend Sync**: `Firebase v12` Firestore Database integration with real-time snapshots (`onSnapshot`) to push notifications, booking updates, and messages instantly.

---

## 📁 Repository Structure

```bash
├── app/                      # Next.js pages and layouts config
│   ├── globals.css           # Global styled-component overrides
│   ├── layout.tsx            # Main layout wrapper
│   └── page.tsx              # Root index page
├── src/                      # React SPA Source Code (Vite-powered)
│   ├── App.tsx               # Main application container & views controller
│   ├── main.tsx              # Application entry point
│   ├── index.css             # Tailwind v4 directives and custom theme configuration
│   ├── components/           # Core dashboard and utility views
│   │   ├── LoginScreen.tsx   # Glassmorphic responsive Login page
│   │   ├── StudentDashboard.tsx # Comprehensive student portal
│   │   ├── StaffDashboard.tsx   # Faculty and staff interface
│   │   ├── AdminDashboard.tsx   # System admin analytics and control center
│   │   ├── StudySpaceFinder.tsx # Real-time classroom and lab booking system
│   │   ├── CampusAIAssistant.tsx # Context-aware AI companion
│   │   └── EventCalendar.tsx    # Monthly interactive planner and schedule visualizer
│   ├── config/               # Firebase app initializations
│   │   └── firebase.ts       # Firebase config object and db exports
│   ├── context/              # Authentication global context
│   │   └── AuthContext.tsx   # Login, Role authorization state mapping
│   ├── data/                 # Seeding databases and mock data backups
│   │   └── mockDatabase.ts   # Local backup array for student, staff and fee records
│   └── services/             # Firestore interface mapping
│       └── firebaseService.ts # Create, Read, Update, Delete, and onSnapshot operations
├── scripts/                  # Backend deployment scripts
│   └── firebase-seed.ts      # Automated seeding scripts to popular Firestore with 60+ entries
├── package.json              # Project dependencies and script declarations
├── vite.config.ts            # Vite bundler, aliases, and server configuration
└── tsconfig.json             # TypeScript compiler settings
```

---

## 📊 Database Schema Details (Firestore Collections)

The application maps state into **10 core Firestore collections** (modeled in `src/services/firebaseService.ts`):

| Collection Name | Document Fields | Purpose |
| :--- | :--- | :--- |
| `faculties` | `id, facultyCode, name, email, department, specialization, phone` | Stores instructor directory |
| `classrooms` | `id, name, capacity, type (classroom/lab/auditorium), building, floor` | Track spatial resources |
| `subjects` | `id, code, name, credits, department` | Catalog of academic courses |
| `timetables` | `id, facultyCode, subjectCode, day, startTime, endTime, classroomId, semester` | Class schedule calendar |
| `notes` | `id, title, description, uploadedBy, uploadedDate, subjectCode, fileUrl, approvalStatus` | Uploaded study guides |
| `requests` | `id, classroomId, requestedBy, purpose, date, startTime, endTime, attendees, status, priority` | Room reservation registry |
| `complaints` | `id, submittedBy, department, title, description, category, submittedDate, status` | Grievance lodging tracker |
| `events` | `id, title, type, date, time, location, course, description, attendees` | Campus-wide activities calendar |
| `notices` | `id, title, time, priority, category, content` | Campus notices and circulars |
| `academicResources` | `id, name, size, type, downloads, downloadUrl` | Additional administrative forms |

---

## ⚙️ Quick Start Installation & Execution

Follow these steps to run the Campus Chaos Coordinator locally:

### 1. Prerequisite Setup
Ensure you have `Node.js` installed. Clone the repository and navigate into the folder:
```bash
npm install
```

### 2. Configure Firebase Environment Variables
Create a file named `.env.local` in your root directory and enter your Firebase API credentials (obtained from the Firebase Console):
```env
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_domain.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

### 3. Seed Your Database
Populate your Firestore DB collections with predefined test data using the automated seeding script:
```bash
npx ts-node scripts/firebase-seed.ts
```

### 4. Run the Development Server
Launch the local dev client using Vite:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Access Credentials

The portal supports instant role-swapping during sign-in using the unified login window:

*   **🔒 Password for all Demo Accounts**: `12345`

| Role | Username / ID | Description |
| :--- | :--- | :--- |
| **👨‍🎓 Student** | `BT240002DS` | Log in as Aarav Sharma. View timetables, download notes, check outstanding fees, or submit a complaint. |
| **👩‍🏫 Staff / Faculty** | `AAV` | Log in as Dr. Anjali Arora Vaidya. View classes, monitor note downloads, or request seminar halls. |
| **👑 Administrator** | `admin001` | Access full control center, manage room bookings, view system logs, and review platform analytics. |

---

## 🎨 Design System & Animation Specifications
*   **Color Palette**: Carefully curated Warm Sunset palette (Deep Navy text `#1a2744`, Warm Amber `#f59e0b`, Sunset Orange `#f97316`, Soft Cream background `#fef9f3`).
*   **Typography**: Clean sans-serif dynamic typography with carefully styled headers.
*   **Animations**: Built using Framer Motion with tailored parameters (e.g. spring transitions on hover states, staggered list rendering, and slide-in route layout change overrides).
*   **GPU Acceleration**: Uses specialized `.gpu-accelerate` classes to offload transitions to the device's hardware, assuring stutter-free navigation.
