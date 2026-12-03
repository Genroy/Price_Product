var UI={
th:{tag:"🍎 ผลไม้คัดสรร · {n} รายการ",h1:"<span>ผลไม้</span>เสนอ",lead:"องุ่น แอปเปิ้ล ส้ม เลม่อน สาลี่ และมันหวานญี่ปุ่น เลื่อนดูภาพจริงของแต่ละกล่องได้เลย",all:"ดูสินค้าทั้งหมด ↓",sech:"เลือกผลไม้ที่ใช่ 🧺",secp:"แตะรูปเพื่อดูภาพใหญ่ · แตะภาพเล็กเพื่อดูมุมอื่น",fh:"🍇 ผลไม้เสนอ By เพ็ญลักษณ์ Penluck",f1:"สนใจสินค้า สอบถามราคาและรายละเอียด ติดต่อเพ็ญลักษณ์ได้เลย",f2:"สแกน QR หรือกดปุ่มเพื่อแชท WhatsApp",chat:"💬 แชท WhatsApp",ask:"💬 สอบถาม / สั่งซื้อ",img:"ภาพที่ ",title:"ผลไม้เสนอ By เพ็ญลักษณ์ Penluck",cats:["ทั้งหมด","🍇 องุ่น","🍎 แอปเปิ้ล","🍊 ส้ม & เลม่อน","🍐 สาลี่ & มันหวาน"]},
lo:{tag:"🍎 ໝາກໄມ້ຄັດສັນ · {n} ລາຍການ",h1:"<span>ໝາກໄມ້</span>ນຳສະເໜີ",lead:"ອະງຸ່ນ ແອັບເປິ້ນ ໝາກກ້ຽງ ເລມ່ອນ ໝາກແພ ແລະ ມັນຫວານຍີ່ປຸ່ນ ເລື່ອນເບິ່ງຮູບຈິງຂອງແຕ່ລະກ່ອງໄດ້ເລີຍ",all:"ເບິ່ງສິນຄ້າທັງໝົດ ↓",sech:"ເລືອກໝາກໄມ້ທີ່ຖືກໃຈ 🧺",secp:"ແຕະຮູບເພື່ອເບິ່ງຮູບໃຫຍ່ · ແຕະຮູບນ້ອຍເພື່ອເບິ່ງມຸມອື່ນ",fh:"🍇 ໝາກໄມ້ນຳສະເໜີ By เพ็ญลักษณ์ Penluck",f1:"ສົນໃຈສິນຄ້າ ສອບຖາມລາຄາ ແລະ ລາຍລະອຽດ ຕິດຕໍ່ Penluck ໄດ້ເລີຍ",f2:"ສະແກນ QR ຫຼື ກົດປຸ່ມເພື່ອແຊັດ WhatsApp",chat:"💬 ແຊັດ WhatsApp",ask:"💬 ສອບຖາມ / ສັ່ງຊື້",img:"ຮູບທີ ",title:"ໝາກໄມ້ນຳສະເໜີ By เพ็ญลักษณ์ Penluck",cats:["ທັງໝົດ","🍇 ອະງຸ່ນ","🍎 ແອັບເປິ້ນ","🍊 ໝາກກ້ຽງ & ເລມ່ອນ","🍐 ໝາກແພ & ມັນຫວານ"]},
zh:{tag:"🍎 精选水果 · 共 {n} 款",h1:"<span>水果</span>推荐",lead:"葡萄、苹果、橙子、柠檬、蜜梨和日本红薯，向下滑动即可查看每箱实拍图",all:"查看全部商品 ↓",sech:"挑选你喜欢的水果 🧺",secp:"点击图片查看大图 · 点击小图切换角度",fh:"🍇 水果推荐 By เพ็ญลักษณ์ Penluck",f1:"对商品感兴趣？欢迎联系 Penluck 咨询价格和详情",f2:"扫描二维码或点击按钮，通过 WhatsApp 聊天",chat:"💬 WhatsApp 聊天",ask:"💬 咨询 / 下单",img:"图 ",title:"水果推荐 By เพ็ญลักษณ์ Penluck",cats:["全部","🍇 葡萄","🍎 苹果","🍊 柑橘 & 柠檬","🍐 梨 & 红薯"]}};
var WAL=WA_NUM?"https://wa.me/"+WA_NUM:WA;
var UX={
th:{share:"🔗 แชร์",copied:"คัดลอกลิงก์แล้ว",pick:"＋ เลือก",picked:"✓ เลือกแล้ว",askNow:"💬 ถามเลย",ph:"ค้นหาผลไม้…",none:"ไม่พบสินค้าที่ค้นหา",list:"รายการที่สนใจ",view:"ดูรายการ",send:"ส่งทาง WhatsApp",clear:"ล้างรายการ",empty:"ยังไม่ได้เลือกสินค้า",copiedMsg:"คัดลอกข้อความแล้ว วางในแชทได้เลย",head:"สวัสดี สนใจสินค้าดังนี้ รบกวนแจ้งราคาด้วย:",hint:"WhatsApp จะเปิดพร้อมข้อความที่เลือกไว้ แค่แตะปุ่มส่งอีกครั้งเดียว",home:"← หน้าแรก",upd:"อัปเดตล่าสุด ",loc:"th-TH"},
lo:{share:"🔗 ແບ່ງປັນ",copied:"ສຳເນົາລິ້ງແລ້ວ",pick:"＋ ເລືອກ",picked:"✓ ເລືອກແລ້ວ",askNow:"💬 ຖາມເລີຍ",ph:"ຄົ້ນຫາໝາກໄມ້…",none:"ບໍ່ພົບສິນຄ້າທີ່ຄົ້ນຫາ",list:"ລາຍການທີ່ສົນໃຈ",view:"ເບິ່ງລາຍການ",send:"ສົ່ງທາງ WhatsApp",clear:"ລ້າງລາຍການ",empty:"ຍັງບໍ່ໄດ້ເລືອກສິນຄ້າ",copiedMsg:"ສຳເນົາຂໍ້ຄວາມແລ້ວ ວາງໃນແຊັດໄດ້ເລີຍ",head:"ສະບາຍດີ ສົນໃຈສິນຄ້າດັ່ງນີ້ ກະລຸນາແຈ້ງລາຄາແດ່:",hint:"WhatsApp ຈະເປີດພ້ອມຂໍ້ຄວາມທີ່ເລືອກໄວ້ ພຽງແຕະປຸ່ມສົ່ງອີກຄັ້ງດຽວ",home:"← ໜ້າຫຼັກ",upd:"ອັບເດດຫຼ້າສຸດ ",loc:"lo-LA-u-ca-gregory"},
zh:{share:"🔗 分享",copied:"链接已复制",pick:"＋ 选择",picked:"✓ 已选",askNow:"💬 立即咨询",ph:"搜索水果…",none:"没有找到相关商品",list:"感兴趣的商品",view:"查看清单",send:"通过 WhatsApp 发送",clear:"清空清单",empty:"还没有选择商品",copiedMsg:"消息已复制，可直接粘贴到聊天中",head:"您好，我对以下商品感兴趣，请告知价格：",hint:"WhatsApp 会带着所选内容打开，只需再点一下发送",home:"← 返回首页",upd:"最近更新 ",loc:"zh-CN"}};
Object.keys(UX).forEach(function(l){for(var k in UX[l])UI[l][k]=UX[l][k]});
var NAMES={th:"ไทย",lo:"ລາວ",zh:"中文"},LG="lo",CAT="all",Q="",SEL=[],first=true;
try{var sv=localStorage.getItem("lg");if(sv&&UI[sv])LG=sv}catch(e){}
var CK=["all","grape","apple","citrus","other"];
var grid=document.getElementById("grid"),lb=document.getElementById("lb"),chips=document.getElementById("chips"),sheet=document.getElementById("sheet"),cbar=document.getElementById("cbar");
var io=("IntersectionObserver"in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1}):null;
function tr(p){var t=p[LG]||{},d=p.th;return[t.name||d.name,t.sub||d.sub||"",t.specs||d.specs||[],t.badge!=null?t.badge:(d.badge||"")]}
function toast(s){var e=document.getElementById("toast");e.textContent=s;e.className="toast on";clearTimeout(toast.t);toast.t=setTimeout(function(){e.className="toast"},2400)}
function copy(s){function fb(){var a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";a.setAttribute("readonly","");document.body.appendChild(a);a.select();try{a.setSelectionRange(0,99999)}catch(e){}try{document.execCommand("copy")}catch(e){}a.remove()}
 try{navigator.clipboard.writeText(s).catch(fb)}catch(e){fb()}}
function share(){if(navigator.share){navigator.share({title:UI[LG].title,url:location.href}).catch(function(){})}else{copy(location.href);toast(UI[LG].copied)}}
function applyFilter(){var n=0;document.querySelectorAll(".card").forEach(function(c){var ok=(CAT=="all"||c.dataset.cat==CAT)&&(!Q||c.dataset.q.indexOf(Q)>-1);c.hidden=!ok;if(ok){n++;c.classList.add("in")}});document.getElementById("none").hidden=n>0}
function pickB(b,on){b.className="pick"+(on?" on":"");b.textContent=on?UI[LG].picked:UI[LG].pick}
function toggle(i){var k=SEL.indexOf(i);if(k<0)SEL.push(i);else SEL.splice(k,1);pickB(grid.children[i].querySelector(".pick"),SEL.indexOf(i)>-1);if(!SEL.length)sheet.className="sheet";cartR()}
function msg(){return UI[LG].head+"\n"+SEL.map(function(i){var t=tr(PRODUCTS[i]);return"#"+(i+1)+" "+t[0]+" ("+t[1]+(t[2].length?", "+t[2].join(", "):"")+")"}).join("\n")}
function cartR(){
 cbar.className="cbar"+(SEL.length?" on":"");cbar.children[0].textContent=UI[LG].list+" ("+SEL.length+")";cbar.children[1].textContent=UI[LG].view;
 sheet.querySelector("h3").textContent=UI[LG].list;sheet.querySelector(".send").textContent=UI[LG].send;sheet.querySelector(".hint").textContent=WA_NUM?UI[LG].hint:"";sheet.querySelector(".clr").textContent=UI[LG].clear;
 var ul=sheet.querySelector("ul");ul.innerHTML=SEL.length?"":"<li>"+UI[LG].empty+"</li>";
 SEL.forEach(function(i){var li=document.createElement("li"),t=tr(PRODUCTS[i]);li.innerHTML="<span>#"+(i+1)+" "+t[0]+" <small>"+t[1]+"</small></span>";var x=document.createElement("button");x.textContent="✕";x.setAttribute("aria-label","Remove");x.onclick=function(){toggle(i)};li.appendChild(x);ul.appendChild(li)})}
function send(){var m=msg();if(WA_NUM){window.open("https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(m),"_blank")}else{copy(m);toast(UI[LG].copiedMsg);window.open(WAL,"_blank")}}
function askHref(i){if(!WA_NUM)return WAL;var t=tr(PRODUCTS[i]);return"https://wa.me/"+WA_NUM+"?text="+encodeURIComponent(UI[LG].head+"\n#"+(i+1)+" "+t[0]+" ("+t[1]+(t[2].length?", "+t[2].join(", "):"")+")")}
function cards(){
 grid.innerHTML="";
 PRODUCTS.forEach(function(p,i){
  var t=tr(PRODUCTS[i]),c=document.createElement("article");c.className="card";c.dataset.cat=p.cat;c.dataset.q=(t[0]+" "+t[1]+" "+t[2].join(" ")).toLowerCase();c.style.setProperty("--ac",p.color);
  var th=p.images.length>1?'<div class="thumbs">'+p.images.map(function(s,k){return'<button aria-label="'+UI[LG].img+(k+1)+'"'+(k?'':' aria-current="true"')+'><img src="'+s+'" alt="" loading="lazy"></button>'}).join("")+"</div>":"";
  c.innerHTML='<div class="pic"><div class="trk">'+p.images.map(function(s,k){return"<img src=\""+s+"\" alt=\""+(k?"":t[0])+"\""+(k?" loading=lazy":"")+">"}).join("")+'</div><span class="no">No.'+(i+1)+"</span>"+(t[3]?'<span class="new">'+t[3]+"</span>":"")+"</div>"+th+'<div class="info"><h3>'+t[0]+'</h3><p class="sub">'+t[1]+'</p><div class="specs">'+t[2].map(function(s){return"<span>"+s+"</span>"}).join("")+'</div><div class="acts"><a class="order on" target="_blank" rel="noopener" href="'+askHref(i)+'">'+UI[LG].askNow+'</a><button class="pick"></button></div></div>';
  var pb=c.querySelector(".pick"),trk=c.querySelector(".trk"),tb=c.querySelectorAll(".thumbs button"),cur=0;pickB(pb,SEL.indexOf(i)>-1);pb.onclick=function(){toggle(i)};
  function mark(k){cur=k;tb.forEach(function(x,j){if(j==k)x.setAttribute("aria-current","true");else x.removeAttribute("aria-current")})}
  trk.addEventListener("scroll",function(){var k=Math.round(trk.scrollLeft/trk.clientWidth);if(k!=cur)mark(k)},{passive:true});
  tb.forEach(function(b,k){b.onclick=function(){trk.scrollLeft=k*trk.clientWidth;mark(k)}});
  trk.onclick=function(){lb.querySelector("img").src=p.images[cur];lb.classList.add("on")};
  grid.appendChild(c);
  if(first&&io)io.observe(c);else c.classList.add("in")});
 first=false}
function chipsR(){
 chips.innerHTML="";
 UI[LG].cats.forEach(function(n,k){var b=document.createElement("button");b.className="chip";b.textContent=n;b.setAttribute("aria-pressed",CK[k]==CAT);
  b.onclick=function(){CAT=CK[k];chips.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");applyFilter()};chips.appendChild(b)})}
function langR(){
 document.querySelectorAll(".lang").forEach(function(box){box.innerHTML="";
  Object.keys(NAMES).forEach(function(l){var b=document.createElement("button");b.textContent=NAMES[l];b.setAttribute("aria-pressed",l==LG);b.onclick=function(){setLang(l)};box.appendChild(b)})})}
function setLang(l){
 LG=l;try{localStorage.setItem("lg",l)}catch(e){}
 document.documentElement.lang=l=="zh"?"zh-CN":l;document.title=UI[l].title;
 document.querySelectorAll("[data-t]").forEach(function(e){e.innerHTML=UI[l][e.dataset.t].replace("{n}",PRODUCTS.length)});
 document.getElementById("cta").innerHTML='<a class="btn" target="_blank" rel="noopener" href="'+WAL+'">'+UI[l].chat+"</a>";
 document.getElementById("q").placeholder=UI[l].ph;
 var d=UPDATED;try{d=new Date(UPDATED+"T00:00:00").toLocaleDateString(UI[l].loc,{day:"numeric",month:"long",year:"numeric"})}catch(e){}
 document.getElementById("upd").textContent=UI[l].upd+d;
 chipsR();langR();cards();applyFilter();cartR()}
document.getElementById("fab").href=WAL;
document.getElementById("q").oninput=function(){Q=this.value.trim().toLowerCase();applyFilter()};
cbar.onclick=function(){sheet.className="sheet on"};
sheet.onclick=function(e){if(e.target===sheet)sheet.className="sheet"};
sheet.querySelector(".cls").onclick=function(){sheet.className="sheet"};
sheet.querySelector(".clr").onclick=function(){SEL=[];grid.querySelectorAll(".pick").forEach(function(b){pickB(b,false)});sheet.className="sheet";cartR()};
sheet.querySelector(".send").onclick=send;
document.getElementById("collage").append.apply(document.getElementById("collage"),[0,2,5].map(function(i){var im=new Image();im.src=PRODUCTS[i].images[0];im.alt="";return im}));
lb.onclick=function(){lb.classList.remove("on")};
document.addEventListener("keydown",function(e){if(e.key==="Escape"){lb.classList.remove("on");sheet.className="sheet"}});
setLang(LG);
