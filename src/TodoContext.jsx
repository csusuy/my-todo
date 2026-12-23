
import { createContext, useContext } from 'react'
import useTodosHook from './hooks/useTodos'

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const todoData = useTodosHook()

  return (
    <TodoContext.Provider value={todoData}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodos() {
  const context = useContext(TodoContext)

  if (!context) {
    throw new Error(
      'useTodos는 TodoProvider 안에서 사용해야 합니다.'
    )
  }

  return context
}
