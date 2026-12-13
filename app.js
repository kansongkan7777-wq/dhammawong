'use strict';
/* ທັມມະວົງສ໌ / ธรรมะวงศ์ — dhamma library PWA.
   Everyone reads catalog.json from this site. Owner mode (a GitHub key kept only on the owner's phone)
   writes books/audio/links straight into the GitHub repo that hosts the site. No secrets in this file. */
const VER = '2026.12.13-8';
const $ = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAXMB = 50;

/* ---------- text ---------- */
const L = {
 lo: {
  audio:'ສຽງ', books:'ປຶ້ມ', yt:'ຢູທູບ', searchBooks:'ຊອກຫາປຶ້ມ', searchAlbums:'ຊອກຫາອັລບັ້ມ', all:'ທັງໝົດ',
  favs:'ລາຍການທີ່ມັກ', downloads:'ດາວໂຫຼດ', noBooks:'ຍັງບໍ່ມີປຶ້ມ', noAlbums:'ຍັງບໍ່ມີອັລບັ້ມ', noYt:'ຍັງບໍ່ມີລິ້ງຢູທູບ',
  noFound:'ບໍ່ພົບ', ownerAdd:'ກົດປຸ່ມ ＋ ເພື່ອເພີ່ມ', noTracks:'ຍັງບໍ່ມີຄລິບສຽງ', read:'ອ່ານ', open:'ເປີດ',
  download:'ດາວໂຫຼດເກັບໄວ້ໃນເຄື່ອງ', downloaded:'ຢູ່ໃນເຄື່ອງແລ້ວ', removeDl:'ລຶບອອກຈາກເຄື່ອງ', edit:'ແກ້ໄຂ', del:'ລຶບ',
  save:'ບັນທຶກ', cancel:'ຍົກເລີກ', close:'ປິດ', addBook:'ເພີ່ມປຶ້ມ', editBook:'ແກ້ໄຂປຶ້ມ', addAlbum:'ເພີ່ມອັລບັ້ມສຽງ', editAlbum:'ແກ້ໄຂອັລບັ້ມ',
  addTracks:'ເພີ່ມຄລິບສຽງ', editTrack:'ແກ້ໄຂຄລິບສຽງ', addYt:'ເພີ່ມລິ້ງຢູທູບ', editYt:'ແກ້ໄຂລິ້ງຢູທູບ', addCat:'ເພີ່ມໝວດ', manageCats:'ຈັດການໝວດ',
  title:'ຊື່', author:'ຜູ້ແຕ່ງ / ຜູ້ຮຽບຮຽງ', teacher:'ຜູ້ສະແດງທຳ', category:'ໝວດ', kind:'ແບບ', kPdf:'ໄຟລ໌ PDF', kText:'ພິມ / ວາງຂໍ້ຄວາມ', kLink:'ລິ້ງ',
  pickPdf:'ແຕະເພື່ອເລືອກໄຟລ໌ PDF', keepFile:'ບໍ່ເລືອກ = ໃຊ້ໄຟລ໌ເດີມ', cover:'ຮູບໜ້າປົກ (ບໍ່ໃສ່ກໍໄດ້)', pickImg:'ແຕະເພື່ອເລືອກຮູບ', noCover:'ບໍ່ໃຊ້ຮູບປົກ',
  text:'ເນື້ອຫາ', url:'ລິ້ງ (https://...)', pickAudio:'ແຕະເພື່ອເລືອກໄຟລ໌ສຽງ (ເລືອກໄດ້ຫຼາຍໄຟລ໌)', orLink:'ຫຼື ໃສ່ລິ້ງສຽງ', linkTitle:'ຊື່ຄລິບ',
  saving:'ກຳລັງບັນທຶກ…', uploading:'ກຳລັງອັບໂຫຼດ', savedNote:'ບັນທຶກແລ້ວ ຄົນອື່ນຈະເຫັນໃນບໍ່ເທົ່າໃດນາທີ', saveErr:'ບັນທຶກບໍ່ສຳເລັດ',
  settings:'ຕັ້ງຄ່າ', language:'ພາສາ', owner:'ເຈົ້າຂອງ', ownerMode:'ໂໝດເຈົ້າຂອງ (ແກ້ໄຂໄດ້)', ownerKey:'ກະແຈເຈົ້າຂອງຈາກ GitHub',
  ownerIn:'ເຂົ້າໂໝດເຈົ້າຂອງ', ownerOn:'ເປີດໂໝດເຈົ້າຂອງແລ້ວ', ownerOff:'ອອກຈາກໂໝດເຈົ້າຂອງ', keyBad:'ກະແຈນີ້ໃຊ້ບໍ່ໄດ້ ຫຼື ບໍ່ມີສິດແກ້ໄຂແອັບນີ້',
  checking:'ກຳລັງກວດ…', offline:'ບໍ່ມີອິນເຕີເນັດ · ເປີດໄດ້ສະເພາະທີ່ດາວໂຫຼດໄວ້', needOnline:'ຕ້ອງເຊື່ອມອິນເຕີເນັດກ່ອນຈຶ່ງບັນທຶກໄດ້',
  appName:'ຊື່ແອັບ', nameLo:'ຊື່ພາສາລາວ', nameTh:'ຊື່ພາສາໄທ', storage:'ໄຟລ໌ທີ່ເກັບໃນເຄື່ອງນີ້', clearDl:'ລຶບໄຟລ໌ທີ່ດາວໂຫຼດທັງໝົດ',
  openYt:'ເປີດໃນ YouTube', clips:'ຄລິບ', speed:'ຄວາມໄວ', sleep:'ຕັ້ງເວລາປິດ', min:'ນາທີ', off:'ປິດ', endClip:'ຈົບຄລິບນີ້',
  page:'ໜ້າ', confirmDel:'ລຶບແທ້ບໍ?', tooBig:'ໄຟລ໌ໃຫຍ່ເກີນ '+MAXMB+' MB ກະລຸນາບີບໄຟລ໌ ຫຼື ໃສ່ເປັນລິ້ງແທນ', dlFail:'ດາວໂຫຼດບໍ່ໄດ້',
  loading:'ກຳລັງໂຫຼດ…', openErr:'ເປີດບໍ່ໄດ້ ລອງເຊື່ອມອິນເຕີເນັດ ຫຼື ດາວໂຫຼດເກັບໄວ້ກ່ອນ', up:'ຍ້າຍຂຶ້ນ', down:'ຍ້າຍລົງ',
  catNotEmpty:'ໝວດນີ້ຍັງມີປຶ້ມ ຍ້າຍປຶ້ມອອກກ່ອນ', need:'ກະລຸນາໃສ່', share:'ແບ່ງປັນແອັບ', version:'ເວີຊັນ',
  keySteps:'ວິທີສ້າງກະແຈ (ເຮັດຄັ້ງດຽວ)', keyNote:'ກະແຈເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ ຢ່າສົ່ງໃຫ້ໃຜ. ຄົນອື່ນທີ່ເປີດແອັບຈະເຫັນແຕ່ໜ້າເບິ່ງ.',
  linkCantDl:'ລິ້ງນີ້ເກັບໄວ້ໃນເຄື່ອງບໍ່ໄດ້ ຟັງໄດ້ຕອນມີເນັດ', fileBadType:'ໄຟລ໌ນີ້ບໍ່ແມ່ນ', words:'ຕົວອັກສອນ', ofTotal:'ຈາກ',
  dlOk:'ເກັບໄວ້ໃນເຄື່ອງແລ້ວ', bookN:'ປຶ້ມ', albumN:'ອັລບັ້ມ', video:'ວິດີໂອ', channel:'ຊ່ອງ', playlist:'ລາຍການ', fontSize:'ຂະໜາດຕົວໜັງສື',
  moveTo:'ຍ້າຍໄປໝວດ', cont:'ອ່ານຕໍ່', savePhone:'ບັນທຶກໄຟລ໌ PDF ລົງໂທລະສັບ', savedPhone:'ບັນທຶກແລ້ວ ເບິ່ງໃນໂຟນເດີ Download', playAll:'ຫຼິ້ນທັງໝົດ', newer:'ມີເວີຊັນໃໝ່ ແຕະເພື່ອໂຫຼດ', added:'ເພີ່ມແລ້ວ', autoTitle:'ດຶງຊື່ອັດຕະໂນມັດ', nameEn:'ຊື່ພາສາອັງກິດ (ບໍ່ໃສ່ກໍໄດ້)', chooseLang:'ເລືອກພາສາ',
  bigT:'ໄຟລ໌ນີ້ໃຫຍ່ເກີນ '+MAXMB+' MB ແອັບເກັບເອງບໍ່ໄດ້ ໃຫ້ໃສ່ເປັນລິ້ງ Google Drive ແທນ:', bigS1:'ເປີດແອັບ Google Drive ກົດ ＋ ແລ້ວອັບໂຫລດໄຟລ໌ນີ້', bigS2:'ກົດ ⋮ ທີ່ໄຟລ໌ > ແບ່ງປັນ > ການເຂົ້າເຖິງ: ທຸກຄົນທີ່ມີລິ້ງ', bigS3:'ກົດສຳເນົາລິ້ງ ແລ້ວມາວາງໃນຊ່ອງລິ້ງຂ້າງລຸ່ມນີ້',
  menu:'ເມນູ', mNews:'ຂ່າວສານ', mGroups:'ກຸ່ມສົນທະນາທັມ', mContact:'ຂໍ້ມູນຕິດຕໍ່', mUpd:'ອັບເດດຂໍ້ມູນໃໝ່',
  noNews:'ຍັງບໍ່ມີຂ່າວສານ', noLinks:'ຍັງບໍ່ມີລິ້ງ', noContact:'ຍັງບໍ່ມີຂໍ້ມູນຕິດຕໍ່', addNews:'ເພີ່ມຂ່າວ', editNews:'ແກ້ໄຂຂ່າວ', addLink:'ເພີ່ມລິ້ງ', editLink:'ແກ້ໄຂລິ້ງ', editContact:'ແກ້ໄຂຂໍ້ມູນຕິດຕໍ່',
  body:'ເນື້ອຂ່າວ', updating:'ກຳລັງອັບເດດ…', updated:'ອັບເດດແລ້ວ ຂໍ້ມູນເປັນລ່າສຸດ', offUpd:'ບໍ່ມີອິນເຕີເນັດ ອັບເດດບໍ່ໄດ້', newerQ:'ມີເວີຊັນໃໝ່ ໂຫຼດດຽວນີ້ບໍ?', contactHint:'ເບີໂທ, Facebook, WhatsApp, ທີ່ຢູ່ …', linkName:'ຊື່ເວັບ / ຊື່ກຸ່ມ',
 },
 th: {
  audio:'เสียง', books:'หนังสือ', yt:'ยูทูบ', searchBooks:'ค้นหาหนังสือ', searchAlbums:'ค้นหาอัลบั้ม', all:'ทั้งหมด',
  favs:'รายการโปรด', downloads:'ดาวน์โหลด', noBooks:'ยังไม่มีหนังสือ', noAlbums:'ยังไม่มีอัลบั้ม', noYt:'ยังไม่มีลิงก์ยูทูบ',
  noFound:'ไม่พบ', ownerAdd:'กดปุ่ม ＋ เพื่อเพิ่ม', noTracks:'ยังไม่มีคลิปเสียง', read:'อ่าน', open:'เปิด',
  download:'ดาวน์โหลดเก็บไว้ในเครื่อง', downloaded:'อยู่ในเครื่องแล้ว', removeDl:'ลบออกจากเครื่อง', edit:'แก้ไข', del:'ลบ',
  save:'บันทึก', cancel:'ยกเลิก', close:'ปิด', addBook:'เพิ่มหนังสือ', editBook:'แก้ไขหนังสือ', addAlbum:'เพิ่มอัลบั้มเสียง', editAlbum:'แก้ไขอัลบั้ม',
  addTracks:'เพิ่มคลิปเสียง', editTrack:'แก้ไขคลิปเสียง', addYt:'เพิ่มลิงก์ยูทูบ', editYt:'แก้ไขลิงก์ยูทูบ', addCat:'เพิ่มหมวด', manageCats:'จัดการหมวด',
  title:'ชื่อ', author:'ผู้แต่ง / ผู้เรียบเรียง', teacher:'ผู้แสดงธรรม', category:'หมวด', kind:'แบบ', kPdf:'ไฟล์ PDF', kText:'พิมพ์ / วางข้อความ', kLink:'ลิงก์',
  pickPdf:'แตะเพื่อเลือกไฟล์ PDF', keepFile:'ไม่เลือก = ใช้ไฟล์เดิม', cover:'รูปหน้าปก (ไม่ใส่ก็ได้)', pickImg:'แตะเพื่อเลือกรูป', noCover:'ไม่ใช้รูปปก',
  text:'เนื้อหา', url:'ลิงก์ (https://...)', pickAudio:'แตะเพื่อเลือกไฟล์เสียง (เลือกได้หลายไฟล์)', orLink:'หรือใส่ลิงก์เสียง', linkTitle:'ชื่อคลิป',
  saving:'กำลังบันทึก…', uploading:'กำลังอัปโหลด', savedNote:'บันทึกแล้ว คนอื่นจะเห็นในไม่กี่นาที', saveErr:'บันทึกไม่สำเร็จ',
  settings:'ตั้งค่า', language:'ภาษา', owner:'เจ้าของ', ownerMode:'โหมดเจ้าของ (แก้ไขได้)', ownerKey:'กุญแจเจ้าของจาก GitHub',
  ownerIn:'เข้าโหมดเจ้าของ', ownerOn:'เปิดโหมดเจ้าของแล้ว', ownerOff:'ออกจากโหมดเจ้าของ', keyBad:'กุญแจนี้ใช้ไม่ได้ หรือไม่มีสิทธิ์แก้ไขแอปนี้',
  checking:'กำลังตรวจ…', offline:'ไม่มีอินเทอร์เน็ต · เปิดได้เฉพาะที่ดาวน์โหลดไว้', needOnline:'ต้องต่ออินเทอร์เน็ตก่อนจึงบันทึกได้',
  appName:'ชื่อแอป', nameLo:'ชื่อภาษาลาว', nameTh:'ชื่อภาษาไทย', storage:'ไฟล์ที่เก็บในเครื่องนี้', clearDl:'ลบไฟล์ที่ดาวน์โหลดทั้งหมด',
  openYt:'เปิดใน YouTube', clips:'คลิป', speed:'ความเร็ว', sleep:'ตั้งเวลาปิด', min:'นาที', off:'ปิด', endClip:'จบคลิปนี้',
  page:'หน้า', confirmDel:'ลบจริงไหม', tooBig:'ไฟล์ใหญ่เกิน '+MAXMB+' MB ลองบีบไฟล์ให้เล็กลง หรือใส่เป็นลิงก์แทน', dlFail:'ดาวน์โหลดไม่ได้',
  loading:'กำลังโหลด…', openErr:'เปิดไม่ได้ ลองต่ออินเทอร์เน็ต หรือดาวน์โหลดเก็บไว้ก่อน', up:'เลื่อนขึ้น', down:'เลื่อนลง',
  catNotEmpty:'หมวดนี้ยังมีหนังสือ ย้ายหนังสือออกก่อน', need:'กรุณาใส่', share:'แชร์แอป', version:'เวอร์ชัน',
  keySteps:'วิธีสร้างกุญแจ (ทำครั้งเดียว)', keyNote:'กุญแจเก็บไว้ในเครื่องนี้เท่านั้น อย่าส่งให้ใคร คนอื่นที่เปิดแอปจะเห็นแค่หน้าผู้ชม',
  linkCantDl:'ลิงก์นี้เก็บไว้ในเครื่องไม่ได้ ฟังได้ตอนมีเน็ต', fileBadType:'ไฟล์นี้ไม่ใช่', words:'ตัวอักษร', ofTotal:'จาก',
  dlOk:'เก็บไว้ในเครื่องแล้ว', bookN:'เล่ม', albumN:'อัลบั้ม', video:'วิดีโอ', channel:'ช่อง', playlist:'เพลย์ลิสต์', fontSize:'ขนาดตัวอักษร',
  moveTo:'ย้ายไปหมวด', cont:'อ่านต่อ', savePhone:'บันทึกไฟล์ PDF ลงโทรศัพท์', savedPhone:'บันทึกแล้ว ดูในโฟลเดอร์ Download', playAll:'เล่นทั้งหมด', newer:'มีเวอร์ชันใหม่ แตะเพื่อโหลด', added:'เพิ่มแล้ว', autoTitle:'ดึงชื่ออัตโนมัติ', nameEn:'ชื่อภาษาอังกฤษ (ไม่ใส่ก็ได้)', chooseLang:'เลือกภาษา',
  bigT:'ไฟล์นี้ใหญ่เกิน '+MAXMB+' MB แอปเก็บเองไม่ได้ ให้ใส่เป็นลิงก์ Google Drive แทน:', bigS1:'เปิดแอป Google Drive กด ＋ แล้วอัปโหลดไฟล์นี้', bigS2:'กด ⋮ ที่ไฟล์ > แชร์ > การเข้าถึง: ทุกคนที่มีลิงก์', bigS3:'กดคัดลอกลิงก์ แล้วมาวางในช่องลิงก์ด้านล่าง',
  menu:'เมนู', mNews:'ข่าวสาร', mGroups:'กลุ่มสนทนาธรรม', mContact:'ข้อมูลติดต่อ', mUpd:'อัปเดตข้อมูลใหม่',
  noNews:'ยังไม่มีข่าวสาร', noLinks:'ยังไม่มีลิงก์', noContact:'ยังไม่มีข้อมูลติดต่อ', addNews:'เพิ่มข่าว', editNews:'แก้ไขข่าว', addLink:'เพิ่มลิงก์', editLink:'แก้ไขลิงก์', editContact:'แก้ไขข้อมูลติดต่อ',
  body:'เนื้อข่าว', updating:'กำลังอัปเดต…', updated:'อัปเดตแล้ว ข้อมูลเป็นล่าสุด', offUpd:'ไม่มีอินเทอร์เน็ต อัปเดตไม่ได้', newerQ:'มีเวอร์ชันใหม่ โหลดตอนนี้ไหม?', contactHint:'เบอร์โทร, Facebook, WhatsApp, ที่อยู่ …', linkName:'ชื่อเว็บ / ชื่อกลุ่ม',
 },
 en: {
  audio:'Audio', books:'Books', yt:'YouTube', searchBooks:'Search books', searchAlbums:'Search albums', all:'All',
  favs:'Favorites', downloads:'Downloads', noBooks:'No books yet', noAlbums:'No albums yet', noYt:'No YouTube links yet',
  noFound:'Nothing found', ownerAdd:'Tap ＋ to add', noTracks:'No audio clips yet', read:'Read', open:'Open',
  download:'Download to this phone', downloaded:'On this phone', removeDl:'Remove from phone', edit:'Edit', del:'Delete',
  save:'Save', cancel:'Cancel', close:'Close', addBook:'Add book', editBook:'Edit book', addAlbum:'Add audio album', editAlbum:'Edit album',
  addTracks:'Add audio clips', editTrack:'Edit audio clip', addYt:'Add YouTube link', editYt:'Edit YouTube link', addCat:'Add category', manageCats:'Manage categories',
  title:'Title', author:'Author / compiler', teacher:'Teacher', category:'Category', kind:'Type', kPdf:'PDF file', kText:'Type / paste text', kLink:'Link',
  pickPdf:'Tap to choose a PDF file', keepFile:'Nothing chosen = keep the current file', cover:'Cover picture (optional)', pickImg:'Tap to choose a picture', noCover:'No cover picture',
  text:'Text', url:'Link (https://...)', pickAudio:'Tap to choose audio files (you can pick several)', orLink:'Or add an audio link', linkTitle:'Clip title',
  saving:'Saving…', uploading:'Uploading', savedNote:'Saved. Others will see it within a few minutes', saveErr:'Could not save',
  settings:'Settings', language:'Language', owner:'Owner', ownerMode:'Owner mode (can edit)', ownerKey:'Owner key from GitHub',
  ownerIn:'Enter owner mode', ownerOn:'Owner mode is on', ownerOff:'Leave owner mode', keyBad:'This key does not work or cannot edit this app',
  checking:'Checking…', offline:'No internet · only downloaded items open', needOnline:'Connect to the internet to save',
  appName:'App name', nameLo:'Lao name', nameTh:'Thai name', storage:'Files kept on this phone', clearDl:'Remove all downloaded files',
  openYt:'Open in YouTube', clips:'clips', speed:'Speed', sleep:'Sleep timer', min:'min', off:'Off', endClip:'End of this clip',
  page:'Page', confirmDel:'Delete this?', tooBig:'File is larger than '+MAXMB+' MB. Make it smaller or add it as a link', dlFail:'Could not download',
  loading:'Loading…', openErr:'Cannot open. Connect to the internet or download it first', up:'Move up', down:'Move down',
  catNotEmpty:'This category still has books. Move them out first', need:'Please enter', share:'Share app', version:'Version',
  keySteps:'How to make the key (once)', keyNote:'The key stays on this phone only. Do not send it to anyone. Others who open the app only see the viewer page.',
  linkCantDl:'This link cannot be kept on the phone. It plays when online', fileBadType:'This file is not', words:'characters', ofTotal:'of',
  dlOk:'Kept on this phone', bookN:'books', albumN:'albums', video:'Video', channel:'Channel', playlist:'Playlist', fontSize:'Text size',
  moveTo:'Move to category', cont:'Continue reading', savePhone:'Save PDF file to phone', savedPhone:'Saved. Look in the Download folder', playAll:'Play all', newer:'New version available. Tap to load', added:'Added', autoTitle:'Title filled in automatically',
  nameEn:'English name (optional)', chooseLang:'Choose language',
  menu:'Menu', mNews:'News', mGroups:'Dharma discussion groups', mContact:'Contact', mUpd:'Check for updates',
  noNews:'No news yet', noLinks:'No links yet', noContact:'No contact info yet', addNews:'Add news', editNews:'Edit news', addLink:'Add link', editLink:'Edit link', editContact:'Edit contact info',
  body:'News text', updating:'Updating…', updated:'Up to date. You have the latest content', offUpd:'No internet, so updates can\'t be checked', newerQ:'A new version is available. Load it now?', contactHint:'Phone, Facebook, WhatsApp, address …', linkName:'Website or group name',
  bigT:'This file is over '+MAXMB+' MB, too big for the app to store. Add it as a Google Drive link instead:', bigS1:'Open the Google Drive app, tap ＋ and upload this file', bigS2:'Tap ⋮ on the file > Share > General access: Anyone with the link', bigS3:'Tap Copy link, then paste it in the link box below'
 }
};
const KEYSTEPS = {
 lo: ['ເປີດລິ້ງນີ້ ແລ້ວເຂົ້າລະບົບ GitHub: <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">ສ້າງກະແຈໃໝ່</a>',
      'Token name: ໃສ່ <code>dhammawong</code> · Expiration: ເລືອກ 1 ປີ (ຫຼື No expiration)',
      'Repository access: ເລືອກ <code>Only select repositories</code> ແລ້ວເລືອກ <code>REPO</code>',
      'Permissions › Repository permissions › <code>Contents</code> ເລືອກ <code>Read and write</code>',
      'ກົດ <code>Generate token</code> ແລ້ວກັອບປີ້ກະແຈ (ຂຶ້ນຕົ້ນດ້ວຍ github_pat_) ມາວາງໃນຊ່ອງຂ້າງເທິງ'],
 th: ['เปิดลิงก์นี้แล้วเข้าสู่ระบบ GitHub: <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">สร้างกุญแจใหม่</a>',
      'Token name: ใส่ <code>dhammawong</code> · Expiration: เลือก 1 ปี (หรือ No expiration)',
      'Repository access: เลือก <code>Only select repositories</code> แล้วเลือก <code>REPO</code>',
      'Permissions › Repository permissions › <code>Contents</code> เลือก <code>Read and write</code>',
      'กด <code>Generate token</code> แล้วคัดลอกกุญแจ (ขึ้นต้นด้วย github_pat_) มาวางในช่องด้านบน'],
 en: ['Open this link and sign in to GitHub: <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">make a new key</a>',
      'Token name: type <code>dhammawong</code> · Expiration: choose 1 year (or No expiration)',
      'Repository access: choose <code>Only select repositories</code> and pick <code>REPO</code>',
      'Permissions › Repository permissions › <code>Contents</code> choose <code>Read and write</code>',
      'Tap <code>Generate token</code>, copy the key (it starts with github_pat_) and paste it in the box above']
};

