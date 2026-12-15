
const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@gmail.com",
    password: "12345",

    taskNumbers: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDate: "2026-12-06",
        taskDescription: "Create a responsive login page with email and password fields.",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Fix Navbar Issues",
        taskDate: "2026-12-07",
        taskDescription: "Fix alignment and responsiveness issues in the navigation bar.",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Dashboard UI",
        taskDate: "2026-12-03",
        taskDescription: "Build a dashboard layout with sidebar and header.",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "API Integration",
        taskDate: "2026-12-08",
        taskDescription: "Integrate the employee API with the frontend application.",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Database Optimization",
        taskDate: "2026-12-04",
        taskDescription: "Optimize database queries to improve application performance.",
        category: "Database"
      }
    ]
  },

  {
    id: 2,
    firstName: "Priya",
    email: "employee2@gmail.com",
    password: "12345",

    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Registration Form",
        taskDate: "2026-12-06",
        taskDescription: "Develop a registration form with proper validation.",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Profile Page",
        taskDate: "2026-12-03",
        taskDescription: "Add profile editing functionality for employees.",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDate: "2026-12-07",
        taskDescription: "Write unit tests for authentication functionality.",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Payment Bug",
        taskDate: "2026-12-04",
        taskDescription: "Investigate and fix the payment processing issue.",
        category: "Bug Fix"
      }
    ]
  },

  {
    id: 3,
    firstName: "Amit",
    email: "employee3@gmail.com",
    password: "12345",

    taskNumbers: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Employee Dashboard",
        taskDate: "2026-12-06",
        taskDescription: "Develop an employee dashboard showing tasks and progress.",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Design Website Banner",
        taskDate: "2026-12-02",
        taskDescription: "Create an attractive banner for the company website.",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Improve Website SEO",
        taskDate: "2026-12-09",
        taskDescription: "Optimize website metadata and page structure for SEO.",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Prepare Project Report",
        taskDate: "2026-12-04",
        taskDescription: "Prepare a detailed report of the current project progress.",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Review UI Components",
        taskDate: "2026-12-08",
        taskDescription: "Review reusable UI components and improve consistency.",
        category: "Review"
      }
    ]
  },

  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@gmail.com",
    password: "12345",

    taskNumbers: {
      active: 3,
      newTask: 1,
      completed: 2,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Develop Backend API",
        taskDate: "2026-12-06",
        taskDescription: "Create REST APIs for managing employee information.",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Configure Database",
        taskDate: "2026-12-02",
        taskDescription: "Set up database collections and establish relationships.",
        category: "Database"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Authentication",
        taskDate: "2026-12-07",
        taskDescription: "Implement secure login and authentication functionality.",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Server Error",
        taskDate: "2026-12-04",
        taskDescription: "Investigate and resolve unexpected server errors.",
        category: "Bug Fix"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Test API Endpoints",
        taskDate: "2026-12-09",
        taskDescription: "Test all backend API endpoints and verify responses.",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Setup Git Repository",
        taskDate: "2026-12-01",
        taskDescription: "Initialize the project repository and configure branches.",
        category: "DevOps"
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@gmail.com",
    password: "12345",

    taskNumbers: {
      active: 3,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Admin Panel",
        taskDate: "2026-12-06",
        taskDescription: "Develop an admin panel to manage employees and tasks.",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Design Task Cards",
        taskDate: "2026-12-02",
        taskDescription: "Design reusable cards to display employee tasks.",
        category: "Design"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Search Feature",
        taskDate: "2026-12-07",
        taskDescription: "Add search functionality to filter employee records.",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Prepare Documentation",
        taskDate: "2026-12-04",
        taskDescription: "Document the application features and usage instructions.",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Perform UI Testing",
        taskDate: "2026-12-09",
        taskDescription: "Test the application UI across different screen sizes.",
        category: "Testing"
      }
    ]
  }
];



const admin = [
  {
    firstName:'Aryan',
    id: 1,
    email: "admin@me.com",
    password: "123"
  }
];


export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin}
}