export function matches(h, {q="",category="",cost="",place="",purpose=""}={}) {
 const query=q.trim().toLowerCase();
 return (!query || [h.name,h.description,h.tools].join(" ").toLowerCase().includes(query)) &&
 (!category || h.category===category) && (!cost || h.cost===cost) &&
 (!place || h.place===place || h.place==="both") && (!purpose || h.purposes.includes(purpose));
}
export function compareIds(ids, hobbies){return [...new Set(ids)].filter(id=>hobbies.some(h=>h.id===id)).slice(0,3);}
