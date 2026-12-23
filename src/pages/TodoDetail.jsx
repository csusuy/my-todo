import { Link, useParams, useNavigate } from 'react-router-dom'
import { useTodoContext } from '../hooks/useTodoContext'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function TodoDetail() {
  const { id } = useParams()
  const { todos, loading, error, deleteTodo } = useTodoContext()
  const navigate = useNavigate()

  const todo = todos.find(
    (item) => String(item.id) === id
  )

  async function handleDelete() {
    const confirmDelete = window.confirm('정말 삭제하시겠습니까?')

    if (!confirmDelete) return

    try {
      await deleteTodo(Number(id))
      alert('삭제되었습니다.')
      navigate('/todos')
    } catch (error) {
      alert('삭제에 실패했습니다: ' + error.message)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  if (!todo) {
    return (
      <div>
        <h1>할 일을 찾을 수 없습니다.</h1>
        <Link to="/todos">목록으로 돌아가기</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>할 일 상세</h1>

      <h2>{todo.title}</h2>
      <p>{todo.content}</p>
      <p>상태: {todo.completed ? '완료' : '미완료'}</p>

      <Link to={`/todos/${todo.id}/edit`}>
        수정하기
      </Link>

      <br />
      <br />

      <button onClick={handleDelete}>
        삭제하기
      </button>

      <br />
      <br />

      <Link to="/todos">목록으로 돌아가기</Link>
    </div>
  )
}

export default TodoDetail