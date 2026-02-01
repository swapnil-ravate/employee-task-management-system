# Implementation Plan - User Experience & UI Actions

Focus on making the application interactive by enabling task completion workflows for employees and polishing the Login UI.

## Proposed Changes

### 1. Functional Task Actions (Major UX Fix)
Currently, "Mark as Completed" buttons do nothing. We will implement the logic to update task status.

#### [MODIFY] [EmployeeDashboard.jsx](file:///c:/Users/Lenovo/Desktop/Projects/Employee-task-management-tool/src/components/Dashboard/EmployeeDashboard.jsx)
*   **Context**: Import `AuthContext` to access the global data.
*   **Logic**: Create `handleCompleteTask(e, taskIndex)` and `handleFailTask(e, taskIndex)` functions.
    *   Update Global Store (`userData`): Find myself -> update task -> `setUserData`.
    *   Update Local State (`loggedInUserData`): Update state -> `localStorage`.
*   **Props**: Pass these functions down to `<TaskList />`.

#### [MODIFY] [TaskList.jsx](file:///c:/Users/Lenovo/Desktop/Projects/Employee-task-management-tool/src/components/TaskList/TaskList.jsx)
*   Accept `onComplete` and `onFail` props.
*   Pass them (along with `idx`) to `<AcceptTask />`.

#### [MODIFY] [AcceptTask.jsx](file:///c:/Users/Lenovo/Desktop/Projects/Employee-task-management-tool/src/components/TaskList/AcceptTask.jsx)
*   Button `onClick`: Call `onComplete(index)` or `onFail(index)`.

### 2. UI Polish
#### [MODIFY] [Login.jsx](file:///c:/Users/Lenovo/Desktop/Projects/Employee-task-management-tool/src/components/Auth/Login.jsx)
*   Add a subtle gradient background or shadow to make the form pop.
*   Improve input focus states.

## Verification Plan

### Manual Verification
1.  **Task Flow**:
    *   Login as Employee (`e@e.com`).
    *   Note 'Active' count (e.g., 2).
    *   Click "Mark as Completed" on a task.
    *   **Expect**: Task card vanishes (moves to 'Completed' tab effectively), Active count -1, Completed count +1.
    *   Login as Admin.
    *   **Expect**: See that task updated in the Admin view.
2.  **Login UI**:
    *   Logout.
    *   Verify the new login screen looks cleaner/modern.
