
import Input from './Input'
import Button from './Button'

function TodoForm({
  title,
  content,
  setTitle,
  setContent,
  onSubmit,
  disabled = false,
}) {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <Input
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

      <Button type="submit" disabled={disabled}>
        {disabled ? '등록 중...' : '할 일 등록'}
      </Button>
    </form>
  )
}

export default TodoForm
