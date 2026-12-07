export const initialProfile = {name:'Alex Thomas', location:'Kottayam', profession:'Developer', interests:['Python','Travel','Music'], friends:[10,11,12]};
export const users = [
 {id:1,name:'Anu Joseph',location:'Kottayam',profession:'Developer',interests:['Python','Music'],friends:[10,11]},
 {id:2,name:'Rahul Nair',location:'Kochi',profession:'Designer',interests:['Travel','Photography'],friends:[10]},
 {id:3,name:'Meera George',location:'Kottayam',profession:'Analyst',interests:['Python','Travel'],friends:[11,12]},
 {id:4,name:'Arjun Mathew',location:'Trivandrum',profession:'Developer',interests:['Music','Gaming'],friends:[12]},
 {id:5,name:'Diya Paul',location:'Kochi',profession:'Student',interests:['Reading','Music'],friends:[]}
];
export function recommend(profile) {
 return users.map(user => {
  const mutual = user.friends.filter(id => profile.friends.includes(id)).length;
  const common = user.interests.filter(i => profile.interests.some(p => p.toLowerCase() === i.toLowerCase())).length;
  const score = mutual*10 + common*5 + (user.location.toLowerCase()===profile.location.toLowerCase()?3:0) + (user.profession.toLowerCase()===profile.profession.toLowerCase()?2:0);
  return {...user, mutual, common, score};
 }).sort((a,b)=>b.score-a.score);
}
