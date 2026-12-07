import { NavLink } from 'react-router-dom';
export default function Sidebar(){
 const links=[['/','house','Home'],['/friends','people','Find friends'],['/profile','person','My profile'],['/notifications','bell','Notifications'],['/login','box-arrow-in-right','Login'],['/register','person-plus','Register']];
 return <aside className="card p-3"><div className="small text-secondary mb-2">MENU</div>{links.map(([to,icon,label])=><NavLink end={to==='/'} key={to} to={to} className={({isActive})=>'side-link '+(isActive?'selected':'')}><i className={'bi bi-'+icon+' me-2'}/>{label}</NavLink>)}</aside>;
}
