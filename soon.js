var U={
th:{soonH:"เตรียมพบสินค้าใหม่เร็วๆ นี้",soonP:"เรากำลังเตรียมสิ่งดีๆ ไว้ให้คุณ ติดตามได้เลย",back:"← กลับหน้าแรก",ask:"💬 สอบถาม / ติดตามทาง WhatsApp",msg:"สนใจสินค้าหมวด {n} เมื่อมีสินค้าแล้วช่วยแจ้งด้วย"},
lo:{soonH:"ກຽມພົບສິນຄ້າໃໝ່ໆ ໄວໆນີ້",soonP:"ພວກເຮົາກຳລັງກຽມສິ່ງດີໆ ໄວ້ໃຫ້ທ່ານ ຕິດຕາມໄດ້ເລີຍ",back:"← ກັບໜ້າຫຼັກ",ask:"💬 ສອບຖາມ / ຕິດຕາມທາງ WhatsApp",msg:"ສົນໃຈສິນຄ້າໝວດ {n} ເມື່ອມີສິນຄ້າແລ້ວກະລຸນາແຈ້ງແດ່"},
zh:{soonH:"新品即将上线，敬请期待",soonP:"我们正在精心准备，欢迎持续关注",back:"← 返回首页",ask:"💬 通过 WhatsApp 咨询 / 关注",msg:"我对「{n}」类商品感兴趣，上架后请通知我"}};
var id=(location.search.match(/[?&]c=([\w-]+)/)||[])[1],cat={id:"",emoji:"🛍️",from:"#ff7a2f",to:"#8e2a9e",floaters:["🍎","🧁","🎁","🛍️","🍇","🍰"],th:{name:"สินค้าใหม่"},lo:{name:"ສິນຄ້າໃໝ່"},zh:{name:"新品"}},known=false;
CATEGORIES.forEach(function(c){if(c.id===id){cat=c;known=true}});
var r=document.documentElement.style;r.setProperty("--a",cat.from);r.setProperty("--b",cat.to);
floaters(cat.floaters||[cat.emoji]);
var orb=document.getElementById("orb");orb.textContent=cat.emoji;
if(!known){var seq=CATEGORIES.map(function(c){return c.emoji}).concat(["🎁","🛍️"]),k=0;setInterval(function(){k=(k+1)%seq.length;orb.textContent=seq[k]},1800)}
function render(){
 var u=U[LG],nm=pickL(cat).name;document.documentElement.lang=LG=="zh"?"zh-CN":LG;document.title=nm+" — "+u.soonH;
 document.getElementById("cname").textContent=nm;document.getElementById("sh").textContent=u.soonH;document.getElementById("sp").textContent=u.soonP;
 document.getElementById("back").textContent=u.back;
 var a=document.getElementById("ask");a.textContent=u.ask;a.href=waLink(u.msg.replace("{n}",nm));
 langBoxes(render)}
render();