/* ---------- storage ---------- */
const LS = {
 get(k, d) { try { const v = localStorage.getItem('dw.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
 set(k, v) { try { localStorage.setItem('dw.' + k, JSON.stringify(v)); } catch (e) {} },
 del(k) { try { localStorage.removeItem('dw.' + k); } catch (e) {} }
};
let _db;
function db() { return _db || (_db = new Promise((res, rej) => { const r = indexedDB.open('dhammawong', 1); r.onupgradeneeded = () => r.result.createObjectStore('files'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
async function idb(mode, fn) { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction('files', mode); const rq = fn(tx.objectStore('files')); tx.oncomplete = () => res(rq && rq.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error); }); }
const fget = k => idb('readonly', s => s.get(k)), fput = (k, v) => idb('readwrite', s => s.put(v, k)), fdel = k => idb('readwrite', s => s.delete(k)), fkeys = () => idb('readonly', s => s.getAllKeys());

/* ---------- state ---------- */
function repoInfo() {
 const h = location.hostname, p = location.pathname.split('/').filter(Boolean);
 if (h.endsWith('.github.io')) return { o: h.split('.')[0], r: (p[0] && !/\.html?$/.test(p[0])) ? p[0] : h };
 return LS.get('repo', { o: 'kansongkan7777-wq', r: 'dhammawong' });
}
const R = repoInfo();
const API = 'https://api.github.com/repos/' + R.o + '/' + R.r;
let lang = LS.get('lang', /^th/i.test(navigator.language || '') ? 'th' : 'lo');
if (!['lo', 'th', 'en'].includes(lang)) lang = 'lo';
/* ---------- opening splash: gold logo, app name, the owner's tagline in Lao ---------- */
const APPNAME = { lo: 'ທັມມະວົງສ໌', th: 'ธรรมะวงศ์', en: 'Dhammawong' };
const TAGLINE = 'ລວບລວມ ເຜີຍແຜ່ ຊົງຈຳໄວ້ ຊຶ່ງຄຳສອນຂອງພຣະພຸດທະເຈົ້າ';
(function splash() {
 const sp = document.getElementById('splash'); if (!sp) return;
 document.getElementById('spName').textContent = APPNAME[lang];
 document.getElementById('spQ').textContent = TAGLINE;
 let gone = false;
 const hide = () => { if (gone) return; gone = true; sp.classList.add('out'); setTimeout(() => sp.remove(), 600); };
 sp.addEventListener('click', hide);
 setTimeout(hide, window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 1200 : 3000);
})();
let tok = LS.get('tok', '');
let owner = !!tok;
let tab = LS.get('tab', 'books');
let catSel = LS.get('catSel', 'all');
let favs = new Set(LS.get('favs', []));
let pos = LS.get('pos', {});
let DL = new Set();
let C = null;
const t = k => (L[lang] && L[lang][k]) || L.lo[k] || k;
const LANGS = [['lo', 'ພາສາລາວ', 'ລາວ'], ['th', 'ภาษาไทย', 'ไทย'], ['en', 'English', 'EN']];
const nm = o => !o ? '' : typeof o === 'string' ? o : (o[lang] || o.lo || o.th || '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function hue(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function defCat() {
 return { v: 1, app: { name: { lo: 'ທັມມະວົງສ໌', th: 'ธรรมะวงศ์' } },
  cats: [{ id: 'lao', name: { lo: 'ປຶ້ມລາວ', th: 'หนังสือลาว', en: 'Lao books' } }, { id: 'thai', name: { lo: 'ປຶ້ມໄທ', th: 'หนังสือไทย', en: 'Thai books' } }],
  books: [], albums: [], tracks: [], yt: [], menu: { news: [], groups: [], contact: '' } };
}
function normalize(c) { const d = defCat(); for (const k of ['app', 'cats', 'books', 'albums', 'tracks', 'yt', 'menu']) if (!c[k]) c[k] = d[k]; for (const k of ['news', 'groups']) if (!Array.isArray(c.menu[k])) c.menu[k] = []; if (typeof c.menu.contact !== 'string') c.menu.contact = ''; if (!c.app.name) c.app.name = d.app.name; for (const x of c.cats) { const dc = d.cats.find(y => y.id === x.id); if (dc && x.name && typeof x.name === 'object' && !x.name.en) x.name.en = dc.name.en; } return c; }
const catOf = id => C.cats.find(c => c.id === id);
const albumOf = id => C.albums.find(a => a.id === id);
const tracksOf = id => C.tracks.filter(x => x.al === id);

/* ---------- ui helpers ---------- */
let toastT;
function toast(msg, ms = 2600) { const e = $('#toast'); e.textContent = msg; e.classList.remove('hide'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.add('hide'), ms); }
function busy(msg) { const e = $('#busy'); if (msg === false) { e.classList.add('hide'); return; } $('#busyT').textContent = msg; e.classList.remove('hide'); }
const IC = {
 play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
 pause: '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
 heart: '<svg viewBox="0 0 24 24"><path d="M12 21l-1.4-1.3C5.4 15 2 12 2 8.3 2 5.3 4.4 3 7.4 3c1.7 0 3.4.8 4.6 2.1A6.2 6.2 0 0 1 16.6 3C19.6 3 22 5.3 22 8.3c0 3.7-3.4 6.7-8.6 11.4z"/></svg>',
 heartO: '<svg viewBox="0 0 24 24"><path d="M16.6 3c-1.7 0-3.4.8-4.6 2.1A6.2 6.2 0 0 0 7.4 3C4.4 3 2 5.3 2 8.3c0 3.7 3.4 6.7 8.6 11.4L12 21l1.4-1.3C18.6 15 22 12 22 8.3 22 5.3 19.6 3 16.6 3zm-4.5 15.3h-.2C7.1 14 4 11.2 4 8.3 4 6.4 5.5 5 7.4 5c1.5 0 3 1 3.5 2.3h2.2C13.6 6 15.1 5 16.6 5 18.5 5 20 6.4 20 8.3c0 2.9-3.1 5.7-7.9 10z"/></svg>',
 dl: '<svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5zm14-11h-4V3H9v6H5l7 7z"/></svg>',
 done: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8z"/></svg>',
 more: '<svg viewBox="0 0 24 24"><path d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
 back: '<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
 chev: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 6 8.6 7.4 13.2 12l-4.6 4.6L10 18l6-6z"/></svg>',
 prev: '<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
 next: '<svg viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6zM16 6h2v12h-2z"/></svg>',
 rew: '<svg viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" font-family="sans-serif" font-weight="700">15</text></svg>',
 fwd: '<svg viewBox="0 0 24 24"><path d="M12 5V1l5 5-5 5V7a6 6 0 1 0 6 6h2a8 8 0 1 1-8-8z"/><text x="12" y="16" font-size="6.5" text-anchor="middle" font-family="sans-serif" font-weight="700">15</text></svg>',
 edit: '<svg viewBox="0 0 24 24"><path d="M3 17.3V21h3.8L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z"/></svg>',
 del: '<svg viewBox="0 0 24 24"><path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"/></svg>',
 up: '<svg viewBox="0 0 24 24"><path d="M7.4 15.4 12 10.8l4.6 4.6L18 14l-6-6-6 6z"/></svg>',
 down: '<svg viewBox="0 0 24 24"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
 book: '<svg viewBox="0 0 24 24"><path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 4h5v8l-2.5-1.5L6 12z"/></svg>',
 note: '<svg viewBox="0 0 24 24"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3z"/></svg>',
 yt: '<svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" fill="#fff"/><path d="M10 15V9l5.2 3z" fill="#e33"/></svg>',
 news: '<svg viewBox="0 0 24 24"><path d="M20 3H4a1 1 0 0 0-1 1v15a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V4a1 1 0 0 0-1-1zm-1 16H5V5h14zM7 7h10v3H7zm0 5h4v5H7zm6 0h4v1.5h-4zm0 3.5h4V17h-4z"/></svg>',
 chat: '<svg viewBox="0 0 24 24"><path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0h-1c1.2.8 2 1.9 2 3.5V19h6v-2.5c0-2.3-4.7-3.5-7-3.5z"/></svg>',
 phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1z"/></svg>',
 globe: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z"/></svg>',
 sync: '<svg viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6a6 6 0 0 1 5.2 9l1.5 1.5A8 8 0 0 0 12 4zm0 14a6 6 0 0 1-5.2-9L5.3 7.5A8 8 0 0 0 12 20v3l4-4-4-4z"/></svg>',
 add: '<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>',
 share: '<svg viewBox="0 0 24 24"><path d="M18 16a3 3 0 0 0-2 .8l-7.1-4.1a3 3 0 0 0 0-1.4L16 7.2A3 3 0 1 0 15 5l-7 4.1a3 3 0 1 0 0 5.8l7.1 4.2A3 3 0 1 0 18 16z"/></svg>'
};
function sheet(html, opts = {}) {
 const s = document.createElement('div'); s.className = opts.drawer ? 'scrim dr' : 'scrim';
 s.innerHTML = opts.drawer ? '<div class="drawer">' + html + '</div>' : '<div class="sheet"><div class="grab"></div>' + html + '</div>';
 document.body.appendChild(s);
 const close = () => { s.remove(); opts.onClose && opts.onClose(); };
 s.addEventListener('click', e => { if (e.target === s && !opts.sticky) done(s); });
 s.close = close; s.q = sel => s.querySelector(sel);
 pushH({ sh: 1 }); s._pop = true;
 stack.push(s);
 return s;
}
const stack = [];
function closeTop() { const s = stack.pop(); if (s) { s.close ? s.close() : s.remove(); return true; } return false; }
/* history: each open layer owns one history entry so the phone's back button closes it.
   Closing in code drops the entry a moment later; a layer opened right after reuses it instead. */
let skipPop = 0, pendBack = 0, pendT = 0;
window.addEventListener('popstate', () => { if (skipPop > 0) { skipPop--; return; } closeTop(); });
function dropEntry() { pendBack++; if (!pendT) pendT = setTimeout(() => { const n = pendBack; pendBack = 0; pendT = 0; if (n > 0) { skipPop++; history.go(-n); } }, 0); }
function pushH(st) { if (pendBack > 0) { pendBack--; history.replaceState(st, ''); return; } history.pushState(st, ''); }
function done(s) { const i = stack.indexOf(s); if (i >= 0) { stack.splice(i, 1); s.close ? s.close() : s.remove(); dropEntry(); } }
function confirmDel(name) { return confirm(t('confirmDel') + (name ? '\n' + name : '')); }
function fileBox(id, label, accept, multiple) { return `<div class="filebox" id="${id}Box"><span id="${id}L">${esc(label)}</span><input type="file" id="${id}" accept="${accept}" ${multiple ? 'multiple' : ''}></div>`; }
function fmtMB(n) { return (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + ' MB'; }
function fmtT(s) { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); }

/* ---------- files ---------- */
const urlCache = new Map();
async function srcOf(path) {
 if (!path) return '';
 if (/^(https?:|blob:|data:)/.test(path)) return path;
 if (DL.has(path)) {
  if (urlCache.has(path)) return urlCache.get(path);
  const b = await fget(path).catch(() => null);
  if (b) { const u = URL.createObjectURL(b); urlCache.set(path, u); return u; }
 }
 return path;
}
async function blobOf(path) {
 if (DL.has(path)) { const b = await fget(path).catch(() => null); if (b) return b; }
 const r = await fetch(path); if (!r.ok) throw new Error(r.status); return r.blob();
}
async function download(path) {
 const r = await fetch(path, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
 const b = await r.blob(); await fput(path, b); DL.add(path);
 try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
}
async function undownload(path) { await fdel(path); DL.delete(path); const u = urlCache.get(path); if (u) { URL.revokeObjectURL(u); urlCache.delete(path); } }
function hydrate(root = document) {
 root.querySelectorAll('img[data-p]').forEach(async im => { const p = im.dataset.p; im.removeAttribute('data-p'); im.src = await srcOf(p); });
}
const COVH = [8, 28, 350, 165, 215, 285, 40];
function coverHTML(it, cls = '') {
 if (it.cover) return `<div class="cv pic ${cls}"><img class="cvi" data-p="${esc(it.cover)}" alt="" loading="lazy"></div>`;
 return `<div class="cv auto ${cls}" style="--h:${COVH[hue(it.id) % COVH.length]}"><span class="ct">${esc(it.t)}</span><img class="em" src="icons/logo.png" alt=""></div>`;
}
function readFileB64(b) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(b); }); }
function resizeImg(file, max = 600) {
 return new Promise((res, rej) => {
  const u = URL.createObjectURL(file), im = new Image();
  im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
   const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? res(b) : rej(new Error('img')), 'image/jpeg', .84); };
  im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); }; im.src = u;
 });
}
const extOf = n => { const m = /\.([a-z0-9]{1,5})$/i.exec(n || ''); return m ? m[1].toLowerCase() : ''; };

