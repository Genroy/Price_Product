var UI={
th:{title:"ผลไม้เสนอ By เพ็ญลักษณ์ Penluck",home:"← หน้าแรก",h1:"ผลไม้เสนอ",tagline:"ผลไม้คัดสรร เห็นภาพจริงทุกกล่อง",n:" รายการ",see:"ดูสินค้า ↓",share:"🔗 แชร์",cats:["ทั้งหมด","🍇 องุ่น","🍎 แอปเปิ้ล","🍊 ส้ม & เลม่อน","🍐 สาลี่ & มันหวาน"],ph:"ค้นหาผลไม้…",none:"ไม่พบสินค้าที่ค้นหา",pick:"＋ เลือก",picked:"✓ เลือกแล้ว",askNow:"💬 ถามเลย",list:"รายการที่สนใจ",view:"ดูรายการ",send:"ส่งทาง WhatsApp",clear:"ล้างรายการ",empty:"ยังไม่ได้เลือกสินค้า",hint:"WhatsApp จะเปิดพร้อมข้อความที่เลือกไว้ แค่แตะปุ่มส่งอีกครั้งเดียว",copiedMsg:"คัดลอกข้อความแล้ว วางในแชทได้เลย",head:"สวัสดี สนใจสินค้าดังนี้ รบกวนแจ้งราคาด้วย:",copied:"คัดลอกลิงก์แล้ว",upd:"อัปเดตล่าสุด ",f1:"สนใจสินค้า สอบถามราคาและรายละเอียด ติดต่อเพ็ญลักษณ์ได้เลย",f2:"สแกน QR หรือกดปุ่มเพื่อแชท WhatsApp",chat:"💬 แชท WhatsApp",loc:"th-TH",img:"ภาพที่ "},
lo:{title:"ໝາກໄມ້ນຳສະເໜີ By เพ็ญลักษณ์ Penluck",home:"← ໜ້າຫຼັກ",h1:"ໝາກໄມ້ນຳສະເໜີ",tagline:"ໝາກໄມ້ຄັດສັນ ເຫັນຮູບຈິງທຸກກ່ອງ",n:" ລາຍການ",see:"ເບິ່ງສິນຄ້າ ↓",share:"🔗 ແບ່ງປັນ",cats:["ທັງໝົດ","🍇 ອະງຸ່ນ","🍎 ແອັບເປິ້ນ","🍊 ໝາກກ້ຽງ & ເລມ່ອນ","🍐 ໝາກແພ & ມັນຫວານ"],ph:"ຄົ້ນຫາໝາກໄມ້…",none:"ບໍ່ພົບສິນຄ້າທີ່ຄົ້ນຫາ",pick:"＋ ເລືອກ",picked:"✓ ເລືອກແລ້ວ",askNow:"💬 ຖາມເລີຍ",list:"ລາຍການທີ່ສົນໃຈ",view:"ເບິ່ງລາຍການ",send:"ສົ່ງທາງ WhatsApp",clear:"ລ້າງລາຍການ",empty:"ຍັງບໍ່ໄດ້ເລືອກສິນຄ້າ",hint:"WhatsApp ຈະເປີດພ້ອມຂໍ້ຄວາມທີ່ເລືອກໄວ້ ພຽງແຕະປຸ່ມສົ່ງອີກຄັ້ງດຽວ",copiedMsg:"ສຳເນົາຂໍ້ຄວາມແລ້ວ ວາງໃນແຊັດໄດ້ເລີຍ",head:"ສະບາຍດີ ສົນໃຈສິນຄ້າດັ່ງນີ້ ກະລຸນາແຈ້ງລາຄາແດ່:",copied:"ສຳເນົາລິ້ງແລ້ວ",upd:"ອັບເດດຫຼ້າສຸດ ",f1:"ສົນໃຈສິນຄ້າ ສອບຖາມລາຄາ ແລະ ລາຍລະອຽດ ຕິດຕໍ່ Penluck ໄດ້ເລີຍ",f2:"ສະແກນ QR ຫຼື ກົດປຸ່ມເພື່ອແຊັດ WhatsApp",chat:"💬 ແຊັດ WhatsApp",loc:"lo-LA-u-ca-gregory",img:"ຮູບທີ "},
zh:{title:"水果推荐 By เพ็ญลักษณ์ Penluck",home:"← 返回首页",h1:"水果推荐",tagline:"精选水果，每箱实拍",n:" 款",see:"查看商品 ↓",share:"🔗 分享",cats:["全部","🍇 葡萄","🍎 苹果","🍊 柑橘 & 柠檬","🍐 梨 & 红薯"],ph:"搜索水果…",none:"没有找到相关商品",pick:"＋ 选择",picked:"✓ 已选",askNow:"💬 立即咨询",list:"感兴趣的商品",view:"查看清单",send:"通过 WhatsApp 发送",clear:"清空清单",empty:"还没有选择商品",hint:"WhatsApp 会带着所选内容打开，只需再点一下发送",copiedMsg:"消息已复制，可直接粘贴到聊天中",head:"您好，我对以下商品感兴趣，请告知价格：",copied:"链接已复制",upd:"最近更新 ",f1:"对商品感兴趣？欢迎联系 Penluck 咨询价格和详情",f2:"扫描二维码或点击按钮，通过 WhatsApp 聊天",chat:"💬 WhatsApp 聊天",loc:"zh-CN",img:"图 "}};
var CK=["all","grape","apple","citrus","other"],CAT="all",Q="",SEL=[],secs=[];
var LITE=/(^|\s)lite(\s|$)/.test(document.documentElement.className);
function $(id){return document.getElementById(id)}
var chs=$("chs"),chips=$("chips"),sheet=$("sheet"),cbar=$("cbar"),lb=$("lb");
function rgba(h,a){var n=parseInt(h.slice(1),16);return"rgba("+(n>>16)+","+(n>>8&255)+","+(n&255)+","+a+")"}
function tr(p){var t=p[LG]||{},d=p.th;return[t.name||d.name,t.sub||d.sub||"",t.specs||d.specs||[],t.badge!=null?t.badge:(d.badge||"")]}
function line(i){var t=tr(PRODUCTS[i]);return"#"+(i+1)+" "+t[0]+" ("+t[1]+(t[2].length?", "+t[2].join(", "):"")+")"}
function pad(n){return n<10?"0"+n:""+n}
function toast(s){var e=$("toast");e.textContent=s;e.className="toast on";clearTimeout(toast.t);toast.t=setTimeout(function(){e.className="toast"},2400)}
function copy(s){function fb(){var a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";a.setAttribute("readonly","");document.body.appendChild(a);a.select();try{a.setSelectionRange(0,99999)}catch(e){}try{document.execCommand("copy")}catch(e){}a.parentNode.removeChild(a)}
 try{navigator.clipboard.writeText(s).catch(fb)}catch(e){fb()}}
function share(){if(navigator.share){navigator.share({title:UI[LG].title,url:location.href}).catch(function(){})}else{copy(location.href);toast(UI[LG].copied)}}
function load(im){var u=im.getAttribute("data-src");if(u){im.src=u;im.removeAttribute("data-src")}}
var HIO=("IntersectionObserver"in window);
var lazy=HIO?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target.querySelector("img"));lazy.unobserve(e.target)}})},{rootMargin:"300px 0px"}):null;
var reveal=(HIO&&!LITE)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.className+=" in";reveal.unobserve(e.target)}})},{threshold:.12}):null;
function pickB(b,on){b.className="pick"+(on?" on":"");b.textContent=on?UI[LG].picked:UI[LG].pick}
function toggle(i){var k=SEL.indexOf(i);if(k<0)SEL.push(i);else SEL.splice(k,1);pickB(secs[i].querySelector(".pick"),SEL.indexOf(i)>-1);if(!SEL.length)sheet.className="sheet";cartR()}
function build(){
 PRODUCTS.forEach(function(p,i){
  var s=document.createElement("section");s.className="ch"+(reveal?" rv":"");s.dataset.cat=p.cat;s.id="p"+(i+1);
  s.style.setProperty("--c",p.color);s.style.setProperty("--cg",rgba(p.color,.45));
  var sl="",dt="";p.images.forEach(function(u,k){sl+='<img alt="" decoding="async" data-src="'+u+'">';dt+='<button class="dot"'+(k?"":' aria-current="true"')+"></button>"});
  s.innerHTML='<div class="cin"><div class="mw"><div class="fr"><div class="trk">'+sl+'</div><span class="bd"></span></div>'+(p.images.length>1?'<div class="dots">'+dt+"</div>":"")+'</div><div class="tx"><span class="no">No.'+pad(i+1)+'</span><h2></h2><p class="sub"></p><div class="specs"></div><div class="acts"><button class="pick"></button><a class="ask" target="_blank" rel="noopener"></a></div></div></div>';
  var trk=s.querySelector(".trk"),dots=s.querySelectorAll(".dot"),cur=0;
  function more(){var im=trk.querySelectorAll("img");for(var k=0;k<im.length;k++)load(im[k])}
  function mark(){for(var k=0;k<dots.length;k++){if(k==cur)dots[k].setAttribute("aria-current","true");else dots[k].removeAttribute("aria-current")}}
  s.querySelector(".fr").addEventListener("touchstart",more,{passive:true});s.querySelector(".fr").addEventListener("mouseenter",more);
  trk.addEventListener("scroll",function(){more();var k=Math.round(trk.scrollLeft/trk.clientWidth);if(k!=cur){cur=k;mark()}},{passive:true});
  for(var k=0;k<dots.length;k++)(function(k){dots[k].onclick=function(){more();trk.scrollLeft=k*trk.clientWidth;cur=k;mark()}})(k);
  trk.onclick=function(){var im=trk.querySelectorAll("img")[cur];if(im&&im.src){lb.querySelector("img").src=im.src;lb.className="lb on"}};
  s.querySelector(".pick").onclick=function(){toggle(i)};
  chs.appendChild(s);secs.push(s);
  if(lazy)lazy.observe(s);else more();
  if(reveal)reveal.observe(s)})}
