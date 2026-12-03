var NAMES={th:"ไทย",lo:"ລາວ",zh:"中文"},LG="lo";
try{var sv=localStorage.getItem("lg");if(sv&&NAMES[sv])LG=sv}catch(e){}
function waLink(text){return(typeof WA_NUM!=="undefined"&&WA_NUM)?"https://wa.me/"+WA_NUM+(text?"?text="+encodeURIComponent(text):""):WA}
function pickL(o){return o[LG]||o.th}
function langBoxes(onChange){document.querySelectorAll(".lang").forEach(function(box){box.innerHTML="";
 Object.keys(NAMES).forEach(function(l){var b=document.createElement("button");b.textContent=NAMES[l];b.setAttribute("aria-pressed",l==LG);
  b.onclick=function(){LG=l;try{localStorage.setItem("lg",l)}catch(e){}onChange()};box.appendChild(b)})})}
function floaters(list){var f=document.getElementById("fl");if(!f)return;f.innerHTML="";
 for(var i=0;i<16;i++){var s=document.createElement("span");s.textContent=list[i%list.length];
  s.style.cssText="left:"+Math.round(Math.random()*96)+"%;font-size:"+(22+Math.round(Math.random()*24))+"px;animation-duration:"+(13+Math.round(Math.random()*12))+"s;animation-delay:-"+Math.round(Math.random()*20)+"s";f.appendChild(s)}}
