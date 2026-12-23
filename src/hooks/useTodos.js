import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

function useTodos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 할 일 목록 조회
  const fetchTodos = useCallback(async () => {
    setLoading(true)
    setError(null)

    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setTodos(data || [])
    setLoading(false)
  }, [])

  // 최초 데이터 불러오기
  useEffect(() => {
    let isMounted = true

    async function loadTodos() {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false })

      if (!isMounted) return

      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      setTodos(data || [])
      setLoading(false)
    }

    loadTodos()

    return () => {
      isMounted = false
    }
  }, [])

  // 할 일 등록
  async function addTodo(title, content) {
    const { data, error } = await supabase
      .from('todos')
      .insert([
        {
          title,
          content,
          completed: false,
        },
      ])
      .select()
      .single()

    if (error) throw error

    setTodos((prevTodos) => [data, ...prevTodos])

    return data
  }

  // 할 일 삭제
  async function deleteTodo(id) {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)

    if (error) throw error

    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    )
  }

  // 완료 상태 변경
  async function toggleTodo(id) {
    const todo = todos.find((item) => item.id === id)

    if (!todo) return

    const { data, error } = await supabase
      .from('todos')
      .update({
        completed: !todo.completed,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    setTodos((prevTodos) =>
      prevTodos.map((item) =>
        item.id === id ? data : item
      )
    )
  }

  // 할 일 수정
  async function updateTodo(id, title, content) {
    const { data, error } = await supabase
      .from('todos')
      .update({
        title,
        content,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    setTodos((prevTodos) =>
      prevTodos.map((item) =>
        item.id === id ? data : item
      )
    )

    return data
  }

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodo,
  }
}

export default useTodos