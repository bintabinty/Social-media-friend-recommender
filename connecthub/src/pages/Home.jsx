import {useState} from 'react';
import PostCard from '../components/PostCard';
export default function Home({profile,posts,setPosts}){
 const [message,setMessage]=useState('');
 function addPost(e){e.preventDefault();if(!message.trim())return;setPosts(old=>[{id:crypto.randomUUID(),author:profile.name,text:message.trim(),likes:0,liked:false,own:true},...old]);setMessage('');}
 function like(id){setPosts(old=>old.map(p=>p.id===id?{...p,liked:!p.liked,likes:p.likes+(p.liked?-1:1)}:p));}
 return <><h2>Welcome, {profile.name}</h2><p className="text-secondary">Share something with your community.</p><form className="card p-3 mb-4" onSubmit={addPost}><textarea className="form-control mb-3" placeholder="What's on your mind?" value={message} onChange={e=>setMessage(e.target.value)} required/><button className="btn btn-primary align-self-end">Publish post</button></form>{posts.map(p=><PostCard key={p.id} post={p} onLike={like} onDelete={id=>setPosts(old=>old.filter(p=>p.id!==id))}/>)}</>;
}