function applyLang(){
 var u=UI[LG];document.documentElement.lang=LG=="zh"?"zh-CN":LG;document.title=u.title;
 document.querySelectorAll("[data-t]").forEach(function(e){e.innerHTML=u[e.dataset.t]});
 $("cnt").textContent="🍎 "+PRODUCTS.length+u.n;$("q").placeholder=u.ph;
 var d=UPDATED;try{d=new Date(UPDATED+"T00:00:00").toLocaleDateString(u.loc,{day:"numeric",month:"long",year:"numeric"})}catch(e){}
 $("upd").textContent=u.upd+d;
 $("cta").innerHTML='<a class="btn" target="_blank" rel="noopener" href="'+waLink()+'">'+u.chat+"</a>";$("fab").href=waLink();
 var cs=chips.children;for(var k=0;k<cs.length;k++)cs[k].textContent=u.cats[k];
 PRODUCTS.forEach(function(p,i){var t=tr(p),s=secs[i],sp="";
  s.querySelector("h2").textContent=t[0];s.querySelector(".sub").textContent=t[1];
  t[2].forEach(function(x){sp+="<span>"+x+"</span>"});s.querySelector(".specs").innerHTML=sp;
  s.querySelector(".bd").textContent=t[3];var im=s.querySelectorAll("img");for(var k=0;k<im.length;k++)im[k].alt=t[0];
  var a=s.querySelector(".ask");a.textContent=u.askNow;a.href=waLink(u.head+"\n"+line(i));
  s.dataset.q=(t[0]+" "+t[1]+" "+t[2].join(" ")).toLowerCase();pickB(s.querySelector(".pick"),SEL.indexOf(i)>-1)});
 langBoxes(function(){applyLang()});cartR();applyFilter()}
