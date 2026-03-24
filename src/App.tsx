import { useState, useEffect } from 'react'
import './App.css'
import { supabase } from './supabase'

interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 从 Supabase 获取 todo 列表
  const fetchTodos = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('todos')
        .select('*')
      if (error) {
        throw error
      }
      setTodos(data || [])
    } catch (err) {
      setError('Error fetching todos')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // 组件挂载时获取 todo 列表
  useEffect(() => {
    fetchTodos()
  }, [])

  // 添加新 todo
  const addTodo = async () => {
    if (input.trim()) {
      setLoading(true)
      setError(null)
      try {
        const { data, error } = await supabase
          .from('todos')
          .insert({ text: input, completed: false })
          .select()
        if (error) {
          throw error
        }
        if (data && data[0]) {
          setTodos([...todos, data[0]])
          setInput('')
        }
      } catch (err) {
        setError('Error adding todo')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
  }

  // 切换 todo 状态
  const toggleTodo = async (id: number) => {
    const todo = todos.find(t => t.id === id)
    if (!todo) return

    setLoading(true)
    setError(null)
    try {
      const { data, error } = await supabase
        .from('todos')
        .update({ completed: !todo.completed })
        .eq('id', id)
        .select()
      if (error) {
        throw error
      }
      if (data && data[0]) {
        setTodos(todos.map(t => 
          t.id === id ? data[0] : t
        ))
      }
    } catch (err) {
      setError('Error updating todo')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // 删除 todo
  const deleteTodo = async (id: number) => {
    setLoading(true)
    setError(null)
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id)
      if (error) {
        throw error
      }
      setTodos(todos.filter(t => t.id !== id))
    } catch (err) {
      setError('Error deleting todo')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <h1>Todo List</h1>
      {error && <div className="error-message">{error}</div>}
      <div className="input-container">
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          disabled={loading}
        />
        <button onClick={addTodo} disabled={loading}>
          {loading ? 'Adding...' : 'Add'}
        </button>
      </div>
      <ul className="todo-list">
        {loading ? (
          <li className="loading">Loading todos...</li>
        ) : (
          todos.map(todo => (
            <li key={todo.id} className={todo.completed ? 'completed' : ''}>
              <input 
                type="checkbox" 
                checked={todo.completed} 
                onChange={() => toggleTodo(todo.id)}
                disabled={loading}
              />
              <span>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)} disabled={loading}>
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
      {!loading && todos.length === 0 && <p>No todos yet. Add one above!</p>}
    </div>
  )
}

export default App