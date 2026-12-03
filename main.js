var U={
th:{title:"เพ็ญลักษณ์ Penluck — สินค้าแนะนำ",tag:"✨ ยินดีต้อนรับ",lead:"คัดสรรสินค้าดีๆ มาแนะนำ เลือกหมวดที่สนใจได้เลย",sech:"เลือกหมวดสินค้า",secp:"และจะมีหมวดใหม่ๆ เพิ่มเข้ามาอีกเรื่อยๆ",ok:"มีสินค้าแล้ว",soon:"เร็วๆ นี้",n:" รายการ",go:"เข้าชม →",f1:"สนใจสั่งซื้อหรือสอบถาม ติดต่อเพ็ญลักษณ์ได้เลย",f2:"สแกน QR หรือกดปุ่มเพื่อแชท WhatsApp",chat:"💬 แชท WhatsApp"},
lo:{title:"เพ็ญลักษณ์ Penluck — ສິນຄ້າແນະນຳ",tag:"✨ ຍິນດີຕ້ອນຮັບ",lead:"ຄັດສັນສິນຄ້າດີໆ ມາແນະນຳ ເລືອກໝວດທີ່ສົນໃຈໄດ້ເລີຍ",sech:"ເລືອກໝວດສິນຄ້າ",secp:"ແລະ ຈະມີໝວດໃໝ່ໆ ເພີ່ມເຂົ້າມາເລື້ອຍໆ",ok:"ມີສິນຄ້າແລ້ວ",soon:"ໄວໆນີ້",n:" ລາຍການ",go:"ເຂົ້າຊົມ →",f1:"ສົນໃຈສັ່ງຊື້ ຫຼື ສອບຖາມ ຕິດຕໍ່ Penluck ໄດ້ເລີຍ",f2:"ສະແກນ QR ຫຼື ກົດປຸ່ມເພື່ອແຊັດ WhatsApp",chat:"💬 ແຊັດ WhatsApp"},
zh:{title:"เพ็ญลักษณ์ Penluck — 商品推荐",tag:"✨ 欢迎光临",lead:"精选好物推荐，选择您感兴趣的类别吧",sech:"选择商品类别",secp:"更多新类别将陆续上线",ok:"现已上架",soon:"即将推出",n:" 款",go:"进入 →",f1:"想下单或咨询？欢迎联系 Penluck",f2:"扫描二维码或点击按钮，通过 WhatsApp 聊天",chat:"💬 WhatsApp 聊天"}};
var grid=document.getElementById("cats");
function render(){
 var u=U[LG];document.documentElement.lang=LG=="zh"?"zh-CN":LG;document.title=u.title;
 document.querySelectorAll("[data-t]").forEach(function(e){e.innerHTML=u[e.dataset.t]});
 document.getElementById("cta").innerHTML='<a class="go" target="_blank" rel="noopener" href="'+waLink()+'">'+u.chat+"</a>";
 document.getElementById("fab").href=waLink();
 grid.innerHTML="";
 CATEGORIES.forEach(function(c,i){
  var t=pickL(c),a=document.createElement("a"),n=c.href?(c.id==="fruit"&&window.PRODUCTS?PRODUCTS.length:c.count||0):0;
  a.className="cat";a.href=c.href||"soon.html?c="+c.id;a.style.cssText="--a:"+c.from+";--b:"+c.to+";animation-delay:"+(i*.12+.1)+"s";
  var vis=(c.id==="fruit"&&window.PRODUCTS)?[0,2,5].map(function(k){return'<img class="ph" src="'+(PRODUCTS[k].thumb||PRODUCTS[k].images[0])+'" alt="">'}).join(""):'<span class="big">'+c.emoji+"</span>";
  a.innerHTML='<div class="vis">'+vis+'</div><div class="cb"><span class="st'+(c.href?" ok":"")+'">'+(c.href?u.ok:u.soon)+"</span>"+(n?' <span class="st">'+n+u.n+"</span>":"")+'<h3 class="name">'+c.emoji+" "+t.name+'</h3><p class="desc">'+(t.desc||"")+'</p><span class="go">'+u.go+"</span></div>";
  grid.appendChild(a)});
 langBoxes(render)}
var fl=[];CATEGORIES.forEach(function(c){fl=fl.concat(c.floaters||[c.emoji])});floaters(fl);
render();
