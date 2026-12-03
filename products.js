/* ============ รายการสินค้า (แก้ไฟล์นี้เมื่อต้องการเพิ่ม/ลบ/แก้สินค้า) ============
 วิธีเพิ่มสินค้าใหม่
 1) สร้างโฟลเดอร์ใหม่ใน images ต่อ 1 สินค้า ตั้งชื่อเป็นภาษาอังกฤษ/ตัวเลข ไม่มีเว้นวรรค
    เช่น images/13-mango/ แล้วใส่รูป 1.jpg, 2.jpg, 3.jpg (รูปแรก = รูปหลัก)
 2) คัดลอกบล็อก { ... } ของสินค้าใดก็ได้ไปวางต่อท้ายรายการด้านล่าง (ก่อน ]; ) แล้วแก้ข้อมูล
    อย่าลืมใส่เครื่องหมาย , คั่นระหว่างบล็อก
 3) cat = grape (องุ่น) / apple (แอปเปิ้ล) / citrus (ส้ม&เลม่อน) / other (อื่นๆ)
 4) ภาษาไทย (th) ต้องมี ส่วน lo และ zh จะไม่ใส่ก็ได้ ระบบจะใช้ข้อความไทยแทน
 5) thumb = รูปย่อ 320px (t.jpg) ใช้ในหน้าแรก ไม่ใส่ก็ได้ ระบบจะใช้รูปแรกแทน
 6) badge ใส่เฉพาะสินค้าที่อยากติดป้าย เช่น "ตู้เข้าใหม่" (ไม่ใส่ก็ได้)
 ลำดับ No. ในหน้าเว็บ = ลำดับในรายการนี้ (นับจาก 1)
 อย่าลืมแก้วันที่อัปเดตในไฟล์ config.js ด้วย
================================================================== */
var PRODUCTS=[
 { // No.1
  cat:"grape", color:"#8e2a9e",
  images:["images/01-grape-longlabel/1.jpg", "images/01-grape-longlabel/2.jpg", "images/01-grape-longlabel/3.jpg"],
  thumb:"images/01-grape-longlabel/t.jpg",
  th:{"name": "องุ่นไร้ออส", "sub": "ป้ายยาวตราช้าง", "specs": ["น้ำหนักเนื้อ 5.5 กก."]},
  lo:{"name": "ອະງຸ່ນໄຮ້ອອສ", "sub": "ປ້າຍຍາວ ຕາຊ້າງ", "specs": ["ນ້ຳໜັກເນື້ອ 5.5 ກກ."]},
  zh:{"name": "葡萄（ไร้ออส）", "sub": "长标签 大象牌", "specs": ["净重 5.5 公斤"]}
 },
 { // No.2
  cat:"grape", color:"#6d2a8f",
  images:["images/02-grape-crimson/1.jpg", "images/02-grape-crimson/2.jpg", "images/02-grape-crimson/3.jpg"],
  thumb:"images/02-grape-crimson/t.jpg",
  th:{"name": "องุ่นคิมสันไร้เม็ด", "sub": "ป้ายใหญ่ตราช้าง", "specs": ["ตะกร้าดำ", "น้ำหนักเนื้อ 5.5 กก."]},
  lo:{"name": "ອະງຸ່ນຄິມສັນ ບໍ່ມີເມັດ", "sub": "ປ້າຍໃຫຍ່ ຕາຊ້າງ", "specs": ["ກະຕ່າສີດຳ", "ນ້ຳໜັກເນື້ອ 5.5 ກກ."]},
  zh:{"name": "克伦生无籽葡萄", "sub": "大标签 大象牌", "specs": ["黑色篮装", "净重 5.5 公斤"]}
 },
 { // No.3
  cat:"apple", color:"#e0306f",
  images:["images/03-fuji-pink-898/1.jpg", "images/03-fuji-pink-898/2.jpg", "images/03-fuji-pink-898/3.jpg"],
  thumb:"images/03-fuji-pink-898/t.jpg",
  th:{"name": "แอปเปิ้ลฟูจิ", "sub": "Fuji Apple", "specs": ["กล่องชมพู 898"]},
  lo:{"name": "ແອັບເປິ້ນຟູຈິ", "sub": "Fuji Apple", "specs": ["ກ່ອງສີຊົມພູ 898"]},
  zh:{"name": "富士苹果", "sub": "Fuji Apple", "specs": ["粉色箱 898"]}
 },
 { // No.4
  cat:"apple", color:"#d62839",
  images:["images/04-fuji-red-789/1.jpg", "images/04-fuji-red-789/2.jpg", "images/04-fuji-red-789/3.jpg"],
  thumb:"images/04-fuji-red-789/t.jpg",
  th:{"name": "แอปเปิ้ลฟูจิ", "sub": "Fuji Apple", "specs": ["กล่องแดง 789", "เบอร์ #36"]},
  lo:{"name": "ແອັບເປິ້ນຟູຈິ", "sub": "Fuji Apple", "specs": ["ກ່ອງສີແດງ 789", "ເບີ #36"]},
  zh:{"name": "富士苹果", "sub": "Fuji Apple", "specs": ["红色箱 789", "规格 #36"]}
 },
 { // No.5
  cat:"other", color:"#b5532f",
  images:["images/05-sweet-potato-beni-haruka/1.jpg", "images/05-sweet-potato-beni-haruka/2.jpg", "images/05-sweet-potato-beni-haruka/3.jpg"],
  thumb:"images/05-sweet-potato-beni-haruka/t.jpg",
  th:{"name": "มันหวานญี่ปุ่น", "sub": "สายพันธุ์เบนิฮารุกะ", "specs": ["Size M", "น้ำหนัก 3 กก."]},
  lo:{"name": "ມັນຫວານຍີ່ປຸ່ນ", "sub": "ສາຍພັນເບນິຮາຣຸກະ", "specs": ["Size M", "ນ້ຳໜັກ 3 ກກ."]},
  zh:{"name": "日本红薯", "sub": "Beni Haruka（紅はるか）", "specs": ["M 号", "重量 3 公斤"]}
 },
 { // No.6
  cat:"citrus", color:"#f07a00",
  images:["images/06-ehime-orange/1.jpg", "images/06-ehime-orange/2.jpg", "images/06-ehime-orange/3.jpg"],
  thumb:"images/06-ehime-orange/t.jpg",
  th:{"name": "ส้มเอหิเมะ", "sub": "Red Beauty Mandarin", "specs": ["แพ็ก 2 กก."], "badge": "ตู้เข้าใหม่"},
  lo:{"name": "ໝາກກ້ຽງເອຮິເມະ", "sub": "Red Beauty Mandarin", "specs": ["ແພັກ 2 ກກ."], "badge": "ຕູ້ໃໝ່ມາແລ້ວ"},
  zh:{"name": "爱媛柑橘", "sub": "Red Beauty Mandarin", "specs": ["每包 2 公斤"], "badge": "新货到"}
 },
 { // No.7
  cat:"apple", color:"#4f9a00",
  images:["images/07-green-apple/1.jpg", "images/07-green-apple/2.jpg"],
  thumb:"images/07-green-apple/t.jpg",
  th:{"name": "แอปเปิ้ลเขียว", "sub": "Green Apple", "specs": ["เบอร์ #100"]},
  lo:{"name": "ແອັບເປິ້ນຂຽວ", "sub": "Green Apple", "specs": ["ເບີ #100"]},
  zh:{"name": "青苹果", "sub": "Green Apple", "specs": ["规格 #100"]}
 },
 { // No.8
  cat:"apple", color:"#e5484d",
  images:["images/08-fuji-white-red/1.jpg", "images/08-fuji-white-red/2.jpg", "images/08-fuji-white-red/3.jpg"],
  thumb:"images/08-fuji-white-red/t.jpg",
  th:{"name": "แอปเปิ้ลฟูจิ", "sub": "Fuji Apple", "specs": ["กล่องขาวแดง", "เบอร์ #88 / #100"]},
  lo:{"name": "ແອັບເປິ້ນຟູຈິ", "sub": "Fuji Apple", "specs": ["ກ່ອງຂາວແດງ", "ເບີ #88 / #100"]},
  zh:{"name": "富士苹果", "sub": "Fuji Apple", "specs": ["红白箱", "规格 #88 / #100"]}
 },
 { // No.9
  cat:"citrus", color:"#d9a400",
  images:["images/09-lemon-lanna/1.jpg", "images/09-lemon-lanna/2.jpg", "images/09-lemon-lanna/3.jpg"],
  thumb:"images/09-lemon-lanna/t.jpg",
  th:{"name": "ส้มเลม่อน", "sub": "ตราช้างล้านนา", "specs": ["Size #88"]},
  lo:{"name": "ໝາກເລມ່ອນ", "sub": "ຕາຊ້າງລ້ານນາ", "specs": ["Size #88"]},
  zh:{"name": "柠檬", "sub": "兰那大象牌", "specs": ["规格 #88"]}
 },
 { // No.10
  cat:"other", color:"#c98a1b",
  images:["images/10-pear-36/1.jpg", "images/10-pear-36/2.jpg", "images/10-pear-36/3.jpg"],
  thumb:"images/10-pear-36/t.jpg",
  th:{"name": "สาลี่น้ำผึ้ง", "sub": "เบอร์ #36", "specs": ["กล่องขาวน้ำเงิน"]},
  lo:{"name": "ໝາກແພນ້ຳເຜິ້ງ", "sub": "ເບີ #36", "specs": ["ກ່ອງຂາວ-ນ້ຳເງິນ"]},
  zh:{"name": "蜜梨", "sub": "规格 #36", "specs": ["白蓝箱"]}
 },
 { // No.11
  cat:"citrus", color:"#ff7a1a",
  images:["images/11-dekopon-cat/1.jpg", "images/11-dekopon-cat/2.jpg", "images/11-dekopon-cat/3.jpg"],
  thumb:"images/11-dekopon-cat/t.jpg",
  th:{"name": "ส้มจุก", "sub": "ตราแมว", "specs": ["หวานมาก", "แพ็กเกจพร้อมถุงหิ้ว", "น้ำหนัก 3 กก.", "ประมาณ 14-15 ลูก"]},
  lo:{"name": "ໝາກກ້ຽງຈຸກ", "sub": "ຕາແມວ", "specs": ["ຫວານຫຼາຍ", "ແພັກເກັດພ້ອມຖົງຫິ້ວ", "ນ້ຳໜັກ 3 ກກ.", "ປະມານ 14-15 ໜ່ວຍ"]},
  zh:{"name": "凸顶柑", "sub": "猫咪牌", "specs": ["非常甜", "附手提袋包装", "重量 3 公斤", "约 14-15 个"]}
 },
 { // No.12
  cat:"citrus", color:"#f08a00",
  images:["images/12-navel-64/1.jpg", "images/12-navel-64/2.jpg", "images/12-navel-64/3.jpg"],
  thumb:"images/12-navel-64/t.jpg",
  th:{"name": "ส้ม Navel", "sub": "เบอร์ #64", "specs": ["รสหวานหอม", "น้ำหนัก 16 กก."]},
  lo:{"name": "ໝາກກ້ຽງ Navel", "sub": "ເບີ #64", "specs": ["ຫວານຫອມ", "ນ້ຳໜັກ 16 ກກ."]},
  zh:{"name": "脐橙", "sub": "规格 #64", "specs": ["香甜", "重量 16 公斤"]}
 },
 { // No.13
  cat:"other", color:"#d98a1e",
  images:["images/13-sweet_potato/1.jpg", "images/13-sweet_potato/2.jpg", "images/13-sweet_potato/3.jpg"],
  thumb:"images/13-sweet_potato/t.jpg",
  th:{"name": "มันหวานอบแห้ง", "sub": "มันหนึบ", "specs": ["น้ำหนัก 10 กก."]},
  lo:{"name": "ມັນຫວານອົບແຫ້ງ", "sub": "ມັນໜຽວ", "specs": ["ນ້ຳໜັກ 10 ກກ."]},
  zh:{"name": "红薯干", "sub": "软糯有嚼劲", "specs": ["重量 10 公斤"]}
 }
];
