import {useState} from 'react';
import FriendCard from '../components/FriendCard';
import {recommend} from '../data/users';
export default function Friends({profile,requests,onRequest,onRespond}){
 const [search,setSearch]=useState('');
 const list=recommend(profile);
 const filtered=list.filter(u=>[u.name,u.location,u.profession,...u.interests].join(' ').toLowerCase().includes(search.toLowerCase()));
 return <><h2>Find friends</h2><p className="text-secondary">Discover people with shared interests and connections.</p>{list.filter(u=>requests[u.id]==='incoming').map(u=><div className="card p-3 mb-3" key={u.id}><strong>{u.name} sent you a friend request</strong><div className="mt-2"><button className="btn btn-success me-2" onClick={()=>onRespond(u,true)}>Accept</button><button className="btn btn-outline-danger" onClick={()=>onRespond(u,false)}>Reject</button></div></div>)}<input className="form-control mb-3" placeholder="Search name, location or interest" value={search} onChange={e=>setSearch(e.target.value)}/><div className="row g-3">{filtered.map(u=><div className="col-md-6" key={u.id}><FriendCard user={u} status={requests[u.id]} onRequest={onRequest}/></div>)}</div>{!filtered.length&&<p>No matching users.</p>}</>;
}
