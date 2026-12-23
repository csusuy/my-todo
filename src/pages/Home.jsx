import { Link } from 'react-router-dom'
import { useTodoContext } from '../hooks/useTodoContext'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function Home() {
  const { todos, loading, error } = useTodoContext()

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length

  const remainingCount = todos.length - completedCount

  const progress =
    todos.length === 0
      ? 0
      : Math.round((completedCount / todos.length) * 100)

  const recentTodos = [...todos].slice(0, 5)

  return (
    <div className="dashboard">

      {/* 환영 영역 */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-label">
            MY DAILY PLANNER
          </span>

          <h1>오늘도 멋진 하루를 만들어 볼까요?</h1>

          <p>
            나의 할 일을 한눈에 확인하고 체계적으로 관리해 보세요.
          </p>
        </div>

        <Link to="/todos/new" className="dashboard-add-button">
          + 새로운 할 일
        </Link>
      </section>

      {/* 공통 로딩 및 오류 처리 */}
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <>
          {/* 통계 영역 */}
          <section className="dashboard-stats">
            <div className="stat-card">
              <span>전체 할 일</span>
              <strong>{todos.length}</strong>
              <small>등록된 전체 할 일</small>
            </div>

            <div className="stat-card">
              <span>완료한 할 일</span>
              <strong>{completedCount}</strong>
              <small>성공적으로 완료한 할 일</small>
            </div>

            <div className="stat-card">
              <span>남은 할 일</span>
              <strong>{remainingCount}</strong>
              <small>앞으로 해야 할 일</small>
            </div>
          </section>

          {/* 진행률 영역 */}
          <section className="dashboard-progress">
            <div className="progress-heading">
              <div>
                <h2>오늘의 진행 상황</h2>
                <p>나의 할 일 달성률을 확인해 보세요.</p>
              </div>

              <strong>{progress}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>

          {/* 최근 할 일 영역 */}
          <section className="dashboard-recent">
            <div className="recent-heading">
              <div>
                <h2>최근 할 일</h2>
                <p>최근 등록된 할 일을 확인해 보세요.</p>
              </div>

              <Link to="/todos">전체 보기 →</Link>
            </div>

            {recentTodos.length === 0 ? (
              <div className="dashboard-empty">
                <span>📝</span>
                <h3>아직 등록된 할 일이 없어요.</h3>
                <p>새로운 할 일을 등록해 보세요!</p>
                <Link to="/todos/new">할 일 등록하기</Link>
              </div>
            ) : (
              <div className="recent-list">
                {recentTodos.map((todo) => (
                  <Link
                    to={`/todos/${todo.id}`}
                    className="recent-item"
                    key={todo.id}
                  >
                    <span
                      className={`recent-status ${
                        todo.completed ? 'completed' : ''
                      }`}
                    >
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
        </>
      )}
    </div>
  )
}

export default Home