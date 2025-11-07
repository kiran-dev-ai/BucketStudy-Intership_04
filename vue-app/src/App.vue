<template>
  <div style="padding:20px;font-family:Arial, sans-serif;">
    <h1>Vue — Users (Connected to REST API)</h1>
    <form @submit.prevent="createUser" style="margin-bottom:20px;">
      <input v-model="form.name" placeholder="Name" required />
      <input v-model="form.email" placeholder="Email" required />
      <input v-model="form.age" placeholder="Age" />
      <input v-model="form.position" placeholder="Position" />
      <button type="submit">Create</button>
    </form>

    <p v-if="loading">Loading...</p>
    <p v-if="error" style="color:red">{{ error }}</p>

    <table v-if="users.length" border="1" cellpadding="8">
      <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Position</th><th>Actions</th></tr></thead>
      <tbody>
        <tr v-for="u in users" :key="u._id || u.id">
          <td>{{ u.name }}</td>
          <td>{{ u.email }}</td>
          <td>{{ u.age }}</td>
          <td>{{ u.position }}</td>
          <td><button @click="deleteUser(u._id || u.id)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import axios from 'axios'
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/users'

export default {
  data(){ return { users: [], form: { name:'', email:'', age:'', position:'' }, loading:false, error:null } },
  async mounted(){ await this.fetchUsers() },
  methods:{
    async fetchUsers(){
      this.loading = true; this.error = null
      try{ const res = await axios.get(API); this.users = res.data.data || res.data }
      catch(err){ this.error = err.message }
      finally{ this.loading = false }
    },
    async createUser(){
      try{
        await axios.post(API, { name: this.form.name, email: this.form.email, age: Number(this.form.age)||undefined, position: this.form.position })
        this.form = { name:'', email:'', age:'', position:'' }
        await this.fetchUsers()
      }catch(err){ alert(err.response?.data?.error || JSON.stringify(err.response?.data) || err.message) }
    },
    async deleteUser(id){
      if(!confirm('Delete user?')) return
      await axios.delete(`${API}/${id}`)
      await this.fetchUsers()
    }
  }
}
</script>
