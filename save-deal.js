/* Save this deal: sends the email and the numbers on this page, only when the visitor taps the button.
   LIVE: set to true the day the app is on the App Store. The box then hides itself. */
(function(){
var LIVE=false;
var f=document.getElementById('save');if(!f)return;
if(LIVE){f.style.display='none';return;}
var m=document.getElementById('svm');
var BASE='https://exwxkfnyvjivudmctiqb.supabase.co/rest/v1/';
var KEY='sb_publishable_1jSTkTXg-BQIAhulFOtn2g__F6I7O1_';
function post(t,b){return fetch(BASE+t,{method:'POST',headers:{'apikey':KEY,'Authorization':'Bearer '+KEY,'Content-Type':'application/json','Prefer':'return=minimal'},body:JSON.stringify(b)});}
function deal(){
var c=f.closest('.calc')||document,rows=[];
c.querySelectorAll('label[for]').forEach(function(l){
var i=document.getElementById(l.getAttribute('for'));if(!i||i.type==='email')return;
var n=l.firstChild&&l.firstChild.nodeType===3?l.firstChild.textContent:l.textContent;
rows.push([String(n).trim().slice(0,60),String(i.value).trim().slice(0,20)]);});
var tag=c.querySelector('.out .tag'),res=c.querySelector('#res'),math=c.querySelector('#math');
return {page:location.pathname.slice(0,60),inputs:rows.slice(0,10),label:tag?tag.textContent.trim().slice(0,40):'',result:res?res.textContent.trim().slice(0,60):'',math:math?math.textContent.trim().slice(0,240):''};}
f.addEventListener('submit',function(e){
e.preventDefault();var b=f.querySelector('button'),em=f.email.value.trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){m.textContent='Enter a valid email.';return;}
b.disabled=true;m.textContent='Saving...';
var src=('save:'+(location.pathname.replace(/^\/+|\.html$/g,'')||'home')).slice(0,60);
post('saved_deals',{email:em,source:src,deal:deal()})
.then(function(r){if(!r.ok)throw new Error('save');return post('waitlist',{email:em,source:src}).catch(function(){});})
.then(function(){f.classList.add('done');m.textContent='Saved. You will get one email from us, the day FlipMax is live.';})
.catch(function(){m.textContent='That did not go through. Try again.';b.disabled=false;});
});
})();
