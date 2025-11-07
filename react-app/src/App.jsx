import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/users'

export default function App(){
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ name: '', email: '', age: '', position: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchUsers = async () => {
    setLoading(true); setError(null)
    try{
      const res = await axios.get(API)
      setUsers(res.data.data || res.data)
    }catch(err){
      setError(err.message)
    }finally{ setLoading(false) }
  }

  useEffect(()=>{ fetchUsers() }, [])

  const createUser = async (e) => {
    e.preventDefault()
    try{
      await axios.post(API, { name: form.name, email: form.email, age: Number(form.age)||undefined, position: form.position })
      setForm({ name: '', email: '', age: '', position: '' })
      fetchUsers()
    }catch(err){
      alert(err.response?.data?.error || JSON.stringify(err.response?.data) || err.message)
    }
  }

  const deleteUser = async (id) => {
    if(!confirm('Delete user?')) return
    await axios.delete(`${API}/${id}`)
    fetchUsers()
  }

  return (<div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
    <h1>React — Users (Connected to REST API)</h1>
    <form onSubmit={createUser} style={{ marginBottom: 20 }}>
      <input placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
      <input placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
      <input placeholder='Age' value={form.age} onChange={e=>setForm({...form,age:e.target.value})} />
      <input placeholder='Position' value={form.position} onChange={e=>setForm({...form,position:e.target.value})} />
      <button type='submit'>Create</button>
    </form>
    {loading? <p>Loading...</p> : error? <p style={{color:'red'}}>{error}</p> : (
      <table border='1' cellPadding='8'>
        <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Position</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map(u=> (
            <tr key={u._id || u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.age ?? ''}</td>
              <td>{u.position}</td>
              <td><button onClick={()=>deleteUser(u._id || u.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>)
}
