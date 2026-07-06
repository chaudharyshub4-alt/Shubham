const g=document.getElementById('grid');
const msg=document.getElementById('msg');
const next=document.getElementById('next');
let target=1;
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function build(){
 target=1; next.textContent=1; msg.textContent='';
 g.innerHTML='';
 let nums=shuffle([1,2,3,4,5,6,7,8,9]);
 nums.forEach(n=>{
  let d=document.createElement('div');
  d.className='cell'; d.textContent=n;
  d.onclick=()=>{
    if(+d.textContent===target){
      d.classList.add('done');
      d.onclick=null;
      target++;
      next.textContent=target<=9?target:'Done!';
      if(target===10) msg.textContent='🎉 Puzzle Solved!';
    }else{
      msg.textContent='❌ Wrong number. Find '+target;
    }
  };
  g.appendChild(d);
 });
}
document.getElementById('shuffle').onclick=build;
build();