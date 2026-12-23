
import { Routes, Route } from 'react-router-dom'
import './App.css'
import './lib/testSupabase'

import Header from './components/Header'
import { TodoProvider } from './hooks/TodoContext'

import Home from './pages/Home'
import Login from './pages/Login'
import TodoListPage from './pages/TodoListPage'
import TodoNew from './pages/TodoNew'
import TodoDetail from './pages/TodoDetail'
import TodoEdit from './pages/TodoEdit'
import NotFound from './pages/NotFound'


function App() {
  return (
    <TodoProvider>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/todos" element={<TodoListPage />} />
          <Route path="/todos/new" element={<TodoNew />} />
          <Route path="/todos/:id" element={<TodoDetail />} />
          <Route path="/todos/:id/edit" element={<TodoEdit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </TodoProvider>
  )
}

export default App
