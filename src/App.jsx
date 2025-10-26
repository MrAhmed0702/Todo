import { useState, useEffect } from 'react';
import Input from './components/Input';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');


  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos'));
    if (storedTodos) {
      setTodos(storedTodos);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('todos', JSON.stringify(todos));
    }, 300);
    return () => clearTimeout(timer);
  }, [todos]);


  function addTodo(task) {
    setTodos([task, ...todos]);
    toast.success(`Added: "${task.task}"`);
  }

  function deleteTodo(id) {
    const deletedTodo = todos.find(todo => todo.id === id);
    setTodos(todos.filter(todo => todo.id !== id));
    toast.error(`Deleted: "${deletedTodo.task}"`);
  }

  function editTodo(id, newTask) {
    const oldTask = todos.find(todo => todo.id === id).task;
    setTodos(todos.map(todo => todo.id === id ? { ...todo, task: newTask } : todo));
    toast(`Edited: "${oldTask}" to "${newTask}"`, { icon: '✏️' });
  }

  function toggleComplete(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;  
  });

  return (
    <div className='h-screen w-full flex flex-col items-center justify-start p-4 bg-gray-900 text-white'>
      <Toaster position="bottom-center" reverseOrder={false} />

      <FilterBar setFilter={setFilter} />

      <Input addTodo={addTodo} />
      <p className="text-lime-500 font-bold mb-3">
        You have {todos.filter(todo => !todo.completed).length} active task(s)
      </p>
      <TodoList todos={filteredTodos} deleteTodo={deleteTodo} editTodo={editTodo} toggleComplete={toggleComplete} />
    </div>
  );
}

export default App;
