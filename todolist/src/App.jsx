import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { TodoContextProvider } from './contexts/ToDoContext'
import { TodoForm, TodoItem } from './components'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos([...todos, { id: Date.now(), completed: false, ...todo }])
  }

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
  }

  const updateToDo = (id, updatedTodo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? updatedTodo : prevTodo)))
  }

  const togglCompleteTodo = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo
      )
    )
  }

  useEffect(
    () => {
      const todos = JSON.parse(localStorage.getItem('todos'))

      if (todos && todos.length > 0) {
        setTodos(todos)
      }
    }, []
  )

  useEffect(
    () => {
      localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos]
  )

  return (
    <TodoContextProvider value={{ todos, setTodos, addTodo, removeTodo, updateToDo, togglCompleteTodo }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
              <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
              {todos.map((todo) => (
                  <TodoItem key={todo.id} todo={todo} />
              ))}
          </div>
        </div>
      </div>
    </TodoContextProvider>
  )
}

export default App
