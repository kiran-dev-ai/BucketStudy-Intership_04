import { Component, OnInit } from '@angular/core';
import axios from 'axios';

const API = (window as any).__env?.API_URL || 'http://localhost:3000/api/users';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  users: any[] = [];
  form: any = { name: '', email: '', age: '', position: '' };
  loading = false;
  error: string | null = null;

  ngOnInit(){ this.fetchUsers(); }

  async fetchUsers(){
    this.loading = true; this.error = null;
    try{ const res = await axios.get(API); this.users = res.data.data || res.data; }
    catch(err:any){ this.error = err.message; }
    finally{ this.loading = false; }
  }

  async createUser(e:Event){
    e.preventDefault();
    try{
      await axios.post(API, { name: this.form.name, email: this.form.email, age: Number(this.form.age)||undefined, position: this.form.position });
      this.form = { name: '', email: '', age: '', position: '' };
      await this.fetchUsers();
    }catch(err:any){
      alert(err.response?.data?.error || JSON.stringify(err.response?.data) || err.message);
    }
  }

  async deleteUser(id:string){
    if(!confirm('Delete user?')) return;
    await axios.delete(`${API}/${id}`);
    await this.fetchUsers();
  }
}
