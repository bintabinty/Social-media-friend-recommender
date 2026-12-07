import { Link } from 'react-router-dom';
export default function Navbar({dark,setDark,profile}) {
 return <nav className="navbar border-bottom sticky-top bg-body"><div className="container gap-2"><Link className="navbar-brand fw-bold text-primary" to="/"><i className="bi bi-people-fill me-2"/>ConnectHub</Link><div className="d-flex flex-wrap gap-2 align-items-center"><Link to="/notifications" className="btn btn-outline-secondary" aria-label="Notifications"><i className="bi bi-bell"/></Link><button className="btn btn-outline-secondary" onClick={()=>setDark(!dark)} aria-label="Toggle theme"><i className={dark?'bi bi-sun':'bi bi-moon'}/></button><Link to="/profile" className="btn btn-primary">{profile.name}</Link></div></div></nav>;
}
