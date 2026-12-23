import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h1>MY TODO</h1>

      <nav>
        <Link to="/">홈</Link>
        {' | '}
        <Link to="/todos">할 일 목록</Link>
        {' | '}
        <Link to="/todos/new">할 일 등록</Link>
        {' | '}
        <Link to="/login">로그인</Link>
      </nav>
    </header>
  )
}

export default Header
