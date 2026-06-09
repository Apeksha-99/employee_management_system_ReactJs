localStorage.clear()

const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "rahul.sharma@company.com",
    password: "123",
    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Prepare report",
        description: "Prepare monthly sales report",
        date: "2026-06-01",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client follow-up",
        description: "Follow up with pending clients",
        date: "2026-06-03",
        category: "Communication",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Data cleanup",
        description: "Clean outdated records",
        date: "2026-06-05",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstName: "Ananya",
    email: "ananya.patel@company.com",
    password: "123",
    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "API testing",
        description: "Test user authentication APIs",
        date: "2026-06-02",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Bug fix",
        description: "Fix login redirect bug",
        date: "2026-06-04",
        category: "Development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Code review",
        description: "Review teammate PRs",
        date: "2026-06-06",
        category: "Review",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Kunal",
    email: "kunal.verma@company.com",
    password: "123",
    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "UI redesign",
        description: "Redesign dashboard UI",
        date: "2026-06-01",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Accessibility check",
        description: "Ensure WCAG compliance",
        date: "2026-06-03",
        category: "UI/UX",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Asset optimization",
        description: "Compress images",
        date: "2026-06-05",
        category: "Performance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "neha.iyer@company.com",
    password: "123",
    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Server monitoring",
        description: "Monitor server health",
        date: "2026-06-02",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Log analysis",
        description: "Analyze error logs",
        date: "2026-06-04",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Backup restore test",
        description: "Test backup restoration",
        date: "2026-06-06",
        category: "Infrastructure",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Arjun",
    email: "arjun.mehta@company.com",
    password: "123",
    taskNumbers: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Market research",
        description: "Research competitors",
        date: "2026-06-01",
        category: "Research",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Presentation prep",
        description: "Prepare investor deck",
        date: "2026-06-03",
        category: "Presentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Survey analysis",
        description: "Analyze customer surveys",
        date: "2026-06-05",
        category: "Analytics",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@company.com",
    password: "123"
  }
];

export const setLocalStorage = () =>{
 localStorage.setItem('employees',JSON.stringify(employees))
  localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage = () => {
const data = JSON.parse(localStorage.getItem('employees'))
const data1 = JSON.parse(localStorage.getItem('admin'))
console.log(employees, admin)

 return {employees, admin}

}