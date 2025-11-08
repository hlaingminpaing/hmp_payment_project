import React, { useState, useEffect } from 'react';

const API = process.env.REACT_APP_API || '';

function Login({onLogin}){
  const [email,setEmail]=useState('admin@cmw.local');
  const [password,setPassword]=useState('password');
  async function submit(e){ e.preventDefault();
    const res = await fetch(API + '/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password })});
    const j = await res.json();
    if(j.ok){ localStorage.setItem('cmw_token', j.token); onLogin(j.admin); } else alert('Login failed');
  }
  return <form onSubmit={submit}>
    <h3>Admin Login</h3>
    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email"/><br/>
    <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password"/><br/>
    <button>Login</button>
  </form>;
}

function PayForm(){
  const [wallets,setWallets]=useState([]);
  const [walletId,setWalletId]=useState('');
  const [email,setEmail]=useState('');
  const [transactionId,setTransactionId]=useState('');
  const [file,setFile]=useState(null);
  useEffect(()=>{ fetch(API + '/admin/wallets', { headers:{ Authorization: 'Bearer ' + localStorage.getItem('cmw_token') } }).then(r=>r.json()).then(j=>{ if(j.ok) setWallets(j.wallets); }).catch(()=>{}); },[]);
  async function submit(e){ e.preventDefault();
    const fd = new FormData();
    fd.append('user_email', email);
    fd.append('wallet_id', walletId);
    fd.append('transaction_id', transactionId);
    if(file) fd.append('proof', file);
    const res = await fetch(API + '/payments', { method:'POST', body: fd });
    const j = await res.json();
    if(j.ok) alert('Submitted'); else alert('Error');
  }
  return <div>
    <h3>Submit Payment Proof</h3>
    <form onSubmit={submit}>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your email" required/><br/>
      <select value={walletId} onChange={e=>setWalletId(e.target.value)} required>
        <option value="">-- select wallet --</option>
        {wallets.map(w=> <option value={w.id} key={w.id}>{w.display_name}</option>)}
      </select><br/>
      <input value={transactionId} onChange={e=>setTransactionId(e.target.value)} placeholder="Transaction ID" required/><br/>
      <input type="file" onChange={e=>setFile(e.target.files[0])}/><br/>
      <button>Submit</button>
    </form>
  </div>;
}

function AdminPanel({admin}){
  const [payments,setPayments]=useState([]);
  async function load(){
    const res = await fetch(API + '/payments');
    const j = await res.json();
    if(j.ok) setPayments(j.payments);
  }
  useEffect(()=>{ load(); },[]);
  async function setStatus(id, status){
    const token = localStorage.getItem('cmw_token');
    const res = await fetch(API + '/payments/' + id + '/status', { method:'PUT', headers:{ 'Content-Type':'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ status, admin_id: admin.id })});
    const j = await res.json(); if(j.ok) load();
  }
  return <div>
    <h3>Admin Dashboard</h3>
    <div>Welcome {admin.name || admin.email}</div>
    <button onClick={load}>Refresh</button>
    <table border="1" cellPadding="6">
      <thead><tr><th>ID</th><th>User</th><th>Wallet</th><th>Txn</th><th>Proof</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        {payments.map(p=> <tr key={p.id}><td>{p.id}</td><td>{p.user_email}</td><td>{p.Wallet? p.Wallet.display_name: ''}</td><td>{p.transaction_id}</td><td>{p.proof_image_url? <a href={p.proof_image_url} target="_blank" rel="noreferrer">view</a> : ''}</td><td>{p.status}</td><td>
          <button onClick={()=>setStatus(p.id,'approved')}>Approve</button>
          <button onClick={()=>setStatus(p.id,'rejected')}>Reject</button>
        </td></tr>)}
      </tbody>
    </table>
  </div>;
}

export default function App(){
  const [admin,setAdmin]=useState(null);
  useEffect(()=>{ const token = localStorage.getItem('cmw_token'); if(token){ fetch((process.env.REACT_APP_API||'') + '/admin/me', { headers:{ Authorization: 'Bearer ' + token } }).then(r=>r.json()).then(j=>{ if(j.ok) setAdmin(j.admin); else localStorage.removeItem('cmw_token'); }).catch(()=>{}); } },[]);
  if(admin) return <div><AdminPanel admin={admin} /><hr/><PayForm/></div>;
  return <div><Login onLogin={a=>setAdmin(a)} /><hr/><PayForm/></div>;
}
