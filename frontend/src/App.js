import React, {useState} from 'react';
import Login from './components/Login';
import Employees from './components/Employees';
import Teams from './components/Teams';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('hrms_token') || '');
  const [view, setView] = useState('employees');
  if(!token) return <Login onLogin={(t)=>{ setToken(t); localStorage.setItem('hrms_token', t); }} />;
  return (
    <div style={{padding:20}}>
      <h2>HRMS Dashboard</h2>
      <div style={{marginBottom:10}}>
        <button onClick={()=>setView('employees')}>Employees</button>
        <button onClick={()=>setView('teams')}>Teams</button>
        <button onClick={()=>{
          localStorage.removeItem('hrms_token'); setToken('');
        }}>Logout</button>
      </div>
      {view==='employees' ? <Employees token={token}/> : <Teams token={token}/>}
    </div>
  );
}
