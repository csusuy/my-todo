
import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTodoContext } from '../hooks/TodoContext'

function TodoEdit() {
  const { id } = useParams()
  const { todos, loading, error, updateTodo } = useTodoContext()
  const navigate = useNavigate()

  const todo = todos.find((item) => String(item.id) === id)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)

  // 기존 할 일 데이터를 입력창에 표시
  useEffect(() => {
    if (todo) {
      setTitle(todo.title || '')
      setContent(todo.content || '')
    }
  }, [todo])

  // 할 일 수정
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

  // 데이터 로딩 중
  if (loading) {
    return <p>데이터를 불러오는 중입니다...</p>
  }

  // 데이터 조회 오류
  if (error) {
    return <p>오류가 발생했습니다: {error}</p>
  }

  // 해당 할 일이 없는 경우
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

export default TodoEdit
