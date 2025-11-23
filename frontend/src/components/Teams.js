import React, {useEffect, useState} from 'react';
export default function Teams({token}){
  const [list,setList] = useState([]);
  const [form,setForm] = useState({name:'', description:''});
  const base = 'http://localhost:4000';
  useEffect(()=>{ fetchList(); },[]);
  async function fetchList(){
    const res = await fetch(base+'/teams', {headers:{Authorization:'Bearer '+token}});
    setList(await res.json());
  }
  async function create(e){
    e.preventDefault();
    await fetch(base+'/teams', {method:'POST', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'}, body:JSON.stringify(form)});
    setForm({name:'', description:''});
    fetchList();
  }
  return (
    <div>
      <h3>Teams</h3>
      <form onSubmit={create}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <input placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})}/>
        <button>Create</button>
      </form>
      <ul>
        {list.map(t=>(
          <li key={t.id}>{t.name} - Members: {t.Employees ? t.Employees.map(e=>e.firstName).join(', ') : ''}</li>
        ))}
      </ul>
    </div>
  );
}
