import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTodoContext } from '../hooks/useTodoContext'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

// 수정 폼 컴포넌트
function TodoEditForm({ todo, id, updateTodo }) {
  const navigate = useNavigate()

  const [title, setTitle] = useState(todo.title || '')
  const [content, setContent] = useState(todo.content || '')
  const [saving, setSaving] = useState(false)

  async function handleUpdate(e) {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 모두 입력해 주세요.')
      return
    }

    try {
      setSaving(true)

      await updateTodo(
        Number(id),
        title.trim(),
        content.trim()
      )

      alert('수정되었습니다!')
      navigate(`/todos/${id}`)
    } catch (error) {
      alert('수정에 실패했습니다: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1>할 일 수정</h1>

      <form onSubmit={handleUpdate}>
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="할 일 제목"
          />
        </div>

        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="할 일 내용"
          />
        </div>

        <button type="submit" disabled={saving}>
          {saving ? '수정 중...' : '수정 완료'}
        </button>
      </form>

      <br />

      <Link to={`/todos/${id}`}>취소</Link>
    </div>
  )
}

// 수정 페이지
function TodoEdit() {
  const { id } = useParams()

  const {
    todos,
    loading,
    error,
    updateTodo,
  } = useTodoContext()

  const todo = todos.find(
    (item) => String(item.id) === id
  )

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
    <TodoEditForm
      key={todo.id}
      todo={todo}
      id={id}
      updateTodo={updateTodo}
    />
  )
}

export default TodoEdit