function applyFilter(){var n=0;secs.forEach(function(s){var ok=(CAT=="all"||s.dataset.cat==CAT)&&(!Q||s.dataset.q.indexOf(Q)>-1);s.hidden=!ok;if(ok){s.className=s.className.replace(/\s?alt\b/g,"")+(n%2?" alt":"");n++}});$("none").hidden=n>0}
function msg(){return UI[LG].head+"\n"+SEL.map(line).join("\n")}
function cartR(){var u=UI[LG];
 cbar.className="cbar"+(SEL.length?" on":"");cbar.children[0].textContent=u.list+" ("+SEL.length+")";cbar.children[1].textContent=u.view;
 sheet.querySelector("h3").textContent=u.list;sheet.querySelector(".send").textContent=u.send;sheet.querySelector(".clr").textContent=u.clear;sheet.querySelector(".hint").textContent=WA_NUM?u.hint:"";
 var ul=sheet.querySelector("ul");ul.innerHTML=SEL.length?"":"<li>"+u.empty+"</li>";
 SEL.forEach(function(i){var t=tr(PRODUCTS[i]),li=document.createElement("li");li.innerHTML="<span>#"+(i+1)+" "+t[0]+" <small>"+t[1]+"</small></span>";var x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","Remove");x.onclick=function(){toggle(i)};li.appendChild(x);ul.appendChild(li)})}
function send(){var m=msg();if(WA_NUM){window.open("https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(m),"_blank")}else{copy(m);toast(UI[LG].copiedMsg);window.open(waLink(),"_blank")}}
build();
CK.forEach(function(c,k){var b=document.createElement("button");b.className="chip";b.setAttribute("aria-pressed",k==0);
 b.onclick=function(){CAT=c;var x=chips.children;for(var j=0;j<x.length;j++)x[j].setAttribute("aria-pressed",j==k);applyFilter()};chips.appendChild(b)});
var hs=$("hs");[0,2,5].forEach(function(i){var im=new Image();im.alt="";im.src=PRODUCTS[i].thumb||PRODUCTS[i].images[0];hs.appendChild(im)});
$("q").oninput=function(){Q=this.value.replace(/^\s+|\s+$/g,"").toLowerCase();applyFilter()};
cbar.onclick=function(){sheet.className="sheet on"};
sheet.onclick=function(e){if(e.target===sheet)sheet.className="sheet"};
sheet.querySelector(".cls").onclick=function(){sheet.className="sheet"};
sheet.querySelector(".clr").onclick=function(){var l=SEL.slice();SEL=[];l.forEach(function(i){pickB(secs[i].querySelector(".pick"),false)});sheet.className="sheet";cartR()};
sheet.querySelector(".send").onclick=send;
lb.onclick=function(){lb.className="lb"};
document.addEventListener("keydown",function(e){if(e.key==="Escape"){lb.className="lb";sheet.className="sheet"}});
if(!LITE){var ht=$("ht"),pg=$("pg"),tk=false;
 var onS=function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var y=window.pageYOffset||0,vh=window.innerHeight,p=Math.min(1,y/(vh*.9)),d=document.documentElement.scrollHeight-vh;
  hs.style.transform="translateY("+(-p*34)+"px) scale("+(1+p*.18)+")";ht.style.opacity=1-p*.75;pg.style.transform="scaleX("+(d>0?Math.min(1,y/d):0)+")"})};
 window.addEventListener("scroll",onS,{passive:true});onS()}
applyLang();