/* ---------- GitHub (owner only) ---------- */
async function gh(path, opt = {}) {
 const r = await fetch(API + path, { cache: 'no-store', ...opt, headers: { 'Accept': 'application/vnd.github+json', 'Authorization': 'Bearer ' + tok, ...(opt.body ? { 'Content-Type': 'application/json' } : {}) } });
 if (!r.ok) { let m = ''; try { m = (await r.json()).message || ''; } catch (e) {} const er = new Error('GitHub ' + r.status + (m ? ': ' + m : '')); er.status = r.status; throw er; }
 return r.status === 204 ? null : r.json();
}
async function verifyKey(k) {
 const r = await fetch(API, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + k } });
 if (!r.ok) return false;
 const j = await r.json(); LS.set('br', j.default_branch || 'main');
 return !!(j.permissions && j.permissions.push);
}
function b64utf8(s) { const bin = atob(String(s).replace(/\s/g, '')); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); }
async function ghCatalog() {
 try { const j = await gh('/contents/catalog.json?ref=' + LS.get('br', 'main')); return normalize(JSON.parse(b64utf8(j.content))); }
 catch (e) { if (e.status === 404) return defCat(); throw e; }
}
async function ghCommit(files, msg, prog) {
 const br = LS.get('br', 'main');
 const ref = await gh('/git/ref/heads/' + br);
 const head = ref.object.sha, cm = await gh('/git/commits/' + head);
 let dels = files.filter(f => f.del);
 if (dels.length) {
  const tr = await gh('/git/trees/' + cm.tree.sha + '?recursive=1');
  const have = new Set((tr.tree || []).map(x => x.path));
  dels = dels.filter(f => have.has(f.path));
 }
 const ups = files.filter(f => f.blob), tree = [];
 let i = 0;
 for (const f of ups) {
  prog && prog(++i, ups.length, f.name || '');
  const bl = await gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: await readFileB64(f.blob), encoding: 'base64' }) });
  tree.push({ path: f.path, mode: '100644', type: 'blob', sha: bl.sha });
 }
 for (const f of files) if (f.text != null) tree.push({ path: f.path, mode: '100644', type: 'blob', content: f.text });
 for (const f of dels) tree.push({ path: f.path, mode: '100644', type: 'blob', sha: null });
 const nt = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: cm.tree.sha, tree }) });
 const nc = await gh('/git/commits', { method: 'POST', body: JSON.stringify({ message: msg, tree: nt.sha, parents: [head] }) });
 await gh('/git/refs/heads/' + br, { method: 'PATCH', body: JSON.stringify({ sha: nc.sha }) });
 return nc.sha;
}
/* op(catalog) changes the fresh catalog and returns the files to add/remove */
async function save(op, msg) {
 if (!owner) return false;
 if (!navigator.onLine) { alert(t('needOnline')); return false; }
 busy(t('saving'));
 try {
  let files;
  for (let a = 0; a < 2; a++) {
   const c = await ghCatalog();
   files = (await op(c)) || [];
   c.updated = new Date().toISOString();
   const all = files.concat([{ path: 'catalog.json', text: JSON.stringify(c, null, 1) }]);
   try { await ghCommit(all, msg || 'update', (i, n, name) => busy(t('uploading') + ' ' + i + '/' + n + (name ? '\n' + name : ''))); C = c; LS.set('cat', c); break; }
   catch (e) { if (e.status === 422 && a === 0) continue; throw e; }
  }
  for (const f of files) {
   if (f.blob) { try { await fput(f.path, f.blob); DL.add(f.path); } catch (e) {} }
   if (f.del && DL.has(f.path)) await undownload(f.path).catch(() => {});
  }
  render(); toast(t('savedNote'), 4000); return true;
 } catch (e) { console.error(e); alert(t('saveErr') + '\n' + e.message); return false; }
 finally { busy(false); }
}
function tooBig(f) { if (f && f.size > MAXMB * 1048576) { alert(t('tooBig') + '\n' + f.name + ' (' + fmtMB(f.size) + ')'); return true; } return false; }

