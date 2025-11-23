import React, {useEffect, useState} from 'react';
export default function Employees({token}){
  const [list,setList] = useState([]);
  const [form,setForm] = useState({firstName:'', lastName:'', email:'', role:''});
  const base = 'http://localhost:4000';
  useEffect(()=>{ fetchList(); },[]);
  async function fetchList(){
    const res = await fetch(base+'/employees', {headers:{Authorization:'Bearer '+token}});
    setList(await res.json());
  }
  async function create(e){
    e.preventDefault();
    await fetch(base+'/employees', {method:'POST', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'}, body:JSON.stringify(form)});
    setForm({firstName:'', lastName:'', email:'', role:''});
    fetchList();
  }
  return (
    <div>
      <h3>Employees</h3>
      <form onSubmit={create}>
        <input placeholder="First" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})}/>
        <input placeholder="Last" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})}/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <input placeholder="Role" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}/>
        <button>Create</button>
      </form>
      <ul>
        {list.map(emp=>(
          <li key={emp.id}>{emp.firstName} {emp.lastName} ({emp.role}) - Teams: {emp.Teams ? emp.Teams.map(t=>t.name).join(', ') : ''}</li>
        ))}
      </ul>
    </div>
  );
}
