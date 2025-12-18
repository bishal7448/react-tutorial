import { createContext, useContext } from 'react'

export const ToDoContext = createContext({
    todos: [],
    addTodo: () => {},
    removeTodo: () => {},
    updateToDo: () => {},
    togglCompleteTodo: () => {},
})

export const TodoContextProvider = ToDoContext.Provider

export default function useToDo() {
    return useContext(ToDoContext)
}
