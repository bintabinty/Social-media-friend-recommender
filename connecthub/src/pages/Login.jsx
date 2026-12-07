import {useState} from 'react';
import {useNavigate,Link} from 'react-router-dom';
export default function Login({account,setProfile}){
 const [email,setEmail]=useState('');const [error,setError]=useState('');const navigate=useNavigate();
 return <form className="card p-4" onSubmit={e=>{e.preventDefault();if(!account||account.email!==email.trim().toLowerCase()){setError('Register this email first.');return;}setProfile(p=>({...p,name:account.name}));navigate('/');}}><h2>Demo login</h2><p className="text-secondary">Local demo only. No password or secure authentication.</p><label htmlFor="email">Email</label><input id="email" type="email" className="form-control my-2" required value={email} onChange={e=>setEmail(e.target.value)}/><button className="btn btn-primary">Continue</button>{error&&<p className="text-danger mt-2">{error}</p>}<Link className="mt-3" to="/register">Create a demo account</Link></form>;
}
