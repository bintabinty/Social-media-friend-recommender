import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
export default function Register({setAccount,setProfile}){
 const [name,setName]=useState('');const [email,setEmail]=useState('');const navigate=useNavigate();
 return <form className="card p-4" onSubmit={e=>{e.preventDefault();if(!name.trim())return;setAccount({name:name.trim(),email:email.trim().toLowerCase()});setProfile(p=>({...p,name:name.trim()}));navigate('/login');}}><h2>Register demo account</h2><p className="text-secondary">Use sample details; stored only in this browser.</p><label htmlFor="regname">Name</label><input id="regname" className="form-control mb-3" required value={name} onChange={e=>setName(e.target.value)}/><label htmlFor="regemail">Email</label><input id="regemail" type="email" className="form-control mb-3" required value={email} onChange={e=>setEmail(e.target.value)}/><button className="btn btn-primary">Register</button></form>;
}