/* ---------- catalog load ---------- */
async function loadCatalog() {
 let c = null;
 if (owner && navigator.onLine) { try { c = await ghCatalog(); } catch (e) { if (e.status === 401) { toast(t('keyBad'), 5000); } } }
 if (!c) { try { const r = await fetch('catalog.json', { cache: 'no-store' }); if (r.ok) c = await r.json(); } catch (e) {} }
 if (!c) c = LS.get('cat', null);
 C = normalize(c || defCat()); LS.set('cat', C);
}

/* ---------- render ---------- */
function applyLang() {
 const lb = $('#langL'); if (lb) lb.textContent = (LANGS.find(x => x[0] === lang) || LANGS[0])[2];
 document.documentElement.lang = lang;
 qa('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
 qa('[data-tp]').forEach(e => e.placeholder = t(e.dataset.tp));
 const an = nm(C.app.name) || 'ທັມມະວົງສ໌'; $('#appName').textContent = an; document.title = an;
}
function render() {
 applyLang();
 $('#ownerBadge').classList.toggle('hide', !owner);
 qa('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
 ['audio', 'books', 'yt'].forEach(v => $('#v-' + v).classList.toggle('hide', v !== tab));
 $('#fab').classList.toggle('hide', !owner);
 if (tab === 'books') rBooks(); else if (tab === 'audio') rAudio(); else rYt();
 const pg = $('#albumPage'); if (pg) rAlbumPage(pg.dataset.id, pg.dataset.kind);
 $('#offbar').classList.toggle('hide', navigator.onLine);
}
function emptyHTML(k) { return `<div class="empty"><div class="eart"><img src="icons/logo.png" alt=""></div><div>${esc(t(k))}</div>${owner ? `<div class="note">${esc(t('ownerAdd'))}</div>` : ''}</div>`; }
function rBooks() {
 const cats = $('#cats');
 if (catSel !== 'all' && !catOf(catSel)) catSel = 'all';
 cats.innerHTML = `<button class="chip ${catSel === 'all' ? 'on' : ''}" data-c="all">${esc(t('all'))}</button>` +
  C.cats.map(c => `<button class="chip ${catSel === c.id ? 'on' : ''}" data-c="${esc(c.id)}">${esc(nm(c.name))}</button>`).join('') +
  (owner ? `<button class="chip add" data-c="+">✎ ${esc(t('manageCats'))}</button>` : '');
 const q = ($('#bq').value || '').trim().toLowerCase();
 const list = C.books.filter(b => catSel === 'all' || b.cat === catSel).filter(b => !q || (b.t + ' ' + (b.a || '')).toLowerCase().includes(q));
 const body = $('#bBody');
 if (!C.books.length) { body.innerHTML = emptyHTML('noBooks'); return; }
 if (!list.length) { body.innerHTML = `<div class="empty">${esc(t('noFound'))}</div>`; return; }
 const card = b => { const pc = progPct(b.id); return `<button class="bk" data-b="${esc(b.id)}">${coverHTML(b, 'book')}${pc ? `<div class="pb"><i style="width:${pc}%"></i></div>` : ''}<div class="t">${esc(b.t)}</div>${b.file && DL.has(b.file) ? `<div class="dl">● ${esc(t('downloaded'))}</div>` : ''}</button>`; };
 const cont = C.books.filter(b => prog[b.id] && progPct(b.id) < 100 && prog[b.id].p > (prog[b.id].n === 100 ? 1 : 1)).sort((x, y) => prog[y.id].ts - prog[x.id].ts).slice(0, 12);
 const shelf = (!q && catSel === 'all' && cont.length) ? `<div class="secT">${esc(t('cont'))}</div><div class="shelf">${cont.map(card).join('')}</div>` : '';
 if (catSel === 'all' && !q && C.cats.length > 1) {
  body.innerHTML = C.cats.concat([{ id: '__none', name: '' }]).map(c => {
   const bs = list.filter(b => c.id === '__none' ? !catOf(b.cat) : b.cat === c.id); if (!bs.length) return '';
   return (c.name ? `<div class="secT">${esc(nm(c.name))} · ${bs.length}</div>` : '<div class="secT">—</div>') + `<div class="grid">${bs.map(card).join('')}</div>`;
  }).join('');
  body.innerHTML = shelf + body.innerHTML;
 } else body.innerHTML = shelf + `<div class="grid">${list.map(card).join('')}</div>`;
 hydrate(body);
}
function rAudio() {
 const q = ($('#aq').value || '').trim().toLowerCase();
 const favN = C.tracks.filter(x => favs.has(x.id)).length, dlN = C.tracks.filter(x => x.file && DL.has(x.file)).length;
 let h = `<button class="row" data-open="favs"><span class="ic">${IC.heart}</span><span class="tt"><b>${esc(t('favs'))}</b><small>${favN} ${esc(t('clips'))}</small></span><span class="chev">${IC.chev}</span></button>
  <button class="row" data-open="dls"><span class="ic">${IC.dl}</span><span class="tt"><b>${esc(t('downloads'))}</b><small>${dlN} ${esc(t('clips'))}</small></span><span class="chev">${IC.chev}</span></button>`;
 const list = C.albums.filter(a => !q || (a.t + ' ' + (a.a || '') + ' ' + tracksOf(a.id).map(x => x.t).join(' ')).toLowerCase().includes(q));
 if (!C.albums.length) h += emptyHTML('noAlbums');
 else if (!list.length) h += `<div class="empty">${esc(t('noFound'))}</div>`;
 else h += '<div style="margin-top:8px">' + list.map(a => `<button class="alb" data-al="${esc(a.id)}">${coverHTML(a, 'sm')}<span class="tt"><b>${esc(a.t)}</b><small>${esc(a.a || '')}${a.a ? ' · ' : ''}${tracksOf(a.id).length} ${esc(t('clips'))}</small></span><span class="chev">${IC.chev}</span></button>`).join('') + '</div>';
 $('#aBody').innerHTML = h; hydrate($('#aBody'));
}
function ytParse(u) {
 let x; try { x = new URL(u.trim()); } catch (e) { return { kind: 'link' }; }
 const h = x.hostname.replace(/^www\.|^m\./, '');
 if (h === 'youtu.be') return { kind: 'video', vid: x.pathname.slice(1).split('/')[0] };
 if (/youtube\.com$/.test(h)) {
  const p = x.pathname;
  if (x.searchParams.get('v')) return { kind: 'video', vid: x.searchParams.get('v'), list: x.searchParams.get('list') || '' };
  let m = /^\/(shorts|live|embed)\/([\w-]{6,})/.exec(p); if (m) return { kind: 'video', vid: m[2] };
  if (p.startsWith('/playlist') && x.searchParams.get('list')) return { kind: 'playlist', list: x.searchParams.get('list') };
  if (/^\/(@|channel\/|c\/|user\/)/.test(p)) return { kind: 'channel' };
 }
 return { kind: 'link' };
}
function rYt() {
 const b = $('#yBody');
 if (!C.yt.length) { b.innerHTML = emptyHTML('noYt'); return; }
 b.innerHTML = C.yt.map(y => {
  const p = ytParse(y.url);
  const th = p.vid ? `<span class="th" style="background-image:url('https://i.ytimg.com/vi/${esc(p.vid)}/hqdefault.jpg')">${IC.yt}</span>` : `<span class="th ${p.kind === 'channel' ? 'ch' : ''}">${IC.yt}</span>`;
  const kind = p.kind === 'video' ? t('video') : p.kind === 'channel' ? t('channel') : p.kind === 'playlist' ? t('playlist') : 'YouTube';
  return `<div class="yt"><button style="display:flex;gap:12px;align-items:center;flex:1;min-width:0" data-y="${esc(y.id)}">${th}<span class="tt"><b>${esc(y.t || y.url)}</b><small>${esc(kind)}</small></span></button>${owner ? `<button class="ib" data-ym="${esc(y.id)}">${IC.more}</button>` : ''}</div>`;
 }).join('');
}

/* ---------- books ---------- */
function bookSheet(id) {
 const b = C.books.find(x => x.id === id); if (!b) return;
 const cat = catOf(b.cat), isDl = b.file && DL.has(b.file);
 const kind = b.type === 'pdf' ? t('kPdf') : b.type === 'text' ? t('kText') : t('kLink');
 const s = sheet(`<div class="det">${coverHTML(b, 'book')}<div><h3>${esc(b.t)}</h3><p>${esc(b.a || '')}</p><p>${esc(cat ? nm(cat.name) : '')} · ${esc(kind)}</p></div></div>
  <button class="btn pri" id="rd">${IC.book} ${esc(b.type === 'link' ? t('open') : (prog[b.id] && progPct(b.id) > 0 && progPct(b.id) < 100) ? t('cont') + (b.type === 'pdf' ? ' · ' + t('page') + ' ' + prog[b.id].p : ' · ' + progPct(b.id) + '%') : t('read'))}</button>
  ${b.file ? `<button class="btn" id="dlb">${isDl ? IC.done + ' ' + esc(t('downloaded')) + ' · ' + esc(t('removeDl')) : IC.dl + ' ' + esc(t('download'))}</button>` : ''}
  ${b.type === 'pdf' ? `<button class="btn" id="sv">${IC.dl} ${esc(t('savePhone'))}</button>` : ''}
  ${owner ? `<div class="btns"><button class="btn" id="ed">${IC.edit} ${esc(t('edit'))}</button><button class="btn red" id="dx">${IC.del} ${esc(t('del'))}</button></div>` : ''}`);
 hydrate(s);
 s.q('#rd').onclick = () => { done(s); openBook(b); };
 const dlb = s.q('#dlb');
 if (dlb) dlb.onclick = async () => {
  if (DL.has(b.file)) { await undownload(b.file); done(s); render(); return; }
  busy(t('loading')); try { await download(b.file); if (b.cover && !DL.has(b.cover)) await download(b.cover).catch(() => {}); toast(t('dlOk')); } catch (e) { alert(t('dlFail') + ' ' + e.message); } busy(false); done(s); render();
 };
 const sv = s.q('#sv');
 if (sv) sv.onclick = async () => {
  busy(t('loading'));
  try { const bl = await blobOf(b.file); const u = URL.createObjectURL(bl); const a = document.createElement('a'); a.href = u; a.download = (b.t || 'book').replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.pdf'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast(t('savedPhone'), 4000); }
  catch (e) { alert(t('dlFail') + ' ' + e.message); }
  busy(false);
 };
 if (owner) {
  s.q('#ed').onclick = () => { done(s); bookForm(b.id); };
  s.q('#dx').onclick = async () => {
   if (!confirmDel(b.t)) return; done(s);
   await save(c => { const x = c.books.find(y => y.id === b.id); c.books = c.books.filter(y => y.id !== b.id); return x ? [x.file, x.cover].filter(Boolean).map(p => ({ path: p, del: true })) : []; }, 'delete book');
  };
 }
}
async function bookForm(id) {
 const b = id ? C.books.find(x => x.id === id) : null;
 let type = b ? b.type : 'pdf';
 const catOpts = C.cats.map(c => `<option value="${esc(c.id)}" ${(b ? b.cat : (catSel !== 'all' ? catSel : C.cats[0] && C.cats[0].id)) === c.id ? 'selected' : ''}>${esc(nm(c.name))}</option>`).join('');
 const s = sheet(`<h2>${esc(t(b ? 'editBook' : 'addBook'))}</h2>
  <div class="fld"><label>${esc(t('title'))} *</label><input id="fT" value="${esc(b ? b.t : '')}"></div>
  <div class="fld"><label>${esc(t('author'))}</label><input id="fA" value="${esc(b ? b.a || '' : '')}"></div>
  <div class="fld"><label>${esc(t('category'))}</label><select id="fC">${catOpts}</select></div>
  <div class="fld"><label>${esc(t('kind'))}</label><div class="seg" id="fK"><button data-k="pdf">${esc(t('kPdf'))}</button><button data-k="text">${esc(t('kText'))}</button><button data-k="link">${esc(t('kLink'))}</button></div></div>
  <div class="fld" id="kpdf">${fileBox('fP', t('pickPdf'), 'application/pdf,.pdf')}${b && b.type === 'pdf' ? `<div class="note">${esc(t('keepFile'))}</div>` : ''}</div>
  <div class="fld" id="ktext"><label>${esc(t('text'))}</label><textarea id="fX"></textarea><div class="note" id="fXn"></div></div>
  <div class="bighelp hide" id="bigH"></div>
  <div class="fld" id="klink"><label>${esc(t('url'))}</label><input id="fU" type="url" inputmode="url" value="${esc(b && b.type === 'link' ? b.url : '')}"></div>
  <div class="fld"><label>${esc(t('cover'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${b && b.cover ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fVx" style="width:auto"> ${esc(t('noCover'))}</label>` : ''}</div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 const setK = k => { type = k; s.querySelectorAll('#fK button').forEach(x => x.classList.toggle('on', x.dataset.k === k)); ['pdf', 'text', 'link'].forEach(x => s.q('#k' + x).classList.toggle('hide', x !== k)); if (k !== 'link') s.q('#bigH').classList.add('hide'); };
 s.querySelectorAll('#fK button').forEach(x => x.onclick = () => setK(x.dataset.k)); setK(type);
 s.q('#fP').onchange = e => { const f = e.target.files[0]; s.q('#fPL').innerHTML = f ? `<b>${esc(f.name)}</b> · ${fmtMB(f.size)}` : esc(t('pickPdf')); if (f && !s.q('#fT').value.trim()) s.q('#fT').value = f.name.replace(/\.pdf$/i, '').replace(/[_]+/g, ' ');
  const big = !!(f && f.size > MAXMB * 1048576), h = s.q('#bigH');
  h.innerHTML = big ? `<b>${esc(f.name)} · ${fmtMB(f.size)}</b><p>${esc(t('bigT'))}</p><ol><li>${esc(t('bigS1'))}</li><li>${esc(t('bigS2'))}</li><li>${esc(t('bigS3'))}</li></ol>` : '';
  h.classList.toggle('hide', !big);
  if (big) { e.target.value = ''; setK('link'); s.q('#fU').focus(); } };
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 const fx = s.q('#fX'); fx.oninput = () => s.q('#fXn').textContent = fx.value.length.toLocaleString() + ' ' + t('words');
 if (b && b.type === 'text' && b.file) { fx.value = t('loading'); try { fx.value = await (await blobOf(b.file)).text(); } catch (e) { fx.value = ''; } fx.oninput(); }
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const title = s.q('#fT').value.trim(); if (!title) { alert(t('need') + ' ' + t('title')); return; }
  const pf = s.q('#fP').files[0], vf = s.q('#fV').files[0], url = s.q('#fU').value.trim(), txt = fx.value;
  if (type === 'pdf' && !pf && !(b && b.type === 'pdf' && b.file)) { alert(t('need') + ' ' + t('kPdf')); return; }
  if (type === 'pdf' && pf && !/\.pdf$/i.test(pf.name) && pf.type !== 'application/pdf') { alert(t('fileBadType') + ' PDF'); return; }
  if (type === 'link' && !/^https?:\/\//i.test(url)) { alert(t('need') + ' ' + t('url')); return; }
  if (type === 'text' && !txt.trim()) { alert(t('need') + ' ' + t('text')); return; }
  if (type === 'pdf' && tooBig(pf)) return;
  let cvBlob = null; if (vf) { try { cvBlob = await resizeImg(vf); } catch (e) { cvBlob = null; } }
  const noCv = s.q('#fVx') && s.q('#fVx').checked;
  const fields = { t: title, a: s.q('#fA').value.trim(), cat: s.q('#fC').value };
  done(s);
  await save(c => {
   const files = [];
   let x = id ? c.books.find(y => y.id === id) : null;
   if (!x) { x = { id: id || uid(), added: Date.now() }; c.books.push(x); }
   Object.assign(x, fields);
   const oldFile = x.file;
   if (type === 'pdf') {
    if (pf) { x.file = 'files/books/' + x.id + '-' + Date.now().toString(36) + '.pdf'; files.push({ path: x.file, blob: pf, name: pf.name }); }
    delete x.url;
   } else if (type === 'text') {
    x.file = 'files/books/' + x.id + '-' + Date.now().toString(36) + '.txt'; files.push({ path: x.file, blob: new Blob([txt], { type: 'text/plain;charset=utf-8' }), name: title }); delete x.url;
   } else { x.url = url; delete x.file; }
   x.type = type;
   if (oldFile && oldFile !== x.file) files.push({ path: oldFile, del: true });
   if (cvBlob) { if (x.cover) files.push({ path: x.cover, del: true }); x.cover = 'files/covers/' + x.id + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: x.cover, blob: cvBlob, name: 'cover' }); }
   else if (noCv && x.cover) { files.push({ path: x.cover, del: true }); delete x.cover; }
   return files;
  }, (id ? 'edit book: ' : 'add book: ') + title);
 };
}

/* reader */
let pdfjs = null;
async function getPdfjs() { if (!pdfjs) { pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.min.mjs', location.href).href; } return pdfjs; }
let prog = LS.get('prog', {});
function setProg(id, p, n) { prog[id] = { p, n, ts: Date.now() }; clearTimeout(setProg._t); setProg._t = setTimeout(() => LS.set('prog', prog), 600); }
function progPct(id) { const g = prog[id]; return g && g.n ? Math.min(100, Math.round(g.p / g.n * 100)) : 0; }
/* two-finger pinch on an element: onMove(scale, cx, cy) while pinching, onEnd(scale) after */
function pinch(el, onMove, onEnd) {
 let d0 = 0, sc = 1;
 const dist = e => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
 el.addEventListener('touchstart', e => { if (e.touches.length === 2) { d0 = dist(e); sc = 1; } }, { passive: true });
 el.addEventListener('touchmove', e => {
  if (e.touches.length === 2 && d0) { e.preventDefault(); sc = dist(e) / d0; const r = el.getBoundingClientRect();
   onMove(sc, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top); }
 }, { passive: false });
 const end = e => { if (d0 && e.touches.length < 2) { const s = sc; d0 = 0; sc = 1; onEnd(s); } };
 el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
}
async function openBook(b) {
 if (b.type === 'link') { window.open(b.url, '_blank', 'noopener'); return; }
 const r = document.createElement('div'); r.id = 'reader';
 const isPdf = b.type === 'pdf';
 r.innerHTML = `<div class="rbar"><button class="ib" id="rX">${IC.back}</button><b>${esc(b.t)}</b><small id="rP"></small>
  ${isPdf ? `<button class="ib" id="rO" title="mode"></button>` : ''}<button class="ib zb" id="rM">−</button><button class="ib zb" id="rL">+</button></div>
  <div id="rbody"><div id="rload">${esc(t('loading'))}</div></div>
  ${isPdf ? `<button class="pgnav l hide" id="rPrev">${IC.up}</button><button class="pgnav r hide" id="rNext">${IC.up}</button>` : ''}`;
 document.body.appendChild(r);
 let alive = true, doc = null;
 const shut = () => { if (!alive) return; alive = false; r.remove(); if (doc) doc.destroy(); window.removeEventListener('resize', onRs); };
 let onRs = () => {};
 pushH({ rd: 1 }); stack.push({ close: shut });
 r.querySelector('#rX').onclick = () => history.back();
 const body = r.querySelector('#rbody'), key = 'b:' + b.id;
 let blob;
 try { blob = await blobOf(b.file); } catch (e) { body.innerHTML = `<div id="rload">${esc(t('openErr'))}</div>`; return; }
 if (!alive) return;
 if (!isPdf) {
  let fs = LS.get('fs', 22);
  body.innerHTML = `<div class="txt"></div>`;
  const tx = body.firstChild; tx.textContent = await blob.text();
  const ap = () => { tx.style.fontSize = fs + 'px'; LS.set('fs', fs); };
  ap();
  r.querySelector('#rM').onclick = () => { fs = Math.max(16, fs - 2); ap(); };
  r.querySelector('#rL').onclick = () => { fs = Math.min(44, fs + 2); ap(); };
  let fs0 = fs, raf = 0;
  pinch(body, s => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { tx.style.fontSize = Math.max(16, Math.min(44, fs0 * s)) + 'px'; }); },
   s => { fs = Math.round(Math.max(16, Math.min(44, fs0 * s))); fs0 = fs; ap(); });
  const sp = pos[key]; if (sp) setTimeout(() => body.scrollTop = sp * body.scrollHeight, 60);
  const upd = () => { const f = body.scrollTop / Math.max(1, body.scrollHeight - body.clientHeight); pos[key] = body.scrollTop / Math.max(1, body.scrollHeight); savePosSoon(); r.querySelector('#rP').textContent = Math.round(f * 100) + '%'; setProg(b.id, Math.round(f * 100), 100); };
  body.onscroll = upd; setTimeout(upd, 100);
  return;
 }
 try {
  const lib = await getPdfjs();
  doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), standardFontDataUrl: new URL('vendor/standard_fonts/', location.href).href }).promise;
 } catch (e) { console.error(e); body.innerHTML = `<div id="rload">${esc(t('openErr'))}<br><small>${esc(e.message || '')}</small></div>`; return; }
 if (!alive) return;
 const n = doc.numPages, p1 = await doc.getPage(1), vp1 = p1.getViewport({ scale: 1 }), ratio = vp1.height / vp1.width;
 const ZMIN = 1, ZMAX = 3, clampZ = z => Math.max(ZMIN, Math.min(ZMAX, +(+z || 1).toFixed(2)));
 let zoom = clampZ(LS.get('zoom', 1)), mode = LS.get('rmode', 'v'); LS.set('zoom', zoom);
 body.innerHTML = '<div id="rin"></div>';
 const rin = body.firstChild, slots = [], pages = [];
 for (let i = 1; i <= n; i++) { const s = document.createElement('div'); s.className = 'slot'; const d = document.createElement('div'); d.className = 'pg'; d.dataset.n = i; d.innerHTML = `<span class="pn">${i}</span>`; s.appendChild(d); rin.appendChild(s); slots.push(s); pages.push(d); }
 const rendered = new Map();
 const layout = () => {
  body.classList.toggle('hmode', mode === 'h');
  const W = body.clientWidth, H = body.clientHeight;
  const base = mode === 'h' ? Math.min(W - 12, (H - 12) / ratio) : Math.min(W - 8, 1100);
  const w = Math.round(base * zoom);
  pages.forEach(d => { d.style.width = w + 'px'; d.style.height = Math.round(w * (d._r || ratio)) + 'px'; });
  slots.forEach(x => { x.style.width = mode === 'h' ? W + 'px' : ''; });
  r.querySelector('#rO').textContent = mode === 'h' ? '⇆' : '⇅';
  r.querySelector('#rPrev').classList.toggle('hide', mode !== 'h'); r.querySelector('#rNext').classList.toggle('hide', mode !== 'h');
 };
 const renderPage = async d => {
  const i = +d.dataset.n, w = d.clientWidth; if (!w || rendered.get(i) === w) return; rendered.set(i, w);
  const pg = await doc.getPage(i); if (!alive) return;
  const v0 = pg.getViewport({ scale: 1 }); d._r = v0.height / v0.width;
  const sc = w / v0.width * Math.min(window.devicePixelRatio || 1, 2.5);
  const vp = pg.getViewport({ scale: sc }); const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width); cv.height = Math.floor(vp.height);
  d.style.height = Math.round(w * d._r) + 'px';
  await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.catch(() => {});
  if (!alive || rendered.get(i) !== w) return;
  d.querySelectorAll('canvas').forEach(x => x.remove()); d.prepend(cv);
  // free far-away pages to keep memory low on old phones
  if (rendered.size > 14) { const k = cur(); for (const [j] of rendered) if (Math.abs(j - k) > 6) { rendered.delete(j); pages[j - 1].querySelectorAll('canvas').forEach(x => x.remove()); } }
 };
 const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) renderPage(e.target); }), { root: body, rootMargin: '120%' });
 const reobserve = () => pages.forEach(d => { io.unobserve(d); io.observe(d); });
 const cur = () => {
  if (mode === 'h') return Math.min(n, Math.max(1, Math.round(body.scrollLeft / Math.max(1, body.clientWidth)) + 1));
  const top = body.scrollTop + body.clientHeight / 3; let k = 1; for (const s of slots) { if (s.offsetTop <= top) k++; else break; } return Math.max(1, k - 1);
 };
 const upd = () => { const k = cur(); r.querySelector('#rP').textContent = k + ' / ' + n; pos[key] = k; savePosSoon(); setProg(b.id, k, n); };
 body.onscroll = upd;
 const goto = k => { k = Math.max(1, Math.min(n, k)); if (mode === 'h') body.scrollLeft = (k - 1) * body.clientWidth; else body.scrollTop = slots[k - 1].offsetTop - 6; };
 const relayout = (k = cur()) => { rendered.clear(); pages.forEach(d => d.querySelectorAll('canvas').forEach(x => x.remove())); layout(); goto(k); reobserve(); upd(); };
 const zb = () => { r.querySelector('#rM').disabled = zoom <= ZMIN; r.querySelector('#rL').disabled = zoom >= ZMAX; };
 // zoom to z, keeping the point (cx, cy) of the reading area still
 const zoomTo = (z, cx = body.clientWidth / 2, cy = body.clientHeight / 3) => {
  z = clampZ(z); const z0 = zoom; if (z === z0) { zb(); return; } const k = cur();
  const sc = mode === 'h' ? slots[k - 1] : body, sx = sc.scrollLeft + cx, sy = sc.scrollTop + cy;
  zoom = z; LS.set('zoom', zoom); rendered.clear(); pages.forEach(d => d.querySelectorAll('canvas').forEach(x => x.remove())); layout();
  if (mode === 'h') { goto(k); const s2 = slots[k - 1]; s2.scrollLeft = sx * z / z0 - cx; s2.scrollTop = sy * z / z0 - cy; }
  else { body.scrollLeft = sx * z / z0 - cx; body.scrollTop = sy * z / z0 - cy; }
  reobserve(); upd(); zb();
 };
 const setZoom = z => zoomTo(z);
 r.querySelector('#rM').onclick = () => setZoom(zoom - .25);
 r.querySelector('#rL').onclick = () => setZoom(zoom + .25);
 r.querySelector('#rO').onclick = () => { const k = cur(); mode = mode === 'h' ? 'v' : 'h'; LS.set('rmode', mode); zoom = 1; LS.set('zoom', 1); relayout(k); zb(); };
 r.querySelector('#rPrev').onclick = () => body.scrollTo({ left: (cur() - 2) * body.clientWidth, behavior: 'smooth' });
 r.querySelector('#rNext').onclick = () => body.scrollTo({ left: cur() * body.clientWidth, behavior: 'smooth' });
 // pinch zoom: scale the pages live, then re-render sharp at the new size
 let pc = [0, 0];
 pinch(body, (sc, cx, cy) => { pc = [cx, cy]; sc = Math.max(ZMIN / zoom, Math.min(ZMAX / zoom, sc)); rin.style.transformOrigin = (body.scrollLeft + cx) + 'px ' + (body.scrollTop + cy) + 'px'; rin.style.transform = 'scale(' + sc + ')'; },
  sc => { rin.style.transform = ''; zoomTo(zoom * sc, pc[0], pc[1]); });
 // double tap: fit the screen width <-> zoom in where tapped
 const dtap = (cx, cy) => zoomTo(zoom > 1.05 ? 1 : 2, cx, cy);
 let lt = 0, lx = 0, ly = 0, moved = false, lastTouch = 0;
 body.addEventListener('touchstart', e => { moved = e.touches.length > 1; }, { passive: true });
 body.addEventListener('touchmove', () => { moved = true; }, { passive: true });
 body.addEventListener('touchend', e => {
  lastTouch = Date.now(); if (moved || e.touches.length || e.changedTouches.length !== 1) { lt = 0; return; }
  const t0 = e.changedTouches[0], rc = body.getBoundingClientRect(), x = t0.clientX - rc.left, y = t0.clientY - rc.top, now = Date.now();
  if (now - lt < 320 && Math.hypot(x - lx, y - ly) < 40) { lt = 0; e.preventDefault(); dtap(x, y); } else { lt = now; lx = x; ly = y; }
 });
 body.addEventListener('dblclick', e => { if (Date.now() - lastTouch < 800) return; const rc = body.getBoundingClientRect(); dtap(e.clientX - rc.left, e.clientY - rc.top); });
 onRs = () => { if (alive) { clearTimeout(onRs._t); const k = cur(); onRs._t = setTimeout(() => relayout(k), 200); } };
 window.addEventListener('resize', onRs);
 layout(); reobserve(); zb();
 const start = pos[key] > 1 ? Math.min(n, pos[key]) : 1;
 requestAnimationFrame(() => { goto(start); upd(); if (start > 1) toast(t('cont') + ' · ' + t('page') + ' ' + start); });
}
let posT; function savePosSoon() { clearTimeout(posT); posT = setTimeout(() => LS.set('pos', pos), 800); }

