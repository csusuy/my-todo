import { Link } from 'react-router-dom'
import { useTodoContext } from '../hooks/useTodoContext'
import TodoCard from '../components/TodoCard'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function TodoListPage() {
  const {
    todos,
    loading,
    error,
    deleteTodo,
    toggleTodo,
  } = useTodoContext()

  async function handleDelete(id) {
    const confirmDelete = window.confirm('정말 삭제하시겠습니까?')

    if (!confirmDelete) return

    try {
      await deleteTodo(id)
    } catch (error) {
      alert('삭제에 실패했습니다: ' + error.message)
    }
  }

  async function handleToggle(id) {
    try {
      await toggleTodo(id)
    } catch (error) {
      alert('완료 상태 변경에 실패했습니다: ' + error.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  return (
    <div className="todo-page">
      <h1>할 일 목록</h1>

      <Link to="/todos/new">
        + 새로운 할 일 등록
      </Link>

      <hr />

      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TodoListPage