
import { createContext, useContext } from 'react'
import useTodos from './useTodos'

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const todoData = useTodos()

  return (
    <TodoContext.Provider value={todoData}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodoContext() {
  const context = useContext(TodoContext)

  if (!context) {
    throw new Error(
      'useTodoContext는 TodoProvider 안에서 사용해야 합니다.'
    )
  }

  return context
}
