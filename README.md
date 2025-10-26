# React Todo Application

A robust and user-friendly Todo List application built with React, designed for efficient task management. This app provides a seamless experience for adding, editing, deleting, and filtering tasks, with data persistence across sessions.

## Features

- **Task Management**: Add, edit, and delete tasks with inline editing capabilities.
- **Status Toggle**: Mark tasks as complete or incomplete with a simple click.
- **Filtering**: Filter tasks by status (All, Active, Completed) for better organization.
- **Persistence**: Tasks are stored in localStorage, ensuring data survives browser refreshes.
- **Notifications**: Real-time toast notifications for user actions using react-hot-toast.
- **Responsive Design**: Styled with Tailwind CSS for a clean, modern, and responsive UI.

## Tech Stack

- **Frontend**: React (with Hooks for state management)
- **Styling**: Tailwind CSS
- **Notifications**: react-hot-toast
- **Storage**: Browser localStorage API
- **Build Tool**: Vite (for fast development and bundling)

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/MrAhmed0702/todo-app.git
   cd todo-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

## Usage

- **Adding Tasks**: Enter a task in the input field and press Enter or click the Add button.
- **Editing Tasks**: Click the edit icon on a task to modify its text inline.
- **Deleting Tasks**: Click the delete icon to remove a task.
- **Filtering**: Use the filter buttons to view All, Active, or Completed tasks.
- **Toggling Status**: Click the checkbox to mark a task as complete or incomplete.

## Project Structure

```
src/
├── components/
│   ├── Input.jsx          # Input component for adding new tasks
│   ├── TodoList.jsx       # Container for rendering the list of todos
│   ├── TodoItem.jsx       # Individual todo item with actions
│   └── FilterBar.jsx      # Filter controls for task status
├── App.jsx                # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature/your-feature-name`.
5. Open a Pull Request.

Ensure your code follows the existing style and includes appropriate tests.

## Future Enhancements

- Drag-and-drop functionality for reordering tasks.
- Due dates and reminder notifications.
- Dark/Light mode toggle.
- Task categories and labels for better organization.
- Cloud synchronization for cross-device access.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with 🔥 by Ahmed Mohammed Jayanti Mochi