/* ---------- categories ---------- */
function catsSheet() {
 const s = sheet(`<h2>${esc(t('manageCats'))}</h2><div id="cl"></div><button class="btn pri" id="ca">＋ ${esc(t('addCat'))}</button><button class="btn" id="cc">${esc(t('close'))}</button>`);
 const draw = () => {
  s.q('#cl').innerHTML = C.cats.map((c, i) => `<div class="trk"><span class="tt"><b>${esc(nm(c.name))}</b><small>${C.books.filter(b => b.cat === c.id).length} ${esc(t('bookN'))}</small></span>
   <button class="ib" data-u="${i}" ${i ? '' : 'disabled style="opacity:.3"'}>${IC.up}</button><button class="ib" data-e="${i}">${IC.edit}</button><button class="ib" data-d="${i}" style="color:var(--red)">${IC.del}</button></div>`).join('');
  s.q('#cl').querySelectorAll('[data-e]').forEach(x => x.onclick = () => catForm(C.cats[+x.dataset.e].id, s));
  s.q('#cl').querySelectorAll('[data-u]').forEach(x => x.onclick = async () => { const id = C.cats[+x.dataset.u].id; await save(c => { const i = c.cats.findIndex(y => y.id === id); if (i > 0) c.cats.splice(i - 1, 0, c.cats.splice(i, 1)[0]); }, 'reorder categories'); draw(); });
  s.q('#cl').querySelectorAll('[data-d]').forEach(x => x.onclick = async () => {
   const c0 = C.cats[+x.dataset.d]; if (C.books.some(b => b.cat === c0.id)) { alert(t('catNotEmpty')); return; }
   if (!confirmDel(nm(c0.name))) return; await save(c => { c.cats = c.cats.filter(y => y.id !== c0.id); }, 'delete category'); draw();
  });
 };
 draw(); s._draw = draw;
 s.q('#ca').onclick = () => catForm(null, s);
 s.q('#cc').onclick = () => done(s);
}
function catForm(id, parent) {
 const c0 = id ? catOf(id) : null;
 const s = sheet(`<h2>${esc(t(id ? 'edit' : 'addCat'))}</h2>
  <div class="fld"><label>${esc(t('nameLo'))}</label><input id="nL" value="${esc(c0 ? c0.name.lo || '' : '')}"></div>
  <div class="fld"><label>${esc(t('nameTh'))}</label><input id="nT" value="${esc(c0 ? c0.name.th || '' : '')}"></div>
  <div class="fld"><label>${esc(t('nameEn'))}</label><input id="nE" value="${esc(c0 ? c0.name.en || '' : '')}"></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const lo = s.q('#nL').value.trim(), th = s.q('#nT').value.trim(); if (!lo && !th) { alert(t('need') + ' ' + t('title')); return; }
  const en = s.q('#nE').value.trim(); const name = { lo: lo || th, th: th || lo }; if (en) name.en = en; done(s);
  await save(c => { if (id) { const x = c.cats.find(y => y.id === id); if (x) x.name = name; } else c.cats.push({ id: uid(), name }); }, 'category');
  parent && parent._draw && parent._draw();
 };
}

/* ---------- audio ---------- */
function openAlbum(id, kind) {
 let pg = $('#albumPage');
 if (!pg) { pg = document.createElement('div'); pg.className = 'page'; pg.id = 'albumPage'; document.body.appendChild(pg); pushH({ pg: 1 }); stack.push({ close: () => pg.remove() }); }
 pg.dataset.id = id || ''; pg.dataset.kind = kind || 'album';
 rAlbumPage(id, kind); pg.scrollTop = 0;
}
function rAlbumPage(id, kind) {
 const pg = $('#albumPage'); if (!pg) return;
 let list, head = '', title;
 if (kind === 'favs') { title = t('favs'); list = C.tracks.filter(x => favs.has(x.id)); }
 else if (kind === 'dls') { title = t('downloads'); list = C.tracks.filter(x => x.file && DL.has(x.file)); }
 else {
  const a = albumOf(id); if (!a) { closeTop(); dropEntry(); return; }
  title = a.t; list = tracksOf(id);
  head = `<div class="ahead">${coverHTML(a)}<div><h2>${esc(a.t)}</h2><p>${esc(a.a || '')}</p><p class="note">${list.length} ${esc(t('clips'))}</p></div></div>
   <div class="tools">${list.length ? `<button class="btn pri" id="pA">${IC.play} ${esc(t('playAll'))}</button>` : ''}
   ${list.some(x => x.file) ? `<button class="btn" id="dA">${IC.dl} ${esc(t('downloads'))}</button>` : ''}
   ${owner ? `<button class="btn" id="tA">＋ ${esc(t('addTracks'))}</button><button class="btn" id="eA">${IC.edit} ${esc(t('edit'))}</button><button class="btn red" id="xA">${IC.del} ${esc(t('del'))}</button>` : ''}</div>`;
 }
 const cur = Q[qi];
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(title)}</h1></header>${head}<div style="padding:0 16px">` +
  (list.length ? list.map((x, i) => `<div class="trk ${cur && cur.id === x.id ? 'on' : ''}"><span class="n">${i + 1}</span><button class="tt" data-pl="${i}"><b>${esc(x.t)}</b><small>${kind !== 'album' && albumOf(x.al) ? esc(albumOf(x.al).t) + ' · ' : ''}${pos[x.id] > 5 ? fmtT(pos[x.id]) : ''}${x.url ? ' · ' + esc(t('kLink')) : ''}</small></button>
   <button class="ib ${favs.has(x.id) ? 'fav' : ''}" data-fv="${esc(x.id)}">${favs.has(x.id) ? IC.heart : IC.heartO}</button>
   ${x.file ? `<button class="ib" data-dl="${esc(x.id)}" style="color:${DL.has(x.file) ? 'var(--gold)' : 'var(--tx3)'}">${DL.has(x.file) ? IC.done : IC.dl}</button>` : ''}
   ${owner && kind === 'album' ? `<button class="ib" data-tm="${esc(x.id)}">${IC.more}</button>` : ''}</div>`).join('')
   : `<div class="empty">${esc(t('noTracks'))}${owner && kind === 'album' ? `<div class="note">${esc(t('addTracks'))}</div>` : ''}</div>`) + '</div>';
 hydrate(pg);
 pg.querySelector('#pgX').onclick = () => history.back();
 pg.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => playQueue(list, +x.dataset.pl));
 pg.querySelectorAll('[data-fv]').forEach(x => x.onclick = () => { const k = x.dataset.fv; favs.has(k) ? favs.delete(k) : favs.add(k); LS.set('favs', [...favs]); rAlbumPage(id, kind); });
 pg.querySelectorAll('[data-dl]').forEach(x => x.onclick = async () => {
  const tr = C.tracks.find(y => y.id === x.dataset.dl); if (!tr) return;
  if (DL.has(tr.file)) { await undownload(tr.file); } else { busy(t('loading')); try { await download(tr.file); } catch (e) { alert(t('dlFail') + ' ' + e.message); } busy(false); }
  rAlbumPage(id, kind);
 });
 pg.querySelectorAll('[data-tm]').forEach(x => x.onclick = () => trackMenu(x.dataset.tm));
 const pA = pg.querySelector('#pA'); if (pA) pA.onclick = () => playQueue(list, 0);
 const dA = pg.querySelector('#dA'); if (dA) dA.onclick = async () => {
  const need = list.filter(x => x.file && !DL.has(x.file)); let i = 0;
  for (const x of need) { busy(t('loading') + ' ' + (++i) + '/' + need.length); try { await download(x.file); } catch (e) { toast(t('dlFail') + ': ' + x.t); } }
  busy(false); toast(t('dlOk')); rAlbumPage(id, kind);
 };
 if (owner && kind === 'album') {
  pg.querySelector('#tA').onclick = () => tracksForm(id);
  pg.querySelector('#eA').onclick = () => albumForm(id);
  pg.querySelector('#xA').onclick = async () => {
   const a = albumOf(id); if (!confirmDel(a.t)) return;
   await save(c => { const files = []; const ax = c.albums.find(y => y.id === id); c.tracks.filter(y => y.al === id).forEach(y => y.file && files.push({ path: y.file, del: true })); if (ax && ax.cover) files.push({ path: ax.cover, del: true }); c.tracks = c.tracks.filter(y => y.al !== id); c.albums = c.albums.filter(y => y.id !== id); return files; }, 'delete album');
  };
 }
}
function albumForm(id) {
 const a = id ? albumOf(id) : null;
 const s = sheet(`<h2>${esc(t(a ? 'editAlbum' : 'addAlbum'))}</h2>
  <div class="fld"><label>${esc(t('title'))} *</label><input id="fT" value="${esc(a ? a.t : '')}"></div>
  <div class="fld"><label>${esc(t('teacher'))}</label><input id="fA" value="${esc(a ? a.a || '' : '')}"></div>
  <div class="fld"><label>${esc(t('cover'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const title = s.q('#fT').value.trim(); if (!title) { alert(t('need') + ' ' + t('title')); return; }
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const teacher = s.q('#fA').value.trim(); const nid = id || uid(); done(s);
  const ok = await save(c => {
   const files = []; let x = c.albums.find(y => y.id === nid);
   if (!x) { x = { id: nid, added: Date.now() }; c.albums.push(x); }
   x.t = title; x.a = teacher;
   if (cv) { if (x.cover) files.push({ path: x.cover, del: true }); x.cover = 'files/covers/' + nid + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: x.cover, blob: cv, name: 'cover' }); }
   return files;
  }, (id ? 'edit album: ' : 'add album: ') + title);
  if (ok && !id) openAlbum(nid, 'album');
 };
}
function tracksForm(alId) {
 const s = sheet(`<h2>${esc(t('addTracks'))}</h2>
  ${fileBox('fF', t('pickAudio'), 'audio/*,.mp3,.m4a,.aac,.ogg,.oga,.opus,.wav,.flac,.webm', true)}
  <div class="flist" id="fl"></div>
  <div class="note">${MAXMB} MB / ${esc(t('clips'))}</div>
  <div class="secT">${esc(t('orLink'))}</div>
  <div class="fld"><input id="lU" type="url" inputmode="url" placeholder="https://..."></div>
  <div class="fld"><input id="lT" placeholder="${esc(t('linkTitle'))}"></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 let files = [];
 s.q('#fF').onchange = e => {
  files = [...e.target.files].sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }));
  s.q('#fFL').textContent = files.length ? files.length + ' ' + t('clips') : t('pickAudio');
  s.q('#fl').innerHTML = files.map((f, i) => `<div class="fi"><input data-i="${i}" value="${esc(f.name.replace(/\.[a-z0-9]{1,5}$/i, '').replace(/_/g, ' '))}"><small style="color:${f.size > MAXMB * 1048576 ? 'var(--red)' : ''}">${fmtMB(f.size)}</small></div>`).join('');
 };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const lu = s.q('#lU').value.trim(), lt = s.q('#lT').value.trim();
  if (!files.length && !lu) { alert(t('need') + ' ' + t('pickAudio')); return; }
  if (lu && !/^https?:\/\//i.test(lu)) { alert(t('need') + ' ' + t('url')); return; }
  for (const f of files) if (tooBig(f)) return;
  const names = [...s.querySelectorAll('#fl input')].map(x => x.value.trim());
  done(s);
  await save(c => {
   const out = []; let n = c.tracks.filter(y => y.al === alId).length;
   files.forEach((f, i) => { const tid = uid() + i; const ext = extOf(f.name) || 'mp3'; const p = 'files/audio/' + alId + '/' + tid + '.' + ext; c.tracks.push({ id: tid, al: alId, t: names[i] || f.name, file: p, n: n++, added: Date.now() }); out.push({ path: p, blob: f, name: f.name }); });
   if (lu) c.tracks.push({ id: uid(), al: alId, t: lt || lu.split('/').pop() || lu, url: lu, n: n++, added: Date.now() });
   return out;
  }, 'add audio');
 };
}
function trackMenu(tid) {
 const tr = C.tracks.find(x => x.id === tid); if (!tr) return;
 const s = sheet(`<h2 style="font-size:17px">${esc(tr.t)}</h2><div class="menu">
  <button id="mE">${IC.edit} ${esc(t('edit'))}</button><button id="mU">${IC.up} ${esc(t('up'))}</button><button id="mD">${IC.down} ${esc(t('down'))}</button><button id="mX" class="red">${IC.del} ${esc(t('del'))}</button></div>`);
 const move = d => save(c => { const al = c.tracks.filter(y => y.al === tr.al); const i = al.findIndex(y => y.id === tid), j = i + d; if (i < 0 || j < 0 || j >= al.length) return; [al[i], al[j]] = [al[j], al[i]]; al.forEach((y, k) => y.n = k); const rest = c.tracks.filter(y => y.al !== tr.al); c.tracks = rest.concat(al); }, 'reorder');
 s.q('#mU').onclick = () => { done(s); move(-1); };
 s.q('#mD').onclick = () => { done(s); move(1); };
 s.q('#mX').onclick = () => { if (!confirmDel(tr.t)) return; done(s); save(c => { const x = c.tracks.find(y => y.id === tid); c.tracks = c.tracks.filter(y => y.id !== tid); return x && x.file ? [{ path: x.file, del: true }] : []; }, 'delete audio'); };
 s.q('#mE').onclick = () => {
  done(s);
  const f = sheet(`<h2>${esc(t('editTrack'))}</h2><div class="fld"><label>${esc(t('title'))}</label><input id="eT" value="${esc(tr.t)}"></div>
   ${tr.url ? `<div class="fld"><label>${esc(t('url'))}</label><input id="eU" value="${esc(tr.url)}"></div>` : ''}
   <div class="fld"><label>${esc(t('albumN'))}</label><select id="eA">${C.albums.map(a => `<option value="${esc(a.id)}" ${a.id === tr.al ? 'selected' : ''}>${esc(a.t)}</option>`).join('')}</select></div>
   <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
  f.q('#cx').onclick = () => done(f);
  f.q('#ok').onclick = () => {
   const nt = f.q('#eT').value.trim() || tr.t, nu = f.q('#eU') ? f.q('#eU').value.trim() : null, na = f.q('#eA').value; done(f);
   save(c => { const x = c.tracks.find(y => y.id === tid); if (!x) return; x.t = nt; if (nu && /^https?:\/\//.test(nu)) x.url = nu; if (na !== x.al) { x.al = na; c.tracks = c.tracks.filter(y => y.id !== tid).concat([x]); } }, 'edit audio');
  };
 };
}

/* player */
const au = new Audio(); au.preload = 'metadata';
let Q = [], qi = -1, rate = LS.get('rate', 1), sleepAt = 0, sleepEnd = false, plSheet = null;
async function playQueue(list, i) { Q = list.slice(); qi = i; await loadTrack(true); }
async function loadTrack(play) {
 const tr = Q[qi]; if (!tr) return;
 const src = await srcOf(tr.file || tr.url);
 au.src = src; au.playbackRate = rate;
 const p = pos[tr.id];
 au.addEventListener('loadedmetadata', () => { au.playbackRate = rate; if (p && p < au.duration - 5) au.currentTime = p; }, { once: true });
 if (play) au.play().catch(e => { if (!navigator.onLine && !DL.has(tr.file)) toast(t('openErr'), 4000); });
 if ('mediaSession' in navigator) {
  const a = albumOf(tr.al);
  const art = [{ src: new URL('icons/icon-512.png', location.href).href, sizes: '512x512', type: 'image/png' }];
  try { navigator.mediaSession.metadata = new MediaMetadata({ title: tr.t, artist: a ? (a.a || a.t) : '', album: a ? a.t : '', artwork: art }); } catch (e) {}
 }
 updPlayer(); const pg = $('#albumPage'); if (pg) rAlbumPage(pg.dataset.id, pg.dataset.kind);
}
function nextT(d) { if (qi + d >= 0 && qi + d < Q.length) { qi += d; loadTrack(true); } }
if ('mediaSession' in navigator) {
 const ms = navigator.mediaSession;
 try {
  ms.setActionHandler('play', () => au.play()); ms.setActionHandler('pause', () => au.pause());
  ms.setActionHandler('previoustrack', () => nextT(-1)); ms.setActionHandler('nexttrack', () => nextT(1));
  ms.setActionHandler('seekbackward', () => au.currentTime = Math.max(0, au.currentTime - 15));
  ms.setActionHandler('seekforward', () => au.currentTime = Math.min(au.duration || 0, au.currentTime + 15));
 } catch (e) {}
}
let lastSave = 0;
au.addEventListener('timeupdate', () => {
 const tr = Q[qi]; if (tr && Date.now() - lastSave > 4000) { lastSave = Date.now(); pos[tr.id] = au.currentTime; LS.set('pos', pos); }
 if (sleepAt && Date.now() > sleepAt) { au.pause(); sleepAt = 0; }
 updTime();
});
au.addEventListener('ended', () => { const tr = Q[qi]; if (tr) { pos[tr.id] = 0; LS.set('pos', pos); } if (sleepEnd) { sleepEnd = false; updPlayer(); return; } if (qi < Q.length - 1) nextT(1); else updPlayer(); });
au.addEventListener('play', () => { au.playbackRate = rate; updPlayer(); });
au.addEventListener('pause', updPlayer);
au.addEventListener('error', () => { if (Q[qi]) toast(t('openErr'), 4000); });
function updTime() {
 const d = au.duration || 0, c = au.currentTime || 0;
 $('#miniBar').style.width = d ? (c / d * 100) + '%' : '0';
 if (plSheet) { const r = plSheet.q('#sk'); if (r && !r._drag) { r.max = d || 0; r.value = c; } plSheet.q('#tc').textContent = fmtT(c); plSheet.q('#td').textContent = fmtT(d); }
}
function updPlayer() {
 const tr = Q[qi], m = $('#mini');
 if (!tr) { m.classList.add('hide'); document.documentElement.style.setProperty('--mini', '0px'); return; }
 m.classList.remove('hide'); document.documentElement.style.setProperty('--mini', '64px');
 const a = albumOf(tr.al);
 $('#miniT').textContent = tr.t; $('#miniA').textContent = a ? a.t : '';
 $('#miniPlay').innerHTML = au.paused ? IC.play : IC.pause;
 if (plSheet) drawPlayer();
 updTime();
}
function drawPlayer() {
 const tr = Q[qi], s = plSheet; if (!tr || !s) return;
 const a = albumOf(tr.al) || { id: tr.al, t: '' };
 const rates = [0.75, 1, 1.25, 1.5, 1.75, 2], left = sleepAt ? Math.ceil((sleepAt - Date.now()) / 60000) : 0;
 s.q('.pl').innerHTML = `<div class="cvwrap">${coverHTML(a)}</div><h3>${esc(tr.t)}</h3><p class="al">${esc(a.t)}${a.a ? ' · ' + esc(a.a) : ''}</p>
  <input type="range" id="sk" min="0" step="1" value="0"><div class="tm"><span id="tc">0:00</span><span id="td">0:00</span></div>
  <div class="ctl"><button class="ib" id="cP">${IC.prev}</button><button class="ib" id="cR">${IC.rew}</button><button class="ib big" id="cT">${au.paused ? IC.play : IC.pause}</button><button class="ib" id="cF">${IC.fwd}</button><button class="ib" id="cN">${IC.next}</button></div>
  <div class="secT" style="text-align:center">${esc(t('speed'))}</div><div class="opts">${rates.map(r => `<button class="chip ${r === rate ? 'on' : ''}" data-r="${r}">${r}×</button>`).join('')}</div>
  <div class="secT" style="text-align:center">${esc(t('sleep'))}${left > 0 ? ' · ' + left + ' ' + esc(t('min')) : ''}</div><div class="opts">${[0, 15, 30, 45, 60].map(mn => `<button class="chip ${(!mn && !sleepAt && !sleepEnd) ? 'on' : ''}" data-s="${mn}">${mn ? mn + ' ' + esc(t('min')) : esc(t('off'))}</button>`).join('')}<button class="chip ${sleepEnd ? 'on' : ''}" data-s="end">${esc(t('endClip'))}</button></div>
  <button class="btn" id="cC">${esc(t('close'))}</button>`;
 hydrate(s);
 const sk = s.q('#sk');
 sk.oninput = () => { sk._drag = true; s.q('#tc').textContent = fmtT(+sk.value); };
 sk.onchange = () => { au.currentTime = +sk.value; sk._drag = false; };
 s.q('#cT').onclick = () => au.paused ? au.play() : au.pause();
 s.q('#cP').onclick = () => au.currentTime > 5 ? (au.currentTime = 0) : nextT(-1);
 s.q('#cN').onclick = () => nextT(1);
 s.q('#cR').onclick = () => au.currentTime = Math.max(0, au.currentTime - 15);
 s.q('#cF').onclick = () => au.currentTime = Math.min(au.duration || 0, au.currentTime + 15);
 s.querySelectorAll('[data-r]').forEach(x => x.onclick = () => { rate = +x.dataset.r; au.playbackRate = rate; LS.set('rate', rate); drawPlayer(); });
 s.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { const v = x.dataset.s; sleepEnd = v === 'end'; sleepAt = (v === 'end' || v === '0') ? 0 : Date.now() + v * 60000; drawPlayer(); });
 s.q('#cC').onclick = () => done(s);
 updTime();
}
function openPlayer() { if (!Q[qi]) return; plSheet = sheet('<div class="pl"></div>', { onClose: () => plSheet = null }); drawPlayer(); }

/* ---------- youtube ---------- */
function ytOpen(id) {
 const y = C.yt.find(x => x.id === id); if (!y) return;
 const p = ytParse(y.url);
 if (p.kind === 'video' || p.kind === 'playlist') {
  const src = p.kind === 'video' ? 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.vid) + '?autoplay=1&rel=0' + (p.list ? '&list=' + encodeURIComponent(p.list) : '') : 'https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(p.list);
  if (!au.paused) au.pause();
  const s = sheet(`<h2 style="font-size:17px">${esc(y.t || '')}</h2><div class="ytv"><iframe src="${esc(src)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
   <a class="btn pri" href="${esc(y.url)}" target="_blank" rel="noopener" style="text-decoration:none">${esc(t('openYt'))}</a><button class="btn" id="cC">${esc(t('close'))}</button>`);
  s.q('#cC').onclick = () => done(s);
 } else window.open(y.url, '_blank', 'noopener');
}
function ytForm(id) {
 const y = id ? C.yt.find(x => x.id === id) : null;
 const s = sheet(`<h2>${esc(t(y ? 'editYt' : 'addYt'))}</h2>
  <div class="fld"><label>${esc(t('url'))} *</label><input id="yU" type="url" inputmode="url" value="${esc(y ? y.url : '')}" placeholder="https://youtube.com/..."></div>
  <div class="fld"><label>${esc(t('title'))}</label><input id="yT" value="${esc(y ? y.t : '')}"></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 const fetchTitle = async () => {
  const u = s.q('#yU').value.trim(); if (!u || s.q('#yT').value.trim() || ytParse(u).kind === 'link') return;
  try { const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u)); if (r.ok) { const j = await r.json(); if (j.title && !s.q('#yT').value.trim()) s.q('#yT').value = j.title; } } catch (e) {}
 };
 s.q('#yU').onchange = fetchTitle; s.q('#yU').onpaste = () => setTimeout(fetchTitle, 50);
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const u = s.q('#yU').value.trim(); if (!/^https?:\/\//i.test(u)) { alert(t('need') + ' ' + t('url')); return; }
  await fetchTitle();
  const tt = s.q('#yT').value.trim(); done(s);
  await save(c => { let x = id ? c.yt.find(z => z.id === id) : null; if (!x) { x = { id: uid(), added: Date.now() }; c.yt.push(x); } x.url = u; x.t = tt || u; }, 'youtube link');
 };
}
function ytMenu(id) {
 const y = C.yt.find(x => x.id === id); if (!y) return;
 const s = sheet(`<h2 style="font-size:17px">${esc(y.t)}</h2><div class="menu"><button id="mE">${IC.edit} ${esc(t('edit'))}</button><button id="mU">${IC.up} ${esc(t('up'))}</button><button id="mD">${IC.down} ${esc(t('down'))}</button><button id="mX" class="red">${IC.del} ${esc(t('del'))}</button></div>`);
 const mv = d => save(c => { const i = c.yt.findIndex(z => z.id === id), j = i + d; if (i < 0 || j < 0 || j >= c.yt.length) return; [c.yt[i], c.yt[j]] = [c.yt[j], c.yt[i]]; }, 'reorder youtube');
 s.q('#mE').onclick = () => { done(s); ytForm(id); };
 s.q('#mU').onclick = () => { done(s); mv(-1); };
 s.q('#mD').onclick = () => { done(s); mv(1); };
 s.q('#mX').onclick = () => { if (!confirmDel(y.t)) return; done(s); save(c => { c.yt = c.yt.filter(z => z.id !== id); }, 'delete youtube'); };
}

