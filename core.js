// Voice Town Square core logic (shared by web/Android/Windows shells via index.html).
function summarise(text){
  // Cap input length before regex work (very long pasted text must not
  // freeze the summariser); summary only needs the opening sentences.
  const capped=String(text==null?'':text).replace(/^\s+/,'').slice(0,10000);
  const parts=capped.replace(/\s+/g,' ').trim().split(/(?<=[.!?])\s+/);
  // A title/initial/abbreviation full stop is not a sentence end ("Dr. Bello…").
  let s=parts[0]||'';
  for(let i=1;i<parts.length&&((/(^|\s)(dr|mr|mrs|ms|prof|st|e\.g|i\.e)\.$/i.test(s))||/^[A-Z]\.$/.test(s)||/\.\.\.$/.test(s));i++)s+=' '+parts[i]; // ellipsis trails off, it does not end the sentence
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
