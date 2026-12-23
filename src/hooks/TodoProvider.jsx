
import TodoContext from './TodoContext'
import useTodos from './useTodos'

function TodoProvider({ children }) {
  const todoData = useTodos()

  return (
    <TodoContext.Provider value={todoData}>
      {children}
    </TodoContext.Provider>
  )
}

export default TodoProvider