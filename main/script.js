function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
document.getElementById('go').onclick = () => {
  const raw = document.getElementById('notes').value.trim();
  if(!raw) return toast('Paste notes');
  const lines = raw.split(/\n+/).map(l=>l.trim()).filter(Boolean);
  const decisions = lines.filter(l => /\b(decided|agreed|approved|will go with|chose|signed off)\b/i.test(l));
  const actions = lines.filter(l => /\b(will|needs to|must|todo|action|assigned|by friday|by monday|next week|owns?)\b/i.test(l));
  const others = lines.filter(l => !decisions.includes(l) && !actions.includes(l));
  const summary = others.slice(0,3).join(' ');
  let out = \MEETING MINUTES â€” \\n\n\;
  out += \SUMMARY\n\\n\n\;
  out += \KEY DECISIONS\n\\n\n\;
  out += \ACTION ITEMS\n\\n\n\;
  out += \OTHER DISCUSSION\n\\;
  document.getElementById('out').textContent = out;
  document.getElementById('copy').onclick = () => copy(out);
};