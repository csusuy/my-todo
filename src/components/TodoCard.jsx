
import { Link } from 'react-router-dom'
import Button from './Button'

function TodoCard({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-card">
      <h3>
        <Link to={`/todos/${todo.id}`}>
          {todo.title}
        </Link>
      </h3>

      <p>{todo.content}</p>

      <p>
        {todo.completed ? '완료' : '미완료'}
      </p>

      <Button onClick={() => onToggle(todo.id)}>
        {todo.completed ? '완료 취소' : '완료하기'}
      </Button>

      <Button onClick={() => onDelete(todo.id)}>
        삭제
      </Button>
    </div>
  )
}

export default TodoCard
