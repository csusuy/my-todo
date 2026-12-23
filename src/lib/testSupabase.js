
import { supabase } from './supabase'

async function testSupabase() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')

  if (error) {
    console.error('Supabase 연결 실패:', error.message)
    return
  }

  console.log('Supabase 연결 성공!')
  console.log('현재 할 일 데이터:', data)
}

testSupabase()
