 const employees = [
  {
    id: 1,
    name: "Amit Sharma",
    email: "1@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      { id: 1, title: "Prepare sales report", description: "Compile weekly sales and revenue data.", date: "2025-02-01", category: "Reporting", active: true, newTask: true, completed: false, failed: false },
      { id: 2, title: "Client follow-up", description: "Call 5 clients regarding pending invoices.", date: "2025-02-03", category: "Communication", active: true, newTask: false, completed: false, failed: false },
      { id: 3, title: "Upload documents", description: "Upload scanned agreements.", date: "2025-01-28", category: "Admin", active: false, newTask: false, completed: true, failed: false },
      { id: 4, title: "Vendor issue resolution", description: "Talk to vendor about delayed delivery.", date: "2025-01-25", category: "Operations", active: false, newTask: false, completed: false, failed: true }
    ]
  },

  {
    id: 2,
    name: "Rohan Verma",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      { id: 1, title: "Design homepage", description: "Create homepage wireframe.", date: "2025-02-04", category: "Design", active: true, newTask: true, completed: false, failed: false },
      { id: 2, title: "Fix UI bugs", description: "Fix alignment bugs.", date: "2025-02-02", category: "Development", active: false, newTask: false, completed: true, failed: false },
      { id: 3, title: "Update branding", description: "Apply new branding.", date: "2025-01-30", category: "Design", active: false, newTask: false, completed: false, failed: true }
    ]
  },

  {
    id: 3,
    name: "Neeraj Singh",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      { id: 1, title: "Database cleanup", description: "Remove duplicate entries.", date: "2025-02-05", category: "Database", active: true, newTask: true, completed: false, failed: false },
      { id: 2, title: "API integration", description: "Integrate payment API.", date: "2025-02-06", category: "Development", active: true, newTask: false, completed: false, failed: false },
      { id: 3, title: "Fix server downtime", description: "Fix server issues.", date: "2025-01-29", category: "Backend", active: false, newTask: false, completed: true, failed: false },
      { id: 4, title: "Optimize queries", description: "Improve query speed.", date: "2025-01-27", category: "Database", active: false, newTask: false, completed: false, failed: true },
      { id: 5, title: "Review API logs", description: "Check API errors.", date: "2025-02-01", category: "Backend", active: false, newTask: false, completed: false, failed: false }
    ]
  },

  {
    id: 4,
    name: "Priya Nair",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      { id: 1, title: "Organize files", description: "Sort office files.", date: "2025-02-02", category: "Admin", active: true, newTask: true, completed: false, failed: false },
      { id: 2, title: "Prepare meeting agenda", description: "Draft agenda.", date: "2025-02-03", category: "Management", active: true, newTask: false, completed: false, failed: false },
      { id: 3, title: "Client database update", description: "Update phone numbers.", date: "2025-01-29", category: "Data Entry", active: false, newTask: false, completed: true, failed: false },
      { id: 4, title: "Send follow-up emails", description: "Email customers.", date: "2025-01-31", category: "Communication", active: false, newTask: false, completed: true, failed: false },
      { id: 5, title: "Inventory check", description: "Check supply stock.", date: "2025-01-27", category: "Operations", active: false, newTask: false, completed: false, failed: true },
      { id: 6, title: "Data backup", description: "Backup files.", date: "2025-02-01", category: "IT", active: false, newTask: false, completed: false, failed: false }
    ]
  },

  {
    id: 5,
    name: "Sania Patel",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 2,
      failed: 1
    },
    tasks: [
      { id: 1, title: "Prepare event plan", description: "Event plan drafting.", date: "2025-02-01", category: "Planning", active: true, newTask: true, completed: false, failed: false },
      { id: 2, title: "Social media posts", description: "Create Instagram posts.", date: "2025-01-30", category: "Marketing", active: false, newTask: false, completed: true, failed: false },
      { id: 3, title: "Campaign analysis", description: "Analyze campaigns.", date: "2025-01-28", category: "Marketing", active: false, newTask: false, completed: false, failed: true },
      { id: 4, title: "Shoot product photos", description: "Take photos.", date: "2025-02-04", category: "Media", active: true, newTask: false, completed: false, failed: false },
      { id: 5, title: "Update website banner", description: "Create banner.", date: "2025-02-03", category: "Design", active: false, newTask: false, completed: true, failed: false },
      { id: 6, title: "Keyword research", description: "Find keywords.", date: "2025-02-02", category: "SEO", active: false, newTask: false, completed: false, failed: false },
      { id: 7, title: "Blog writing", description: "Write blogs.", date: "2025-02-05", category: "Writing", active: false, newTask: false, completed: false, failed: false }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
    
};
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem("employees"));
    const admin = JSON.parse(localStorage.getItem("admin"));
    return{employees, admin};
};