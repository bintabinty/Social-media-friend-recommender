import {useState,useEffect} from 'react';
import {Routes,Route,Link} from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Friends from './pages/Friends';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import Notifications from './pages/Notifications';
import {initialProfile,recommend} from './data/users';
function useSaved(key,initial){
 const [value,setValue]=useState(()=>{try{return JSON.parse(localStorage.getItem('connecthub-'+key))??initial;}catch{return initial;}});
 useEffect(()=>{localStorage.setItem('connecthub-'+key,JSON.stringify(value));},[key,value]);
 return [value,setValue];
}
export default function App(){
 const [profile,setProfile]=useSaved('profile',initialProfile);
 const [dark,setDark]=useSaved('dark',false);
 const [account,setAccount]=useSaved('account',null);
 const [requests,setRequests]=useSaved('requests',{4:'incoming'});
 const [notifications,setNotifications]=useSaved('notifications',[{id:'welcome',text:'Welcome to ConnectHub!'}]);
 const [posts,setPosts]=useSaved('posts',[{id:'sample',author:'Anu Joseph',text:'Excited to connect with fellow developers!',likes:4,liked:false,own:false}]);
 useEffect(()=>{document.documentElement.setAttribute('data-bs-theme',dark?'dark':'light');},[dark]);
 function notify(text){setNotifications(old=>[{id:crypto.randomUUID(),text},...old]);}
 function onRequest(user){const cancel=requests[user.id]==='sent';setRequests(old=>({...old,[user.id]:cancel?null:'sent'}));notify(cancel?'Cancelled request to '+user.name:'Sent request to '+user.name);}
 function onRespond(user,accept){setRequests(old=>({...old,[user.id]:accept?'accepted':null}));notify((accept?'Accepted':'Rejected')+' request from '+user.name);}
 return <><Navbar dark={dark} setDark={setDark} profile={profile}/><main className="container py-4"><div className="row g-4"><div className="col-lg-3"><Sidebar/></div><section className="col-lg-6"><Routes><Route path="/" element={<Home profile={profile} posts={posts} setPosts={setPosts}/>}/><Route path="/friends" element={<Friends profile={profile} requests={requests} onRequest={onRequest} onRespond={onRespond}/>}/><Route path="/profile" element={<Profile profile={profile} setProfile={setProfile}/>}/><Route path="/login" element={<Login account={account} setProfile={setProfile}/>}/><Route path="/register" element={<Register setAccount={setAccount} setProfile={setProfile}/>}/><Route path="/notifications" element={<Notifications notifications={notifications}/>}/><Route path="*" element={<p>Page not found. <Link to="/">Home</Link></p>}/></Routes></section><aside className="col-lg-3"><div className="card p-3"><h5>Suggested friends</h5>{recommend(profile).filter(u=>!requests[u.id]).slice(0,3).map(u=><div className="border-bottom py-3" key={u.id}><strong>{u.name}</strong><div className="small text-secondary">{u.mutual} mutual friends</div></div>)}<Link to="/friends" className="btn btn-outline-primary mt-3">View all</Link></div></aside></div></main><Footer/></>;
}
