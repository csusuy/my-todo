
import { Link } from 'react-router-dom'
import { useTodoContext } from '../hooks/TodoContext'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function Home() {
  const { todos, loading, error } = useTodoContext()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorState message={error} />
  }

  const totalCount = todos.length
  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length
  const pendingCount = totalCount - completedCount

  const completionRate = totalCount === 0
    ? 0
    : Math.round((completedCount / totalCount) * 100)

  const recentTodos = [...todos].slice(0, 5)

  return (
    <div className="dashboard">

      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-label">MY TODO DASHBOARD</span>
          <h1>오늘도 멋진 하루를 시작해 볼까요? ✨</h1>
          <p>작은 할 일 하나씩, 차근차근 완성해 봐요.</p>
        </div>

        <Link to="/todos/new" className="dashboard-add-button">
          + 새로운 할 일
        </Link>
      </section>

      <section className="dashboard-stats">

        <div className="stat-card">
          <span>전체 할 일</span>
          <strong>{totalCount}</strong>
          <small>등록된 모든 할 일</small>
        </div>

        <div className="stat-card">
          <span>진행 중</span>
          <strong>{pendingCount}</strong>
          <small>아직 완료하지 않은 일</small>
        </div>

        <div className="stat-card">
          <span>완료한 일</span>
          <strong>{completedCount}</strong>
          <small>성공적으로 마친 일</small>
        </div>

      </section>

      <section className="dashboard-progress">
        <div className="progress-heading">
          <div>
            <h2>나의 목표 달성률</h2>
            <p>하나씩 완료해 나가고 있어요!</p>
          </div>

          <strong>{completionRate}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </section>

      <section className="dashboard-recent">
        <div className="recent-heading">
          <div>
            <h2>최근 할 일</h2>
            <p>나의 할 일을 확인해 보세요.</p>
          </div>

          <Link to="/todos">전체 보기 →</Link>
        </div>

        {recentTodos.length === 0 ? (
          <div className="dashboard-empty">
            <span>🌷</span>
            <h3>아직 등록된 할 일이 없어요.</h3>
            <p>새로운 할 일을 등록하고 시작해 보세요!</p>
            <Link to="/todos/new">첫 할 일 등록하기</Link>
          </div>
        ) : (
          <div className="recent-list">
            {recentTodos.map((todo) => (
              <Link
                to={`/todos/${todo.id}`}
                className="recent-item"
                key={todo.id}
              >
                <span className={
                  todo.completed
                    ? 'recent-status completed'
                    : 'recent-status'
                }>
                  {todo.completed ? '✓' : '○'}
                </span>

                <div className="recent-info">
                  <strong>{todo.title}</strong>
                  <small>
                    {todo.completed ? '완료' : '진행 중'}
                  </small>
                </div>

                <span className="recent-arrow">→</span>
              </Link>
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

export default Home
