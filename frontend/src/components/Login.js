import React, {useState} from 'react';
export default function Login({onLogin}){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [orgName,setOrgName] = useState('');
  const [mode,setMode] = useState('login');
  const base = 'http://localhost:4000';
  async function submit(e){
    e.preventDefault();
    const url = mode==='login' ? base+'/auth/login' : base+'/auth/signup';
    const body = mode==='login' ? {email,password} : {email,password,orgName};
    const res = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
    const data = await res.json();
    if(data.token) onLogin(data.token);
    else if(data.userId) alert('Account created. Please login.');
    else alert(data.error || JSON.stringify(data));
  }
  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h3>{mode==='login'?'Login':'Sign up (Create org account)'}</h3>
      {mode==='signup' && <div><label>Org name:<input value={orgName} onChange={e=>setOrgName(e.target.value)}/></label></div>}
      <div><label>Email:<input value={email} onChange={e=>setEmail(e.target.value)}/></label></div>
      <div><label>Password:<input type="password" value={password} onChange={e=>setPassword(e.target.value)}/></label></div>
      <button type="submit">{mode==='login'?'Login':'Create account'}</button>
      <div style={{marginTop:10}}>
        <button type="button" onClick={()=>setMode(mode==='login'?'signup':'login')}>Switch to {mode==='login'?'Sign up':'Login'}</button>
      </div>
    </form>
  );
}
