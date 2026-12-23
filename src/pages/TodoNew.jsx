
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTodoContext } from '../hooks/TodoContext'
import TodoForm from '../components/TodoForm'

function TodoNew() {
  const { addTodo } = useTodoContext()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleAddTodo(e) {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 모두 입력해 주세요.')
      return
    }

    try {
      setSaving(true)

      await addTodo(title.trim(), content.trim())

      alert('할 일이 등록되었습니다!')
      navigate('/todos')
    } catch (error) {
      alert('등록에 실패했습니다: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <h1>새 할 일 등록</h1>

      <TodoForm
        title={title}
        content={content}
        setTitle={setTitle}
        setContent={setContent}
        onSubmit={handleAddTodo}
        disabled={saving}
      />

      <br />
      
      <br />

      <Link to="/todos">취소</Link>
    </div>
  )
}

export default TodoNew
