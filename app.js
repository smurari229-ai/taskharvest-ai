const KEY='taskharvest.tasks.v1';
const $=id=>document.getElementById(id);
let tasks=load();
function load(){try{const value=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(value)?value:[]}catch{return []}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(tasks));render()}catch{alert('Could not save in this browser. Check available storage.')}}
function money(n){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(Number(n)||0)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
 const paid=tasks.filter(t=>t.status==='Paid').reduce((a,t)=>a+(Number(t.reward)||0),0);
 const pending=tasks.filter(t=>['Queued','In progress','Submitted','Approved'].includes(t.status)).reduce((a,t)=>a+(Number(t.reward)||0),0);
 $('approved').textContent=money(paid);$('pending').textContent=money(pending);$('count').textContent=tasks.length;
 const filter=$('filter').value;const shown=tasks.filter(t=>filter==='all'||t.status===filter);
 $('tasks').innerHTML=shown.length?shown.map(t=>`<article class="task"><div class="tasktop"><div><h3>${esc(t.title)}</h3><div class="meta">${esc(t.source)} · ${new Date(t.created).toLocaleString()}</div>${t.url?`<a class="meta link" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open task source ↗</a>`:''}</div><div class="reward">${money(t.reward)}</div></div><span class="pill">${esc(t.status)} · terms ${t.terms?'checked':'not checked'}</span><div class="controls"><select aria-label="Update task status" data-status="${esc(t.id)}">${['Queued','In progress','Submitted','Approved','Rejected','Paid'].map(s=>`<option ${t.status===s?'selected':''}>${s}</option>`).join('')}</select><button data-delete="${esc(t.id)}" type="button">Delete</button></div></article>`).join(''):'<div class="empty">No tasks in this view.</div>';
}
$('taskForm').addEventListener('submit',e=>{e.preventDefault();const reward=Number($('reward').value);if(!Number.isFinite(reward)||reward<0)return alert('Enter a valid reward.');tasks.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title:$('title').value.trim(),source:$('source').value.trim(),reward,url:$('url').value.trim(),terms:$('terms').value==='yes',status:'Queued',created:new Date().toISOString()});e.target.reset();save()});
$('tasks').addEventListener('change',e=>{const id=e.target.dataset.status;if(!id)return;const t=tasks.find(x=>x.id===id);if(!t)return;const next=e.target.value;if(next==='Paid'&&t.status!=='Approved'&&!confirm('This task is not marked Approved. Mark as Paid anyway? Only do this if payment actually arrived.')){render();return}if(next==='Paid'&&!confirm('Confirm that the platform actually paid you for this task?')){render();return}if(next==='Approved'&&!confirm('Confirm that the platform accepted your submission?')){render();return}t.status=next;save()});
$('tasks').addEventListener('click',e=>{const id=e.target.dataset.delete;if(!id)return;if(confirm('Delete this task record?')){tasks=tasks.filter(t=>t.id!==id);save()}});
$('filter').addEventListener('change',render);
render();