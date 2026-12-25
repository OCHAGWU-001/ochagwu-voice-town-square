// Voice Town Square core logic (shared by web/Android/Windows shells via index.html).
function summarise(text){
  const s=String(text==null?'':text).replace(/\s+/g,' ').trim().split(/(?<=[.!?])\s+/)[0]||'';
  if(s.length<=90)return s;
  // Truncate on a word boundary so the summary never ends mid-word.
  const cut=s.slice(0,87);
  const lastSpace=cut.lastIndexOf(' ');
  return (lastSpace>40?cut.slice(0,lastSpace):cut)+'...';
}
// Voice notes are capped at 120s; only real finite numbers count
// (strings/booleans from form fields must not slip through coercion).
function validDuration(sec){return typeof sec==='number'&&Number.isFinite(sec)&&sec>0&&sec<=120;}
function filterChannel(posts,ch){
  if(!Array.isArray(posts))return [];
  const want=String(ch==null?'':ch).trim().toLowerCase();
  return posts.filter(p=>p&&(!want||String(p.channel==null?'':p.channel).trim().toLowerCase()===want));
}
if(typeof module!=='undefined')module.exports={filterChannel,summarise,validDuration};