/* ---------- side menu ---------- */
const LOC = () => lang === 'th' ? 'th-TH' : lang === 'en' ? 'en-GB' : 'lo-LA';
function fmtD(s, o = { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) { try { return new Date(s + 'T00:00:00').toLocaleDateString(LOC(), o); } catch (e) { return s; } }
const okUrl = u => /^https?:\/\/[^\s]+$/i.test(String(u || '').trim());
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
function linkify(x) { return esc(x).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`); }
function menuDrawer() {
 const m = C.menu, nw = [...m.news].sort((a, b) => (b.at || 0) - (a.at || 0))[0];
 const show = k => owner || (k === 'contact' ? !!m.contact.trim() : m[k].length > 0);
 const it = (id, ic, k, sub) => `<button class="dr-it" data-m="${id}">${ic}<span><b>${esc(t(k))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`;
 const items = [show('news') && it('news', IC.news, 'mNews', nw ? nw.t : ''), show('groups') && it('groups', IC.chat, 'mGroups'), show('contact') && it('contact', IC.phone, 'mContact')].filter(Boolean);
 const ln = (LANGS.find(x => x[0] === lang) || LANGS[0])[1];
 const s = sheet(`<div class="dr-hd"><img src="icons/logo.png" alt=""><b>${esc(nm(C.app.name) || APPNAME[lang])}</b><small lang="lo">${esc(TAGLINE)}</small>${owner ? `<span class="badge">${esc(t('owner'))}</span>` : ''}</div>
  ${items.join('')}${items.length ? '<div class="dr-sep"></div>' : ''}${it('lang', IC.globe, 'language', ln)}${it('upd', IC.sync, 'mUpd')}
  <div class="dr-ver">${esc(t('version'))} ${VER}</div>`, { drawer: true });
 s.onclick = e => { const b = e.target.closest('[data-m]'); if (!b) return; const k = b.dataset.m; done(s);
  if (k === 'news') newsSheet(); else if (k === 'groups') linksSheet(k); else if (k === 'contact') contactSheet(); else if (k === 'lang') langSheet(); else checkUpd(); };
}
function addBtn(k) { return owner ? `<button class="btn pri" id="mAdd">${IC.add} ${esc(t(k))}</button>` : ''; }
function moreBtn(kind, id) { return owner ? `<button class="ib" data-mm="${kind}:${id}" aria-label="more">${IC.more}</button>` : ''; }
function wireList(s, kind) {
 s.q('#cC').onclick = () => done(s);
 const a = s.q('#mAdd'); if (a) a.onclick = () => { done(s); itemForm(kind); };
 s.addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (!b) return; e.preventDefault(); const [k, id] = b.dataset.mm.split(':'); done(s); itemMenu(k, id); });
}
function newsSheet() {
 const ns = [...C.menu.news].sort((a, b) => (b.at || 0) - (a.at || 0));
 const s = sheet(`<h2>${esc(t('mNews'))}</h2>${!ns.length ? `<div class="note">${esc(t('noNews'))}</div>` : ''}
  ${ns.map(n => `<div class="nw"><div class="nwh"><div class="tt"><b>${esc(n.t)}</b><small>${esc(fmtD(new Date(n.at || Date.now()).toISOString().slice(0, 10)))}</small></div>${moreBtn('news', n.id)}</div>${n.b ? `<p>${linkify(n.b)}</p>` : ''}</div>`).join('')}
  ${addBtn('addNews')}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 wireList(s, 'news');
}
function linksSheet(kind) {
 const ls = C.menu[kind].filter(x => okUrl(x.u)), ic = IC.chat;
 const s = sheet(`<h2>${esc(t('mGroups'))}</h2>${!ls.length ? `<div class="note">${esc(t('noLinks'))}</div>` : ''}
  ${ls.map(x => `<div class="lkr"><a class="row" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer"><span class="ic">${ic}</span><span class="tt"><b>${esc(x.t)}</b><small>${esc(hostOf(x.u))}</small></span><span class="chev">${IC.chev}</span></a>${moreBtn(kind, x.id)}</div>`).join('')}
  ${addBtn('addLink')}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 wireList(s, kind);
}
function contactSheet() {
 const c = C.menu.contact.trim();
 const s = sheet(`<h2>${esc(t('mContact'))}</h2>${c ? `<div class="ctc">${linkify(c)}</div>` : `<div class="note">${esc(t('noContact'))}</div>`}
  ${owner ? `<button class="btn pri" id="cE">${IC.edit} ${esc(t('editContact'))}</button>` : ''}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.q('#cC').onclick = () => done(s);
 const e = s.q('#cE'); if (e) e.onclick = () => {
  done(s);
  const f = sheet(`<h2>${esc(t('editContact'))}</h2><div class="fld"><textarea id="cT" placeholder="${esc(t('contactHint'))}">${esc(C.menu.contact)}</textarea></div>
   <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
  f.q('#cx').onclick = () => done(f);
  f.q('#ok').onclick = async () => { const v = f.q('#cT').value.trim(); done(f); await save(c => { c.menu.contact = v; }, 'contact info'); };
 };
}
function itemForm(kind, id) {
 const arr = C.menu[kind], x = id ? arr.find(z => z.id === id) : null;
 const isLink = kind === 'groups';
 const head = t(kind === 'news' ? (x ? 'editNews' : 'addNews') : (x ? 'editLink' : 'addLink'));
 const s = sheet(`<h2>${esc(head)}</h2>
  <div class="fld"><label>${esc(isLink ? t('linkName') : t('title'))} *</label><input id="fT" value="${esc(x ? x.t : '')}"></div>
  ${isLink ? `<div class="fld"><label>${esc(t('url'))} *</label><input id="fU" type="url" inputmode="url" value="${esc(x ? x.u : '')}" placeholder="https://..."></div>` : ''}
  ${kind === 'news' ? `<div class="fld"><label>${esc(t('body'))}</label><textarea id="fN">${esc(x ? x.b || '' : '')}</textarea></div>` : ''}
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const tt = s.q('#fT').value.trim(), u = isLink ? s.q('#fU').value.trim() : '', n = s.q('#fN') ? s.q('#fN').value.trim() : '';
  if (!tt) { alert(t('need') + ' ' + (isLink ? t('linkName') : t('title'))); return; }
  if (isLink && !okUrl(u)) { alert(t('need') + ' ' + t('url')); return; }
  done(s);
  await save(c => { const a = c.menu[kind]; let y = id ? a.find(z => z.id === id) : null; if (!y) { y = { id: uid(), at: Date.now() }; a.push(y); }
   y.t = tt; if (kind === 'news') y.b = n; else y.u = u; }, 'menu ' + kind);
  reopen(kind);
 };
}
function reopen(kind) { if (kind === 'news') newsSheet(); else linksSheet(kind); }
function itemMenu(kind, id) {
 const x = C.menu[kind].find(z => z.id === id); if (!x) return;
 const s = sheet(`<h2 style="font-size:17px">${esc(x.t)}</h2><div class="menu"><button id="mE">${IC.edit} ${esc(t('edit'))}</button>${kind === 'groups' ? `<button id="mU">${IC.up} ${esc(t('up'))}</button><button id="mD">${IC.down} ${esc(t('down'))}</button>` : ''}<button id="mX" class="red">${IC.del} ${esc(t('del'))}</button></div><button class="btn" id="cC">${esc(t('close'))}</button>`);
 const mv = async d => { await save(c => { const a = c.menu[kind], i = a.findIndex(z => z.id === id), j = i + d; if (i < 0 || j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; }, 'reorder ' + kind); reopen(kind); };
 s.q('#cC').onclick = () => { done(s); reopen(kind); };
 s.q('#mE').onclick = () => { done(s); itemForm(kind, id); };
 if (s.q('#mU')) { s.q('#mU').onclick = () => { done(s); mv(-1); }; s.q('#mD').onclick = () => { done(s); mv(1); }; }
 s.q('#mX').onclick = async () => { if (!confirmDel(x.t)) return; done(s); await save(c => { c.menu[kind] = c.menu[kind].filter(z => z.id !== id); }, 'delete ' + kind); reopen(kind); };
}
async function checkUpd() {
 if (!navigator.onLine) { toast(t('offUpd')); return; }
 busy(t('updating'));
 let newer = false;
 try {
  try { const r = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (r) await r.update(); } catch (e) {}
  await loadCatalog(); render();
  try { const tx = await (await fetch('app.js', { cache: 'no-store' })).text(); const m = /const VER = '([^']+)'/.exec(tx); newer = !!(m && m[1] !== VER); } catch (e) {}
 } finally { busy(false); }
 if (newer) { if (confirm(t('newerQ'))) location.reload(); } else toast(t('updated'));
}
/* ---------- settings ---------- */
async function settingsSheet() {
 let used = 0; try { for (const k of DL) { const b = await fget(k); if (b) used += b.size; } } catch (e) {}
 const steps = KEYSTEPS[lang].map(x => '<li>' + x.replace('REPO', esc(R.r)) + '</li>').join('');
 const s = sheet(`<h2>${esc(t('settings'))}</h2>
  <div class="fld"><label>${esc(t('language'))}</label><div class="seg" id="sL">${LANGS.map(([k, n]) => `<button data-l="${k}">${n}</button>`).join('')}</div></div>
  <div class="fld"><label>${esc(t('storage'))}</label><div>${DL.size} · ${fmtMB(used)}</div>${DL.size ? `<button class="btn red" id="sC">${esc(t('clearDl'))}</button>` : ''}</div>
  ${navigator.share ? `<button class="btn" id="sS">${IC.share} ${esc(t('share'))}</button>` : ''}
  <div class="secT">${esc(t('ownerMode'))}</div>
  ${owner ? `<div class="fld"><label>${esc(t('appName'))}</label><input id="aL" placeholder="${esc(t('nameLo'))}" value="${esc(C.app.name.lo || '')}" style="margin-bottom:8px"><input id="aT" placeholder="${esc(t('nameTh'))}" value="${esc(C.app.name.th || '')}"><button class="btn" id="aS">${esc(t('save'))}</button></div>
     <button class="btn red" id="oOff">${esc(t('ownerOff'))}</button>`
   : `<div class="fld"><label>${esc(t('ownerKey'))}</label><input id="oK" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_..."><button class="btn pri" id="oIn">${esc(t('ownerIn'))}</button><div class="note">${esc(t('keyNote'))}</div></div>
     <details><summary style="color:var(--tx2)">${esc(t('keySteps'))}</summary><ol class="steps">${steps}</ol></details>`}
  <div class="note" style="margin-top:18px">${esc(t('version'))} ${VER}</div>
  <button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.querySelectorAll('#sL button').forEach(b => { b.classList.toggle('on', b.dataset.l === lang); b.onclick = () => { lang = b.dataset.l; LS.set('lang', lang); done(s); render(); settingsSheet(); }; });
 const sC = s.q('#sC'); if (sC) sC.onclick = async () => { if (!confirmDel(t('clearDl'))) return; for (const k of [...DL]) await undownload(k); done(s); render(); };
 const sS = s.q('#sS'); if (sS) sS.onclick = () => navigator.share({ title: nm(C.app.name), url: location.href.split('#')[0] }).catch(() => {});
 s.q('#cC').onclick = () => done(s);
 if (owner) {
  s.q('#aS').onclick = async () => { const lo = s.q('#aL').value.trim(), th = s.q('#aT').value.trim(); if (!lo && !th) return; done(s); await save(c => { c.app.name = { lo: lo || th, th: th || lo }; }, 'app name'); };
  s.q('#oOff').onclick = () => { tok = ''; owner = false; LS.del('tok'); done(s); render(); };
 } else {
  s.q('#oIn').onclick = async () => {
   const k = s.q('#oK').value.trim(); if (!k) return;
   busy(t('checking')); let ok = false; try { ok = await verifyKey(k); } catch (e) {} busy(false);
   if (!ok) { alert(t('keyBad')); return; }
   tok = k; owner = true; LS.set('tok', k); done(s); toast(t('ownerOn')); await loadCatalog(); render();
  };
 }
}

/* ---------- events ---------- */
// the app always fits the phone screen: no pinch or double-tap zoom of the whole page (the book reader has its own zoom)
['gesturestart', 'gesturechange'].forEach(k => document.addEventListener(k, e => { if (!(e.target.closest && e.target.closest('#rbody'))) e.preventDefault(); }, { passive: false }));
document.addEventListener('touchmove', e => { if (e.touches.length > 1 && !(e.target.closest && e.target.closest('#rbody'))) e.preventDefault(); }, { passive: false });
qa('nav button').forEach(b => b.onclick = () => { tab = b.dataset.tab; LS.set('tab', tab); render(); window.scrollTo(0, 0); });
$('#setBtn').onclick = settingsSheet;
$('#menuBtn').onclick = menuDrawer;
function langSheet() {
 const s = sheet(`<h2>${esc(t('chooseLang'))}</h2><div class="langs">${LANGS.map(([k, n]) => `<button class="lrow ${k === lang ? 'on' : ''}" data-l="${k}"><span>${n}</span><span class="tick">${k === lang ? '✓' : ''}</span></button>`).join('')}</div>`);
 s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lang = b.dataset.l; LS.set('lang', lang); done(s); render(); });
}
$('#bq').oninput = rBooks; $('#aq').oninput = rAudio;
$('#cats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === '+') { catsSheet(); return; } catSel = b.dataset.c; LS.set('catSel', catSel); rBooks(); };
$('#bBody').onclick = e => { const b = e.target.closest('[data-b]'); if (b) bookSheet(b.dataset.b); };
$('#aBody').onclick = e => { const a = e.target.closest('[data-al]'); if (a) return openAlbum(a.dataset.al, 'album'); const o = e.target.closest('[data-open]'); if (o) openAlbum('', o.dataset.open); };
$('#yBody').onclick = e => { const m = e.target.closest('[data-ym]'); if (m) return ytMenu(m.dataset.ym); const y = e.target.closest('[data-y]'); if (y) ytOpen(y.dataset.y); };
$('#fab').onclick = () => { if (tab === 'books') bookForm(); else if (tab === 'audio') { const pg = $('#albumPage'); if (pg && pg.dataset.kind === 'album' && pg.dataset.id) tracksForm(pg.dataset.id); else albumForm(); } else ytForm(); };
$('#miniOpen').onclick = openPlayer;
$('#miniPlay').onclick = () => au.paused ? au.play() : au.pause();
window.addEventListener('online', async () => { await loadCatalog(); render(); });
window.addEventListener('offline', render);

/* ---------- start ---------- */
(async function start() {
 try { DL = new Set(await fkeys()); } catch (e) { DL = new Set(); }
 C = normalize(LS.get('cat', null) || defCat());
 render();
 await loadCatalog(); render();
 if (owner && navigator.onLine) verifyKey(tok).then(ok => { if (!ok) toast(t('keyBad'), 6000); }).catch(() => {});
 if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
})();
