function summarise(text){const s=String(text).trim().split(/(?<=[.!?])\s+/)[0]||'';return s.length>90?s.slice(0,87)+'...':s;}
function validDuration(sec){return sec>0&&sec<=120;}
function filterChannel(posts,ch){return posts.filter(p=>!ch||p.channel===ch);}
if(typeof module!=='undefined')module.exports={filterChannel,summarise,validDuration};
