<div align="center">

# 🏢 EMS — Employee Management System

### A modern, role-based task management dashboard for admins and employees

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-ems--0dda.onrender.com-2ea44f?style=for-the-badge&logo=render&logoColor=white)](https://ems-0dda.onrender.com)
[![GitHub](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Aryan8915s/EMS)

**[🔗 Live Demo](https://ems-0dda.onrender.com) · [🐛 Report an Issue](https://github.com/Aryan8915s/EMS/issues) · [💡 Request a Feature](https://github.com/Aryan8915s/EMS/issues)**

</div>

---

## 📖 About the Project

**EMS (Employee Management System)** is a responsive, role-based web application that helps teams assign, organize, and track work. It provides two dedicated dashboards:

- **Admin Dashboard** — create and assign tasks with a title, description, deadline, and category, and monitor every employee's task progress at a glance.
- **Employee Dashboard** — view personal task statistics and manage assigned tasks through clear, color-coded status cards.

The project focuses on clean component architecture, a polished user experience, and a modern glassmorphic UI. It runs entirely in the browser using **React Context API** for state management and **localStorage** for persistence, making it fast, lightweight, and easy to deploy anywhere.

> ⚡ **Note:** The live demo is hosted on Render's free tier, so the first visit may take 30–60 seconds to wake the server. Thanks for your patience!

---

## 🔐 Demo Credentials

Use the **Admin / Employee** toggle on the login screen to auto-fill demo credentials, or enter them manually:

| Role | Email | Password |
| :--- | :--- | :--- |
| 🛡️ **Admin** | `admin@me.com` | `123` |
| 👤 **Employee** | `employee1@gmail.com` | `12345` |
| 👤 Employee 2 | `employee2@gmail.com` | `12345` |
| 👤 Employee 3 | `employee3@gmail.com` | `12345` |
| 👤 Employee 4 | `employee4@gmail.com` | `12345` |
| 👤 Employee 5 | `employee5@gmail.com` | `12345` |

---

## 📸 Screenshots

### 🔑 Login Screen

A modern frosted-glass login panel with a gradient canvas, role toggle, password visibility toggle, and demo credential auto-fill.

![EMS Login Screen](screenshots/login.png)

### 🛡️ Admin Dashboard

Create and assign tasks, then track employee-wise task counts across **New**, **Active**, **Completed**, and **Failed** states.

![EMS Admin Dashboard](screenshots/admin-dashboard.png)

### 👤 Employee Dashboard

Personal task summary cards and a horizontally scrollable list of status-coded task cards with deadlines and categories.

![EMS Employee Dashboard](screenshots/employee-dashboard.png)

---

## ✨ Features

### 🔐 Authentication & Access Control
- Role-based login for **Admin** and **Employee** users
- Role toggle with auto-filled demo credentials for quick preview
- Session persistence via `localStorage` (stays logged in on refresh)
- Show/hide password input
- Logout from either dashboard

### 🛡️ Admin Dashboard
- **Create Task** form with:
  - Task title
  - Description
  - Deadline / date
  - Assignee (employee name)
  - Category (e.g., Design, Development, Bug Fix)
- **Employee Overview Table** showing each employee's:
  - New tasks
  - Active tasks
  - Completed tasks
  - Failed tasks
- Color-coded counts for fast visual scanning

### 👤 Employee Dashboard
- **Task Statistics Cards** — New, Completed, Active, and Failed task totals
- **Status-Based Task Cards**:
  - 🟢 New tasks
  - 🔴 Active / accepted tasks
  - 🔵 Completed tasks
  - 🟡 Failed tasks
- Each card displays title, description, category, and due date
- Smooth horizontal scrolling task list

### 🎨 UI / UX
- Fully responsive layout across desktop, tablet, and mobile
- Modern glassmorphic login design with animated gradient blobs
- Dark dashboard theme with bold color-coded status cards
- Poppins typography
- Hidden scrollbar on the task list for a clean look
- Accessible focus states and semantic form controls

### ⚙️ Architecture
- **React Context API** for centralized employee/task state
- **localStorage** persistence with seeded demo data
- Component-driven, modular folder structure
- Vite for fast development and optimized production builds
- Tailwind CSS v4 for utility-first styling

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4, custom CSS |
| **State Management** | React Context API, `useState`, `useEffect` |
| **Persistence** | Browser `localStorage` |
| **Language** | JavaScript (ES6+) |
| **Linting** | ESLint |
| **Deployment** | Render |
| **Fonts** | Google Fonts (Poppins) |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Aryan8915s/EMS.git

# 2. Navigate to the frontend folder
cd EMS/Frontend

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production-ready bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

### Production Build

```bash
cd Frontend
npm run build
npm run preview
```

The optimized output is generated in `Frontend/dist/`.

---

## 📁 Project Structure

```text
EMS/
├── Frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   └── hero.png
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   └── Login.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   └── EmployeeDashboard.jsx
│   │   │   ├── EmployeeSection/
│   │   │   │   ├── AllTask.jsx
│   │   │   │   ├── CreateTask.jsx
│   │   │   │   ├── Header.jsx
│   │   │   │   └── TaskNumbers.jsx
│   │   │   └── TaskList/
│   │   │       ├── AcceptTask.jsx
│   │   │       ├── CompleteTask.jsx
│   │   │       ├── FailedTask.jsx
│   │   │       ├── NewTask.jsx
│   │   │       └── TaskList.jsx
│   │   ├── context/
│   │   │   └── AuthProvider.jsx
│   │   ├── utils/
│   │   │   └── LocalStorage.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js
├── screenshots/
│   ├── login.png
│   ├── admin-dashboard.png
│   └── employee-dashboard.png
└── README.md
```

---

## 🧠 How It Works

```text
┌─────────────────┐
│  Login Screen   │
│ Admin / Employee│
└────────┬────────┘
         │ role selected
         ▼
┌───────────────────────┐
│  AuthProvider         │
│  (React Context API)  │
└──────────┬────────────┘
           │
     ┌─────┴──────┐
     ▼            ▼
┌─────────┐  ┌────────────┐
│  Admin  │  │  Employee  │
│Dashboard│  │  Dashboard │
│         │  │            │
│Create   │  │Task Stats  │
│Tasks    │  │Task Cards  │
│Overview │  │Status View │
└────┬────┘  └─────┬──────┘
     │             │
     ▼             ▼
┌─────────────────────────┐
│      localStorage       │
│  seeded demo data +     │
│  persisted session      │
└─────────────────────────┘
```

1. **AuthProvider** initializes seeded employee data in `localStorage` on first load.
2. The **Login** screen authenticates users based on their role.
3. **AdminDashboard** renders task creation and the employee overview table.
4. **EmployeeDashboard** displays the logged-in employee's stats and task cards.
5. All task and session data is persisted client-side through `localStorage`.

---

## 🌐 Deployment

The live demo is deployed on **Render**:

**🔗 https://ems-0dda.onrender.com**

To deploy your own copy:

1. Fork this repository.
2. Create a new **Static Site** on [Render](https://render.com/).
3. Set the **Root Directory** to `Frontend`.
4. **Build Command:** `npm install && npm run build`
5. **Publish Directory:** `dist`
6. Deploy and share your link 🎉

---

## 🗺️ Roadmap

- [ ] Connect a real backend (Node.js/Express or Python Flask) with a database
- [ ] Secure authentication with hashed passwords and JWT sessions
- [ ] Working task status updates (Accept / Complete / Fail)
- [ ] Task filtering, search, and sorting
- [ ] Employee profile and task detail pages
- [ ] Dark / light theme toggle
- [ ] Notifications and deadline reminders
- [ ] Unit and integration tests
- [ ] Drag-and-drop task board (Kanban)

---

## 🤝 Contributing

Contributions, suggestions, and feedback are always welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m "Add some AmazingFeature"`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

If you find a bug or have an idea, feel free to [open an issue](https://github.com/Aryan8915s/EMS/issues).

---

## 👨‍💻 Author

<div align="center">

### **Aryan Kumar Barnwal**

**Web Developer · B.Tech CSE (2023–2027)**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aryan_Kumar_Barnwal-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aryan-kumar-barnwal-09336a3b6/)
[![GitHub](https://img.shields.io/badge/GitHub-Aryan8915s-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Aryan8915s)
[![Email](https://img.shields.io/badge/Email-erbarnwal.work@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:erbarnwal.work@gmail.com)

📍 Pathankot, Punjab, India · 🌐 [Live Project](https://ems-0dda.onrender.com)

</div>

---

## ⭐ Show Your Support

If you like this project, please consider giving it a **⭐ star** on GitHub — it really helps!

<div align="center">

**Built with ❤️ using React, Vite, and Tailwind CSS**

</div>
