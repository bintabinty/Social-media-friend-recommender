import {useState} from 'react';
export default function Profile({profile,setProfile}){
 const [draft,setDraft]=useState({...profile,interests:profile.interests.join(', ')});const [saved,setSaved]=useState(false);
 return <form className="card p-4" onSubmit={e=>{e.preventDefault();setProfile({...draft,interests:draft.interests.split(',').map(i=>i.trim()).filter(Boolean)});setSaved(true);}}><h2>Edit profile</h2>{['name','location','profession','interests'].map(field=><div className="mb-3" key={field}><label className="form-label text-capitalize" htmlFor={field}>{field}</label><input id={field} className="form-control" required={field==='name'} value={draft[field]} onChange={e=>{setSaved(false);setDraft({...draft,[field]:e.target.value});}}/></div>)}<small className="text-secondary mb-3">Separate interests using commas.</small><button className="btn btn-primary">Save profile</button>{saved&&<p className="text-success mt-3">Profile saved.</p>}</form>;
}
