# Employee Task Management System (EMS)

A comprehensive, role-based Task Management System built with React, Vite, and Tailwind CSS. This application allows organizations to efficiently manage tasks, teams, and employees through dedicated Admin and Employee dashboards.

## 🚀 Features

### General
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices.
- **Authentication:** Secure, role-based login system (Admin & Employee).
- **Public Home Page:** A landing page introducing the platform.
- **Protected Routes:** Ensures secure access to dashboard and specific features based on user roles.

### 👑 Admin Dashboard
- **Create Tasks:** Assign tasks to specific employees with details like title, description, date, and category.
- **Create Employees:** Add new employees to the system with auto-generated passwords and team assignments.
- **Task Overview:** View all tasks across the organization with status indicators.
- **Employee Management:** View a list of all employees.
- **Team Management:** Manage teams and their descriptions.
- **Dashboard Widgets:** Quick insights into task statistics.

### 👷 Employee Dashboard
- **Task List:** View all assigned tasks categorized by status (New, Active, Completed, Failed).
- **Task Lifecycle:** Update task status interactively (e.g., Accept Task, Mark as Completed, Mark as Failed).
- **Profile View:** View personal profile details and performance statistics.
- **Task Counts:** Real-time summary of task statuses.

## 🛠️ Tech Stack

- **Frontend Framework:** [React.js](https://react.dev/) (Vite)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Routing:** [React Router v6/v7](https://reactrouter.com/)
- **State Management:** React Context API
- **Data Persistence:** LocalStorage (Simulated Backend)
- **Notifications:** [React Toastify](https://fkhadra.github.io/react-toastify/)
- **Icons:** [Lucide React](https://lucide.dev/)

## ⚙️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd Employee-task-management-tool
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in Browser:**
    The application will typically run at `http://localhost:5173`.

## 📂 Project Structure

```
Employee-task-management-tool/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and other static files
│   ├── components/      # Reusable UI components
│   │   ├── Auth/        # Login and Protected Route components
│   │   ├── Dashboard/   # Admin and Employee dashboard views
│   │   ├── other/       # Feature-specific pages (CreateTask, AllTask, CreateEmployee, etc.)
│   │   ├── shared/      # Shared components (Navbar, Footer, etc.)
│   │   └── TaskList/    # Task display components
│   ├── context/         # AuthProvider and other contexts
│   ├── utils/           # LocalStorage helper and data initialization
│   ├── App.jsx          # Main application component & Routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles and Tailwind imports
├── .eslintrc.cjs        # ESLint configuration
├── .gitignore           # Git ignore file
├── index.html           # HTML entry point
├── package.json         # Project metadata and dependencies
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 📝 Usage Guide

### For Admins
- Log in with the Admin credentials.
- Use the dashboard to create new tasks and assign them to employees.
- **Create Employees:** Use the "Create Employee" button to onboard new users.
- Monitor the status of all tasks in the "All Tasks" section.
- Manage teams and employee lists.

### For Employees
- Log in with your unique Employee credentials.
- Check the dashboard for new and active tasks.
- Click "Accept Task" to move a task to the Active state.
- Mark tasks as "Completed" or "Failed" based on the outcome.
- View your performance summary in the Profile section.

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
