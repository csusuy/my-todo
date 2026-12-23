import { useContext } from 'react'
import TodoContext from './TodoContext'

export function useTodoContext() {
  const context = useContext(TodoContext)

  if (!context) {
    throw new Error(
      'useTodoContext는 TodoProvider 안에서 사용해야 합니다.'
    )
  }

  return context
}