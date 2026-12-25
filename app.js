'use strict';
/* ທັມມະວົງສ໌ / ธรรมะวงศ์ — dhamma library PWA.
   Everyone reads catalog.json from this site. Owner mode (a GitHub key kept only on the owner's phone)
   writes books/audio/links straight into the GitHub repo that hosts the site. No secrets in this file. */
const VER = '2026.12.25-101';
// Opened from the Google Play app (Trusted Web Activity): Chrome gives the first page this referrer. ?play=1 does the same, for testing.
const PLAY = (() => { try { if (/^android-app:\/\/io\.github\.kansongkan7777wq\.dhammawong/.test(document.referrer) || /[?&]play=1\b/.test(location.search)) sessionStorage.setItem('dw.play', '1'); return sessionStorage.getItem('dw.play') === '1'; } catch (e) { return false; } })();
const $ = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAXMB = 50;

/* ---------- text ---------- */
const L = {
 lo: {
  auLo:'ສຽງລາວ', auTh:'ສຽງໄທ', auEn:'ສຽງອັງກິດ', auLang:'ພາສາຂອງສຽງ', noLangAu:'ຍັງບໍ່ມີສຽງພາສານີ້',
  impBk:'ນຳເຂົ້າປຶ້ມຈາກ archive.org', impBkS:'ສ້າງເປັນຊຸດປຶ້ມ ເຊັ່ນ ພຣະໄຕຣປິດົກ', setN:'ຊື່ຊຸດປຶ້ມ', vols:'ເຫຼັ້ມ', vol:'ເຫຼັ້ມ', parts:'ໝວດ', impBkNone:'ບໍ່ພົບໄຟລ໌ PDF ໃນລາຍການນີ້', impBkSum:'ພົບ {n} ເຫຼັ້ມ ໃນ {a} ໝວດ', impBkSkip:'ມີຢູ່ແລ້ວ {n} ເຫຼັ້ມ ຈະຂ້າມ', impBkNote:'ປຶ້ມເປີດຈາກ archive.org ໂດຍກົງ, ບໍ່ອັບໂຫຼດຂຶ້ນ GitHub', impIA:'ນຳເຂົ້າສຽງຈາກ archive.org', impIAs:'ໃສ່ລິ້ງ ຫຼື ລະຫັດ, ແອັບຈະສ້າງອັລບັ້ມໃຫ້', impId:'ລິ້ງ ຫຼື ລະຫັດ archive.org', impLoad:'ໂຫຼດລາຍຊື່', impNone:'ບໍ່ພົບໄຟລ໌ MP3 ໃນລາຍການນີ້', impErr:'ໂຫຼດຈາກ archive.org ບໍ່ໄດ້. ກວດອິນເຕີເນັດ ແລ້ວລອງໃໝ່', impSum:'ພົບ {n} ເລື່ອງ ໃນ {a} ອັລບັ້ມ', impSkip:'ມີຢູ່ແລ້ວ {n} ເລື່ອງ ຈະຂ້າມ', impSave:'ໃສ່ເຂົ້າແອັບ', impNote:'ສຽງຫຼິ້ນຈາກ archive.org ໂດຍກົງ, ບໍ່ອັບໂຫຼດຂຶ້ນ GitHub', impMore:'ອື່ນໆ', dlAllQ:'ດາວໂຫຼດ {n} ເລື່ອງ ({mb}) ເກັບໄວ້ໃນເຄື່ອງບໍ?', rmDlQ:'ລຶບອອກຈາກເຄື່ອງບໍ? ຍັງຟັງອອນລາຍໄດ້ຢູ່', dlCors:'ແຫຼ່ງນີ້ບໍ່ອະນຸຍາດໃຫ້ແອັບເກັບໄຟລ໌. ຍັງຟັງອອນລາຍໄດ້', dlStop:'ຢຸດ', mContactOnly:'ຂໍ້ມູນຕິດຕໍ່', mGroupOnly:'ກຸ່ມສົນທະນາທັມ', dailyT:'ແຈ້ງເຕືອນທຸກມື້', dailyS:'ວັນພຣະ, ວັນສຳຄັນ ແລະ ຂ່າວໃໝ່', dailyOn:'ເປີດແລ້ວ', dailyOff:'ປິດຢູ່', dailyNo:'ໂທລະສັບນີ້ຍັງບໍ່ຮອງຮັບການແຈ້ງເຕືອນ. ໃນ iPhone ໃຫ້ເພີ່ມແອັບໃສ່ໜ້າຈໍຫຼັກກ່ອນ', dailyDen:'ທ່ານບໍ່ໄດ້ອະນຸຍາດແຈ້ງເຕືອນ. ເປີດໄດ້ໃນການຕັ້ງຄ່າຂອງໂທລະສັບ', dailyBg:'ເຄື່ອງນີ້ຈະເຕືອນແຕ່ລະມື້ ເຖິງວ່າບໍ່ໄດ້ເປີດແອັບ', dailyFg:'ເຄື່ອງນີ້ຈະເຕືອນເມື່ອເປີດແອັບແຕ່ລະມື້', dailyTest:'ຈະແຈ້ງເຕືອນແບບນີ້ທຸກມື້', newsNew:'ຂ່າວໃໝ່', nothingToday:'ມື້ນີ້ບໍ່ມີວັນສຳຄັນ',
  donName:'ຊື່ບັນຊີ', donNo:'ເລກບັນຊີ', donCur:'ສະກຸນເງິນ', donBank:'ທະນາຄານ', donAccs:'ບັນຊີ ແລະ QR ຮັບບໍລິຈາກ', donAdd:'ເພີ່ມບັນຊີ / ສະກຸນເງິນ', donRm:'ລຶບບັນຊີນີ້', copyNo:'ກັອບປີ້ເລກບັນຊີ', donNoAcc:'ຍັງບໍ່ມີບັນຊີ ຫຼື QR. ກົດ “ແກ້ໄຂ” ເພື່ອເພີ່ມ', optional:'ບໍ່ບັງຄັບ', lblEdit:'ແກ້ໄຂຊື່ປຸ່ມ ແລະ ເມນູ', lblNote:'ຊື່ໃໝ່ຈະເຫັນທຸກຄົນ. ປ່ອຍວ່າງ = ໃຊ້ຊື່ເດີມ. ພາສາ:', lblDef:'ຊື່ເດີມ', lblReset:'ກັບຄືນຊື່ເດີມທັງໝົດ', home:'ໜ້າຫຼັກ', hListen:'ຟັງສຽງທັມ', hRead:'ອ່ານປຶ້ມ', hNext:'ວັນພຣະຖັດໄປ', hMsg:'ສົ່ງຂໍ້ຄວາມ', hContact:'ຕິດຕໍ່ພວກເຮົາ',
  radio:'ວິທະຍຸທັມ', radioSub:'ກົດເທື່ອດຽວ ຟັງທັມຕໍ່ເນື່ອງ', radioOn:'ກຳລັງຫຼິ້ນ', radioPause:'ຢຸດໄວ້', noRadio:'ຍັງບໍ່ມີສຽງທັມ', noRadioOff:'ບໍ່ມີອິນເຕີເນັດ ແລະ ຍັງບໍ່ໄດ້ເກັບສຽງໄວ້ໃນເຄື່ອງ',
  contHead:'ເຮັດຕໍ່ຈາກເທື່ອກ່ອນ', seeAll:'ເບິ່ງທັງໝົດ', contListen:'ຟັງຕໍ່', searchAll:'ຄົ້ນຫາ ປຶ້ມ ສຽງທັມ ອາຈານ…', sTeachers:'ອາຈານ', sFolders:'ໂຟນເດີ', sClips:'ສຽງທັມ',
  tz0:'ປົກກະຕິ', tz1:'ໃຫຍ່', tz2:'ໃຫຍ່ຫຼາຍ', tzA:'ກ', srch:'ຄົ້ນຫາ', shrinkN:'ໄຟລ໌ໃຫຍ່ເກີນ '+MAXMB+' MB · ແອັບຈະຫຍໍ້ໃຫ້ເອງຕອນກົດບັນທຶກ (ໜ້າປຶ້ມຈະເປັນຮູບ ອ່ານໄດ້ຄືເກົ່າ)', shrinkA:'ໄຟລ໌ທີ່ເກີນ '+MAXMB+' MB ແອັບຈະຫຍໍ້ເປັນ MP3 ສຽງເວົ້າໃຫ້ເອງຕອນກົດບັນທຶກ', shrinkP:'ກຳລັງຫຍໍ້ໄຟລ໌', shrinkW:'ໄຟລ໌ສຽງຍາວອາດໃຊ້ເວລາຫຼາຍນາທີ · ກະລຸນາເປີດແອັບໄວ້ ຢ່າປິດໜ້າຈໍ', shrinkOk:'ຫຍໍ້ໄຟລ໌ແລ້ວ', shrinkNo:'ຫຍໍ້ແລ້ວກໍຍັງໃຫຍ່ເກີນ '+MAXMB+' MB', shareIt:'ແບ່ງປັນ', shareVia:'ແບ່ງປັນຜ່ານ', copyLink:'ກັອບປີ້ລິ້ງ', linkCopied:'ກັອບປີ້ລິ້ງແລ້ວ',
  mLinks:'ຕິດຕໍ່ ແລະ ກຸ່ມ', mGroupsH:'ກຸ່ມສົນທະນາ', mDon:'ຮ່ວມບໍລິຈາກ', donNoQr:'ຍັງບໍ່ມີຮູບ QR', donEdit:'ແກ້ໄຂຂໍ້ຄວາມ ແລະ QR', donTitle:'ຫົວຂໍ້', donBody:'ຂໍ້ຄວາມ', donInt:'ສິ່ງທີ່ຄວນຮູ້ກ່ອນຖວາຍຈາຄະ', donNoteL:'ສິ່ງທີ່ຄວນຮູ້ (ຂຶ້ນກ່ອນເມື່ອກົດຈາຄະ)', donIntH:'ຕົວຢ່າງຄຳຕັ້ງເຈດຕະນາ', donIntL:'ຕົວຢ່າງຄຳຕັ້ງເຈດຕະນາ', donGo:'ຕັ້ງເຈດຕະນາແລ້ວ · ໄປຕໍ່',
  donQr:'ຮູບ QR ຮັບບໍລິຈາກ', donQrRm:'ເອົາຮູບ QR ອອກ', donSaveQr:'ບັນທຶກຮູບ QR ລົງເຄື່ອງ', donHint:'ບັນທຶກຮູບນີ້ ແລ້ວເປີດໃນແອັບທະນາຄານເພື່ອສະແກນ', donReset:'ໃຊ້ຂໍ້ຄວາມເດີມ',
  icsAll:"ເຕືອນທຸກວັນພຣະ (ກົດເທື່ອດຽວ)", icsAllSub:"ວັນພຣະ ແລະ ວັນສຳຄັນ ທັງໝົດຮອດປີ {y} ລົງປະຕິທິນໃນໂທລະສັບ", icsAllNote:"ໂທລະສັບຈະເຕືອນ 18:00 ມື້ກ່ອນ ແລະ 06:00 ຂອງມື້ນັ້ນ, ເຖິງບໍ່ໄດ້ເປີດແອັບ. iPhone: ກົດ “ເພີ່ມທັງໝົດ”. Android: ເປີດໄຟລ໌ດ້ວຍແອັບປະຕິທິນຂອງເຄື່ອງ", icsAllDone:"ດາວໂຫຼດແລ້ວ {n} ມື້. ເປີດໄຟລ໌ ແລ້ວກົດເພີ່ມທັງໝົດ", myNote:"ບັນທຶກຂອງຂ້ອຍ", notePh:"ຂຽນບັນທຶກສຳລັບມື້ນີ້...", noteSaved:"ບັນທຶກແລ້ວ", noteDel:"ລຶບບັນທຶກ", notePriv:"ເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ, ບໍ່ມີໃຜເຫັນ", noteMark:"ມີບັນທຶກ",
  mStats:"ສະຖິຕິການໃຊ້ແອັບ", mChat:"ຂໍ້ຄວາມ ແລະ ຄຳຄິດເຫັນ", chatSub:"ພິມຫາເຈົ້າຂອງແອັບ ແລະ ອ່ານຄຳຕອບ", chatPriv:"ຂໍ້ຄວາມຂອງທ່ານ ມີແຕ່ເຈົ້າຂອງແອັບທີ່ອ່ານໄດ້", chatPh:"ພິມຂໍ້ຄວາມ...", yourName:"ຊື່ຂອງທ່ານ (ບໍ່ໃສ່ກໍໄດ້)", send:"ສົ່ງ", chatEmpty:"ຍັງບໍ່ມີຂໍ້ຄວາມ. ຖາມ ຫຼື ສະແດງຄຳຄິດເຫັນໄດ້ເລີຍ", chatOff:"ຫ້ອງສົນທະນາຍັງບໍ່ເປີດ", chatErr:"ສົ່ງບໍ່ໄດ້. ກວດອິນເຕີເນັດແລ້ວລອງໃໝ່", chatSlow:"ລໍຖ້າບຶດໜຶ່ງ ແລ້ວສົ່ງໃໝ່", chatLoadErr:"ໂຫຼດຂໍ້ຄວາມບໍ່ໄດ້. ກວດອິນເຕີເນັດ", inbox:"ກ່ອງຂໍ້ຄວາມ", noThreads:"ຍັງບໍ່ມີໃຜສົ່ງຂໍ້ຄວາມມາ", guest:"ຜູ້ຊົມ", ownerName:"ເຈົ້າຂອງແອັບ", delThread:"ລຶບການສົນທະນານີ້", chatSet:"ຕັ້ງຄ່າຫ້ອງສົນທະນາ", chatUrl:"ລິ້ງ Web app (https://script.google.com/...)", chatKey:"ລະຫັດເຈົ້າຂອງ", chatKeyNote:"ລະຫັດນີ້ເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ. ໃຊ້ມັນເມື່ອຕັ້ງຫ້ອງສົນທະນາໃນໂທລະສັບເຄື່ອງອື່ນ. ຢ່າສົ່ງໃຫ້ຄົນອື່ນ.", chatHow:"ວິທີເປີດຫ້ອງສົນທະນາ (ເຮັດຄັ້ງດຽວ, ໃນຄອມງ່າຍກວ່າ)", chatS1:"ເປີດ script.google.com ດ້ວຍບັນຊີ Google ຂອງທ່ານ, ກົດ New project", chatS2:"ລຶບໂຄດທີ່ມີຢູ່ ແລ້ວວາງໂຄດທີ່ກັອບປີ້ຈາກປຸ່ມລຸ່ມນີ້, ກົດບັນທຶກ", chatS3:"ກົດ Deploy › New deployment › ເລືອກ Web app. Execute as: Me, Who has access: Anyone. ກົດ Deploy ແລ້ວກົດ Authorize ເພື່ອອະນຸຍາດ", chatS4:"ກັອບປີ້ລິ້ງ Web app ມາວາງໃນຊ່ອງນີ້ ແລ້ວກົດບັນທຶກ", copyCode:"ກັອບປີ້ໂຄດ", copied:"ກັອບປີ້ແລ້ວ", chatBadUrl:"ລິ້ງບໍ່ຖືກ. ຕ້ອງເປັນລິ້ງ Web app ທີ່ລົງທ້າຍດ້ວຍ /exec", chatNoReach:"ເຊື່ອມຕໍ່ລິ້ງນີ້ບໍ່ໄດ້. ກວດວ່າເລືອກ Who has access: Anyone", chatTaken:"ຫ້ອງນີ້ຕັ້ງໄວ້ໃນເຄື່ອງອື່ນແລ້ວ. ໃສ່ລະຫັດເຈົ້າຂອງຈາກເຄື່ອງນັ້ນ", chatOn:"ເປີດຫ້ອງສົນທະນາແລ້ວ", chatNoKey:"ເຄື່ອງນີ້ຍັງບໍ່ມີລະຫັດເຈົ້າຂອງ. ເປີດ ຕັ້ງຄ່າຫ້ອງສົນທະນາ",
  teachers:"ພຣະອາຈານ", folders:"ໂຟນເດີ", folder:"ໂຟນເດີ", newFolder:"＋ ໂຟນເດີໃໝ່", otherFolders:"ໂຟນເດີອື່ນໆ", teacherN:"ຊື່ພຣະອາຈານ", editTeacher:"ແກ້ໄຂຊື່ ແລະ ປົກພຣະອາຈານ", cvTeacher:"ຮູບພຣະອາຈານ (ບໍ່ໃສ່ = ໃຊ້ປົກສີທອງ)", folderN:"ຊື່ໂຟນເດີ (ຫົວຂໍ້)", addFolder:"ເພີ່ມໂຟນເດີ", editFolder:"ແກ້ໄຂໂຟນເດີ",
  cvAuto:"ຖ້າບໍ່ໃສ່ຮູບປົກ ແອັບຈະໃຊ້ໜ້າທຳອິດຂອງ PDF ເປັນປົກ ຕາມຂະໜາດເດີມ", mkCover:"ກຳລັງສ້າງປົກຈາກ PDF", upAudio:"ອັບໂຫຼດສຽງ", upAudioS:"ເລືອກໄຟລ໌ສຽງຈາກໂທລະສັບ, ເລືອກພຣະອາຈານ ແລະ ໂຟນເດີ", albumN2:"ໃສ່ໃນໂຟນເດີ", newAlbum:"＋ ໂຟນເດີໃໝ່", newAlbumN:"ຊື່ໂຟນເດີໃໝ່", cvAlbum:"ຮູບປົກໂຟນເດີ (ບໍ່ໃສ່ = ແອັບສ້າງປົກສີທອງຈາກຊື່ໃຫ້)", cvKeep:"ບໍ່ເລືອກ = ໃຊ້ປົກເດີມ", changeCover:"ປ່ຽນປົກ",
  sm:'ສະມາທິ', audio:'ສຽງ', books:'ປຶ້ມ', yt:'ວິດີໂອ', searchBooks:'ຊອກຫາປຶ້ມ', searchAlbums:'ຊອກຫາອັລບັ້ມ', all:'ທັງໝົດ', bkLo:'ປຶ້ມລາວ', bkTh:'ປຶ້ມໄທ', bkEn:'ປຶ້ມອັງກິດ', bkTpl:'ພຣະໄຕຣປິດົກລາວ', bkTpt:'ພຣະໄຕຣປິດົກໄທ', bkTpe:'ພຣະໄຕຣປິດົກອັງກິດ', tpeNote:'ແປໂດຍ Bhikkhu Sujato ແລະ Bhikkhu Brahmali (SuttaCentral ແຈກຟຣີ). ຍັງບໍ່ມີພຣະອະພິທຳ ແລະ ພຣະສູດບາງເຫຼັ້ມ', alCover:'ປ່ຽນປົກອັລບັ້ມ', bkLang:'ພາສາຂອງປຶ້ມ', langAuto:'ແອັບເລືອກໃຫ້ເອງຕາມຊື່ປຶ້ມ ປ່ຽນໄດ້', noLangBk:'ຍັງບໍ່ມີປຶ້ມພາສານີ້',
  qList:'ລາຍການທີ່ຈະຫຼິ້ນ', items:'ລາຍການ', favAdd:'ເພີ່ມໃນລາຍການທີ່ມັກ', favRm:'ເອົາອອກຈາກລາຍການທີ່ມັກ', kBooks:'ປຶ້ມ', kMp3:'ສຽງ MP3', kAudio:'ສຽງ', dlNone:'ຍັງບໍ່ມີລາຍການທີ່ດາວໂຫຼດ', favEmpty:'ກົດຮູບຫົວໃຈຢູ່ປຶ້ມ ຫຼື ສຽງ ເພື່ອເກັບໄວ້ທີ່ນີ້', favs:'ລາຍການທີ່ມັກ', downloads:'ດາວໂຫຼດ', noBooks:'ຍັງບໍ່ມີປຶ້ມ', noAlbums:'ຍັງບໍ່ມີອັລບັ້ມ', noYt:'ຍັງບໍ່ມີລິ້ງຢູທູບ',
  noFound:'ບໍ່ພົບ', ownerAdd:'ກົດປຸ່ມ ＋ ເພື່ອເພີ່ມ', noTracks:'ຍັງບໍ່ມີຄລິບສຽງ', read:'ອ່ານ', open:'ເປີດ',
  download:'ດາວໂຫຼດເກັບໄວ້ໃນເຄື່ອງ', downloaded:'ຢູ່ໃນເຄື່ອງແລ້ວ', removeDl:'ລຶບອອກຈາກເຄື່ອງ', edit:'ແກ້ໄຂ', del:'ລຶບ',
  save:'ບັນທຶກ', reoH:'ລາກປຶ້ມໄປວາງບ່ອນທີ່ຕ້ອງການ', reoDone:'ສຳເລັດ', reoHint:'ກົດຄ້າງທີ່ປຶ້ມ ແລ້ວລາກເພື່ອຈັດລຳດັບ', cancel:'ຍົກເລີກ', close:'ປິດ', addBook:'ເພີ່ມປຶ້ມ', editBook:'ແກ້ໄຂປຶ້ມ', addAlbum:'ເພີ່ມໂຟນເດີສຽງ', editAlbum:'ແກ້ໄຂໂຟນເດີ',
  addTracks:'ເພີ່ມຄລິບສຽງ', editTrack:'ແກ້ໄຂຄລິບສຽງ', addYt:'ເພີ່ມລິ້ງຢູທູບ', editYt:'ແກ້ໄຂລິ້ງຢູທູບ', addCat:'ເພີ່ມໝວດ', manageCats:'ຈັດການໝວດ',
  title:'ຊື່', author:'ຜູ້ແຕ່ງ / ຜູ້ຮຽບຮຽງ', teacher:'ຜູ້ສະແດງທັມ', category:'ໝວດ', kind:'ແບບ', kPdf:'ໄຟລ໌ PDF', kText:'ພິມ / ວາງຂໍ້ຄວາມ', kLink:'ລິ້ງ',
  pickPdf:'ແຕະເພື່ອເລືອກໄຟລ໌ PDF', keepFile:'ບໍ່ເລືອກ = ໃຊ້ໄຟລ໌ເດີມ', cover:'ຮູບໜ້າປົກ (ບໍ່ໃສ່ກໍໄດ້)', pickImg:'ແຕະເພື່ອເລືອກຮູບ', noCover:'ບໍ່ໃຊ້ຮູບປົກ',
  text:'ເນື້ອຫາ', url:'ລິ້ງ (https://...)', pickAudio:'ແຕະເພື່ອເລືອກໄຟລ໌ສຽງ (ເລືອກໄດ້ຫຼາຍໄຟລ໌)', orLink:'ຫຼື ໃສ່ລິ້ງສຽງ', linkTitle:'ຊື່ຄລິບ',
  saving:'ກຳລັງບັນທຶກ…', uploading:'ກຳລັງອັບໂຫຼດ', savedNote:'ບັນທຶກແລ້ວ ຄົນອື່ນຈະເຫັນໃນບໍ່ເທົ່າໃດນາທີ', saveErr:'ບັນທຶກບໍ່ສຳເລັດ',
  settings:'ຕັ້ງຄ່າ', language:'ພາສາ', owner:'ເຈົ້າຂອງ', ownerMode:'ໂໝດເຈົ້າຂອງ (ແກ້ໄຂໄດ້)', ownerKey:'ກະແຈເຈົ້າຂອງຈາກ GitHub',
  ownerIn:'ເຂົ້າໂໝດເຈົ້າຂອງ', ownerOn:'ເປີດໂໝດເຈົ້າຂອງແລ້ວ', ownerOff:'ອອກຈາກໂໝດເຈົ້າຂອງ', keyBad:'ກະແຈນີ້ໃຊ້ບໍ່ໄດ້ ຫຼື ບໍ່ມີສິດແກ້ໄຂແອັບນີ້',
  checking:'ກຳລັງກວດ…', offline:'ບໍ່ມີອິນເຕີເນັດ · ເປີດໄດ້ສະເພາະທີ່ດາວໂຫຼດໄວ້', needOnline:'ຕ້ອງເຊື່ອມອິນເຕີເນັດກ່ອນຈຶ່ງບັນທຶກໄດ້',
  appName:'ຊື່ແອັບ', nameLo:'ຊື່ພາສາລາວ', nameTh:'ຊື່ພາສາໄທ', storage:'ໄຟລ໌ທີ່ເກັບໃນເຄື່ອງນີ້', clearDl:'ລຶບໄຟລ໌ທີ່ດາວໂຫຼດທັງໝົດ',
  openYt:'ເປີດໃນ YouTube', openDrive:'ເປີດໃນ Google Drive', vBack:'ກັບຄືນ', vAlbNew:'ອັລບັ້ມວິດີໂອໃໝ່', vAlbEdit:'ແກ້ໄຂຊື່ ແລະ ປົກອັລບັ້ມ', vNet:'ຕ້ອງຕໍ່ອິນເຕີເນັດຈຶ່ງເບິ່ງວິດີໂອໄດ້', clips:'ຄລິບ', speed:'ຄວາມໄວ', sleep:'ຕັ້ງເວລາປິດ', min:'ນາທີ', off:'ປິດ', endClip:'ຈົບຄລິບນີ້',
  page:'ໜ້າ', confirmDel:'ລຶບແທ້ບໍ?', tooBig:'ໄຟລ໌ໃຫຍ່ເກີນ '+MAXMB+' MB ກະລຸນາບີບໄຟລ໌ ຫຼື ໃສ່ເປັນລິ້ງແທນ', dlFail:'ດາວໂຫຼດບໍ່ໄດ້',
  loading:'ກຳລັງໂຫຼດ…', dlFirst:'ປຶ້ມຫົວນີ້ ຕ້ອງດາວໂຫຼດກ່ອນ ຈຶ່ງອ່ານໄດ້', dlRead:'ດາວໂຫຼດ ແລ້ວອ່ານ', openErr:'ເປີດບໍ່ໄດ້ ລອງເຊື່ອມອິນເຕີເນັດ ຫຼື ດາວໂຫຼດເກັບໄວ້ກ່ອນ', reconn:'ສັນຍານອ່ອນ ກຳລັງຕໍ່ສຽງຄືນ…', up:'ຍ້າຍຂຶ້ນ', down:'ຍ້າຍລົງ',
  catNotEmpty:'ໝວດນີ້ຍັງມີປຶ້ມ ຍ້າຍປຶ້ມອອກກ່ອນ', need:'ກະລຸນາໃສ່', share:'ແບ່ງປັນແອັບ', version:'ເວີຊັນ',
  keySteps:'ວິທີສ້າງກະແຈ (ເຮັດຄັ້ງດຽວ)', keyNote:'ກະແຈເກັບໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ ຢ່າສົ່ງໃຫ້ໃຜ. ຄົນອື່ນທີ່ເປີດແອັບຈະເຫັນແຕ່ໜ້າເບິ່ງ.',
  linkCantDl:'ລິ້ງນີ້ເກັບໄວ້ໃນເຄື່ອງບໍ່ໄດ້ ຟັງໄດ້ຕອນມີເນັດ', fileBadType:'ໄຟລ໌ນີ້ບໍ່ແມ່ນ', words:'ຕົວອັກສອນ', ofTotal:'ຈາກ',
  dlOk:'ເກັບໄວ້ໃນເຄື່ອງແລ້ວ', bookN:'ປຶ້ມ', albumN:'ອັລບັ້ມ', video:'ວິດີໂອ', channel:'ຊ່ອງ', playlist:'ລາຍການ', fontSize:'ຂະໜາດຕົວໜັງສື',
  moveTo:'ຍ້າຍໄປໝວດ', cont:'ອ່ານຕໍ່', savePhone:'ບັນທຶກໄຟລ໌ PDF ລົງໂທລະສັບ', savedPhone:'ບັນທຶກແລ້ວ ເບິ່ງໃນໂຟນເດີ Download', playAll:'ຫຼິ້ນທັງໝົດ', newer:'ມີເວີຊັນໃໝ່ ແຕະເພື່ອໂຫຼດ', added:'ເພີ່ມແລ້ວ', autoTitle:'ດຶງຊື່ອັດຕະໂນມັດ', nameEn:'ຊື່ພາສາອັງກິດ (ບໍ່ໃສ່ກໍໄດ້)', chooseLang:'ເລືອກພາສາ',
  bigT:'ໄຟລ໌ນີ້ໃຫຍ່ເກີນ '+MAXMB+' MB ແອັບເກັບເອງບໍ່ໄດ້ ໃຫ້ໃສ່ເປັນລິ້ງ Google Drive ແທນ:', bigS1:'ເປີດແອັບ Google Drive ກົດ ＋ ແລ້ວອັບໂຫຼດໄຟລ໌ນີ້', bigS2:'ກົດ ⋮ ທີ່ໄຟລ໌ > ແບ່ງປັນ > ການເຂົ້າເຖິງ: ທຸກຄົນທີ່ມີລິ້ງ', bigS3:'ກົດສຳເນົາລິ້ງ ແລ້ວມາວາງໃນຊ່ອງລິ້ງຂ້າງລຸ່ມນີ້',
  menu:'ເມນູ', mNews:'ຂ່າວສານ', mGroups:'ກຸ່ມສົນທະນາທັມ', mContact:'ຂໍ້ມູນຕິດຕໍ່', mUpd:'ອັບເດດຂໍ້ມູນໃໝ່',
  noNews:'ຍັງບໍ່ມີຂ່າວສານ', noLinks:'ຍັງບໍ່ມີລິ້ງ', noContact:'ຍັງບໍ່ມີຂໍ້ມູນຕິດຕໍ່', addNews:'ເພີ່ມຂ່າວ', editNews:'ແກ້ໄຂຂ່າວ', addLink:'ເພີ່ມລິ້ງ', editLink:'ແກ້ໄຂລິ້ງ', editContact:'ແກ້ໄຂຂໍ້ມູນຕິດຕໍ່',
  body:'ເນື້ອຂ່າວ', updating:'ກຳລັງອັບເດດ…', updated:'ອັບເດດແລ້ວ ຂໍ້ມູນເປັນລ່າສຸດ', offUpd:'ບໍ່ມີອິນເຕີເນັດ ອັບເດດບໍ່ໄດ້', newerQ:'ມີເວີຊັນໃໝ່ ໂຫຼດດຽວນີ້ບໍ?', contactHint:'ເບີໂທ, Facebook, WhatsApp, ທີ່ຢູ່ …', linkName:'ຊື່ເວັບ / ຊື່ກຸ່ມ',
  cal:"ປະຕິທິນ", calTitle:"ປະຕິທິນພຸດ", calOf:"ປະຕິທິນ", otherMonths:"ເບິ່ງເດືອນອື່ນໆ", vMonth:"ເດືອນ", vYear:"ປີ", be:"ພ.ສ.", today:"ມື້ນີ້", tomorrow:"ມື້ອື່ນ", yesterday:"ມື້ວານ", inDays:"ອີກ {n} ມື້", daysAgo:"{n} ມື້ກ່ອນ", sutta:"ພຣະສູດ", source:"ທີ່ມາ", readSutta:"ອ່ານພຣະສູດ", suttaSoon:"ຄຳແປພາສາລາວຂອງພຣະສູດນີ້ ກຳລັງກວດທານ ແລະ ຈະເພີ່ມໃນໄວໆນີ້", suttaOwner:"ວາງຄຳແປພຣະສູດຈາກພຣະໄຕຣປິດົກພາສາລາວທີ່ເຊື່ອຖືໄດ້ ໂດຍກົດ ⋮ › ແກ້ໄຂ", importantDays:"ວັນສຳຄັນ", inMonth:"ວັນພຣະ ແລະ ວັນສຳຄັນໃນເດືອນນີ້", noEvent:"ມື້ນີ້ບໍ່ແມ່ນວັນພຣະ ຫຼື ວັນສຳຄັນ", addCal:"ເພີ່ມໃສ່ປະຕິທິນໂທລະສັບ", gcalNote:"ເປີດ Google Calendar ແລ້ວກົດບັນທຶກ. ຕັ້ງການແຈ້ງເຕືອນໄດ້ໃນນັ້ນ.", icsBtn:"ດາວໂຫຼດໄຟລ໌ປະຕິທິນ (.ics)", icsNote:"ເປີດໄຟລ໌ແລ້ວກົດເພີ່ມ. ໂທລະສັບຈະແຈ້ງເຕືອນ 6 ໂມງແລງມື້ກ່ອນ ແລະ 6 ໂມງເຊົ້າມື້ນັ້ນ ເຖິງວ່າຈະບໍ່ໄດ້ເປີດແອັບ.", icsDone:"ດາວໂຫຼດແລ້ວ ເປີດໄຟລ໌ເພື່ອເພີ່ມໃສ່ປະຕິທິນ", icsYear:"ເພີ່ມວັນສຳຄັນປີ {y} ໃສ່ໂທລະສັບ", icsYearPhra:"ເພີ່ມວັນສຳຄັນ ແລະ ວັນພຣະທັງປີ {y}", fromCal:"ຈາກປະຕິທິນ", openCal:"ເປີດປະຕິທິນ", addDay:"ເພີ່ມວັນສຳຄັນ", editDay:"ແກ້ໄຂວັນສຳຄັນ", date:"ວັນທີ", meaning:"ຄວາມໝາຍ ແລະ ປະຫວັດ", timeL:"ເວລາ", suttaName:"ຊື່ພຣະສູດ", suttaRef:"ທີ່ມາໃນພຣະໄຕຣປິດົກ", suttaText:"ຄຳແປພຣະສູດ (ວາງຈາກພຣະໄຕຣປິດົກພາສາລາວ)", allYears:"ຊື່ ຄວາມໝາຍ ແລະ ພຣະສູດ ໃຊ້ທຸກປີ. ວັນທີແມ່ນສະເພາະປີນີ້.", allPhra:"ໃຊ້ກັບວັນພຣະທຸກມື້.", hiddenDay:"ເຊື່ອງໄວ້", restore:"ກົດເພື່ອສະແດງຄືນ", calRange:"ປະຕິທິນມີຂໍ້ມູນປີ 2025–2031", calSrc:"ວັນພຣະ ແລະ ວັນສຳຄັນ ຄຳນວນຕາມຈັນທະຄະຕິລາວ ແລະ ກວດກັບວັນບຸນທາງການຂອງລາວ.", dateOutYear:"ວັນທີຕ້ອງຢູ່ໃນປີ", phraShort:"ວັນພຣະ",
 },
 th: {
  auLo:'เสียงลาว', auTh:'เสียงไทย', auEn:'เสียงอังกฤษ', auLang:'ภาษาของเสียง', noLangAu:'ยังไม่มีเสียงภาษานี้',
  impBk:'นำเข้าหนังสือจาก archive.org', impBkS:'ทำเป็นชุดหนังสือ เช่น พระไตรปิฎก', setN:'ชื่อชุดหนังสือ', vols:'เล่ม', vol:'เล่ม', parts:'หมวด', impBkNone:'ไม่พบไฟล์ PDF ในรายการนี้', impBkSum:'พบ {n} เล่ม ใน {a} หมวด', impBkSkip:'มีอยู่แล้ว {n} เล่ม จะข้าม', impBkNote:'หนังสือเปิดจาก archive.org โดยตรง ไม่อัปโหลดขึ้น GitHub', impIA:'นำเข้าเสียงจาก archive.org', impIAs:'ใส่ลิงก์หรือรหัส แอปจะสร้างอัลบั้มให้', impId:'ลิงก์หรือรหัส archive.org', impLoad:'โหลดรายชื่อ', impNone:'ไม่พบไฟล์ MP3 ในรายการนี้', impErr:'โหลดจาก archive.org ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่', impSum:'พบ {n} เรื่อง ใน {a} อัลบั้ม', impSkip:'มีอยู่แล้ว {n} เรื่อง จะข้าม', impSave:'ใส่เข้าแอป', impNote:'เสียงเล่นจาก archive.org โดยตรง ไม่อัปโหลดขึ้น GitHub', impMore:'อื่น ๆ', dlAllQ:'ดาวน์โหลด {n} เรื่อง ({mb}) เก็บไว้ในเครื่องไหม', rmDlQ:'ลบออกจากเครื่องไหม ยังฟังออนไลน์ได้อยู่', dlCors:'แหล่งนี้ไม่อนุญาตให้แอปเก็บไฟล์ ยังฟังออนไลน์ได้', dlStop:'หยุด', mContactOnly:'ข้อมูลติดต่อ', mGroupOnly:'กลุ่มสนทนาธรรม', dailyT:'แจ้งเตือนทุกวัน', dailyS:'วันพระ วันสำคัญ และข่าวใหม่', dailyOn:'เปิดอยู่', dailyOff:'ปิดอยู่', dailyNo:'โทรศัพท์นี้ยังไม่รองรับการแจ้งเตือน ใน iPhone ให้เพิ่มแอปไว้ที่หน้าจอโฮมก่อน', dailyDen:'คุณไม่ได้อนุญาตการแจ้งเตือน เปิดได้ในการตั้งค่าของโทรศัพท์', dailyBg:'เครื่องนี้จะเตือนทุกวัน แม้ไม่ได้เปิดแอป', dailyFg:'เครื่องนี้จะเตือนเมื่อเปิดแอปแต่ละวัน', dailyTest:'จะแจ้งเตือนแบบนี้ทุกวัน', newsNew:'ข่าวใหม่', nothingToday:'วันนี้ไม่มีวันสำคัญ',
  donName:'ชื่อบัญชี', donNo:'เลขบัญชี', donCur:'สกุลเงิน', donBank:'ธนาคาร', donAccs:'บัญชีและ QR รับบริจาค', donAdd:'เพิ่มบัญชี / สกุลเงิน', donRm:'ลบบัญชีนี้', copyNo:'คัดลอกเลขบัญชี', donNoAcc:'ยังไม่มีบัญชีหรือ QR กด “แก้ไข” เพื่อเพิ่ม', optional:'ไม่บังคับ', lblEdit:'แก้ไขชื่อปุ่มและเมนู', lblNote:'ชื่อใหม่ทุกคนจะเห็น เว้นว่าง = ใช้ชื่อเดิม ภาษา:', lblDef:'ชื่อเดิม', lblReset:'กลับเป็นชื่อเดิมทั้งหมด', home:'หน้าแรก', hListen:'ฟังเสียงธรรม', hRead:'อ่านหนังสือ', hNext:'วันพระถัดไป', hMsg:'ส่งข้อความ', hContact:'ติดต่อเรา',
  radio:'วิทยุธรรมะ', radioSub:'กดครั้งเดียว ฟังธรรมต่อเนื่อง', radioOn:'กำลังเล่น', radioPause:'หยุดไว้', noRadio:'ยังไม่มีเสียงธรรม', noRadioOff:'ไม่มีอินเทอร์เน็ต และยังไม่ได้เก็บเสียงไว้ในเครื่อง',
  contHead:'ทำต่อจากครั้งก่อน', seeAll:'ดูทั้งหมด', contListen:'ฟังต่อ', searchAll:'ค้นหา หนังสือ เสียงธรรม อาจารย์…', sTeachers:'อาจารย์', sFolders:'โฟลเดอร์', sClips:'เสียงธรรม',
  tz0:'ปกติ', tz1:'ใหญ่', tz2:'ใหญ่มาก', tzA:'ก', srch:'ค้นหา', shrinkN:'ไฟล์ใหญ่เกิน '+MAXMB+' MB · แอปจะย่อให้เองตอนกดบันทึก (หน้าหนังสือจะเป็นรูป อ่านได้เหมือนเดิม)', shrinkA:'ไฟล์ที่เกิน '+MAXMB+' MB แอปจะย่อเป็น MP3 เสียงพูดให้เองตอนกดบันทึก', shrinkP:'กำลังย่อไฟล์', shrinkW:'ไฟล์เสียงยาวอาจใช้เวลาหลายนาที · กรุณาเปิดแอปค้างไว้ อย่าปิดหน้าจอ', shrinkOk:'ย่อไฟล์แล้ว', shrinkNo:'ย่อแล้วยังใหญ่เกิน '+MAXMB+' MB', shareIt:'แชร์', shareVia:'แชร์ผ่าน', copyLink:'คัดลอกลิงก์', linkCopied:'คัดลอกลิงก์แล้ว',
  mLinks:'ติดต่อและกลุ่ม', mGroupsH:'กลุ่มสนทนา', mDon:'ร่วมบริจาค', donNoQr:'ยังไม่มีรูป QR', donEdit:'แก้ไขข้อความและ QR', donTitle:'หัวข้อ', donBody:'ข้อความ', donInt:'สิ่งที่ควรทราบก่อนถวายจาคะ', donNoteL:'สิ่งที่ควรทราบ (ขึ้นก่อนเมื่อกดจาคะ)', donIntH:'ตัวอย่างคำตั้งเจตนา', donIntL:'ตัวอย่างคำตั้งเจตนา', donGo:'ตั้งเจตนาแล้ว · ไปต่อ',
  donQr:'รูป QR รับบริจาค', donQrRm:'เอารูป QR ออก', donSaveQr:'บันทึกรูป QR ลงเครื่อง', donHint:'บันทึกรูปนี้ แล้วเปิดในแอปธนาคารเพื่อสแกน', donReset:'ใช้ข้อความเดิม',
  icsAll:"เตือนทุกวันพระ (กดครั้งเดียว)", icsAllSub:"วันพระและวันสำคัญทั้งหมดถึงปี {y} ลงปฏิทินในโทรศัพท์", icsAllNote:"โทรศัพท์จะเตือน 18:00 วันก่อน และ 06:00 ของวันนั้น แม้ไม่ได้เปิดแอป iPhone: กด “เพิ่มทั้งหมด” Android: เปิดไฟล์ด้วยแอปปฏิทินของเครื่อง", icsAllDone:"ดาวน์โหลดแล้ว {n} วัน เปิดไฟล์แล้วกดเพิ่มทั้งหมด", myNote:"บันทึกของฉัน", notePh:"เขียนบันทึกสำหรับวันนี้...", noteSaved:"บันทึกแล้ว", noteDel:"ลบบันทึก", notePriv:"เก็บไว้ในเครื่องนี้เท่านั้น ไม่มีใครเห็น", noteMark:"มีบันทึก",
  mStats:"สถิติการใช้แอป", mChat:"ข้อความและความคิดเห็น", chatSub:"พิมพ์หาเจ้าของแอป และอ่านคำตอบ", chatPriv:"ข้อความของคุณ มีแต่เจ้าของแอปที่อ่านได้", chatPh:"พิมพ์ข้อความ...", yourName:"ชื่อของคุณ (ไม่ใส่ก็ได้)", send:"ส่ง", chatEmpty:"ยังไม่มีข้อความ ถามหรือแสดงความคิดเห็นได้เลย", chatOff:"ห้องสนทนายังไม่เปิด", chatErr:"ส่งไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่", chatSlow:"รอสักครู่ แล้วส่งใหม่", chatLoadErr:"โหลดข้อความไม่ได้ ตรวจอินเทอร์เน็ต", inbox:"กล่องข้อความ", noThreads:"ยังไม่มีใครส่งข้อความมา", guest:"ผู้ชม", ownerName:"เจ้าของแอป", delThread:"ลบการสนทนานี้", chatSet:"ตั้งค่าห้องสนทนา", chatUrl:"ลิงก์ Web app (https://script.google.com/...)", chatKey:"รหัสเจ้าของ", chatKeyNote:"รหัสนี้เก็บไว้ในเครื่องนี้เท่านั้น ใช้เมื่อตั้งห้องสนทนาในโทรศัพท์เครื่องอื่น อย่าส่งให้คนอื่น", chatHow:"วิธีเปิดห้องสนทนา (ทำครั้งเดียว ทำในคอมง่ายกว่า)", chatS1:"เปิด script.google.com ด้วยบัญชี Google ของคุณ กด New project", chatS2:"ลบโค้ดที่มีอยู่ แล้ววางโค้ดที่คัดลอกจากปุ่มด้านล่าง กดบันทึก", chatS3:"กด Deploy › New deployment › เลือก Web app ตั้ง Execute as: Me และ Who has access: Anyone กด Deploy แล้วกด Authorize เพื่ออนุญาต", chatS4:"คัดลอกลิงก์ Web app มาวางในช่องนี้ แล้วกดบันทึก", copyCode:"คัดลอกโค้ด", copied:"คัดลอกแล้ว", chatBadUrl:"ลิงก์ไม่ถูก ต้องเป็นลิงก์ Web app ที่ลงท้ายด้วย /exec", chatNoReach:"เชื่อมต่อลิงก์นี้ไม่ได้ ตรวจว่าเลือก Who has access: Anyone", chatTaken:"ห้องนี้ตั้งไว้ในเครื่องอื่นแล้ว ใส่รหัสเจ้าของจากเครื่องนั้น", chatOn:"เปิดห้องสนทนาแล้ว", chatNoKey:"เครื่องนี้ยังไม่มีรหัสเจ้าของ เปิด ตั้งค่าห้องสนทนา",
  teachers:"พระอาจารย์", folders:"โฟลเดอร์", folder:"โฟลเดอร์", newFolder:"＋ โฟลเดอร์ใหม่", otherFolders:"โฟลเดอร์อื่นๆ", teacherN:"ชื่อพระอาจารย์", editTeacher:"แก้ไขชื่อและปกพระอาจารย์", cvTeacher:"รูปพระอาจารย์ (ไม่ใส่ = ใช้ปกสีทอง)", folderN:"ชื่อโฟลเดอร์ (หัวข้อ)", addFolder:"เพิ่มโฟลเดอร์", editFolder:"แก้ไขโฟลเดอร์",
  cvAuto:"ถ้าไม่ใส่รูปปก แอปจะใช้หน้าแรกของ PDF เป็นปก ตามขนาดเดิม", mkCover:"กำลังสร้างปกจาก PDF", upAudio:"อัปโหลดเสียง", upAudioS:"เลือกไฟล์เสียงจากโทรศัพท์ เลือกพระอาจารย์และโฟลเดอร์", albumN2:"ใส่ในโฟลเดอร์", newAlbum:"＋ โฟลเดอร์ใหม่", newAlbumN:"ชื่อโฟลเดอร์ใหม่", cvAlbum:"รูปปกโฟลเดอร์ (ไม่ใส่ = แอปสร้างปกสีทองจากชื่อให้)", cvKeep:"ไม่เลือก = ใช้ปกเดิม", changeCover:"เปลี่ยนปก",
  sm:'สมาธิ', audio:'เสียง', books:'หนังสือ', yt:'วิดีโอ', searchBooks:'ค้นหาหนังสือ', searchAlbums:'ค้นหาอัลบั้ม', all:'ทั้งหมด', bkLo:'หนังสือลาว', bkTh:'หนังสือไทย', bkEn:'หนังสืออังกฤษ', bkTpl:'พระไตรปิฎกลาว', bkTpt:'พระไตรปิฎกไทย', bkTpe:'พระไตรปิฎกอังกฤษ', tpeNote:'แปลโดย Bhikkhu Sujato และ Bhikkhu Brahmali (SuttaCentral แจกฟรี) ยังไม่มีพระอภิธรรมและพระสูตรบางเล่ม', alCover:'เปลี่ยนปกอัลบั้ม', bkLang:'ภาษาของหนังสือ', langAuto:'แอปเลือกให้เองตามชื่อหนังสือ เปลี่ยนได้', noLangBk:'ยังไม่มีหนังสือภาษานี้',
  qList:'รายการที่จะเล่น', items:'รายการ', favAdd:'เพิ่มในรายการโปรด', favRm:'เอาออกจากรายการโปรด', kBooks:'หนังสือ', kMp3:'เสียง MP3', kAudio:'เสียง', dlNone:'ยังไม่มีรายการที่ดาวน์โหลด', favEmpty:'แตะรูปหัวใจที่หนังสือหรือเสียง เพื่อเก็บไว้ที่นี่', favs:'รายการโปรด', downloads:'ดาวน์โหลด', noBooks:'ยังไม่มีหนังสือ', noAlbums:'ยังไม่มีอัลบั้ม', noYt:'ยังไม่มีลิงก์ยูทูบ',
  noFound:'ไม่พบ', ownerAdd:'กดปุ่ม ＋ เพื่อเพิ่ม', noTracks:'ยังไม่มีคลิปเสียง', read:'อ่าน', open:'เปิด',
  download:'ดาวน์โหลดเก็บไว้ในเครื่อง', downloaded:'อยู่ในเครื่องแล้ว', removeDl:'ลบออกจากเครื่อง', edit:'แก้ไข', del:'ลบ',
  save:'บันทึก', reoH:'ลากหนังสือไปวางตรงที่ต้องการ', reoDone:'เสร็จ', reoHint:'กดค้างที่หนังสือ แล้วลากเพื่อจัดลำดับ', cancel:'ยกเลิก', close:'ปิด', addBook:'เพิ่มหนังสือ', editBook:'แก้ไขหนังสือ', addAlbum:'เพิ่มโฟลเดอร์เสียง', editAlbum:'แก้ไขโฟลเดอร์',
  addTracks:'เพิ่มคลิปเสียง', editTrack:'แก้ไขคลิปเสียง', addYt:'เพิ่มลิงก์ยูทูบ', editYt:'แก้ไขลิงก์ยูทูบ', addCat:'เพิ่มหมวด', manageCats:'จัดการหมวด',
  title:'ชื่อ', author:'ผู้แต่ง / ผู้เรียบเรียง', teacher:'ผู้แสดงธรรม', category:'หมวด', kind:'แบบ', kPdf:'ไฟล์ PDF', kText:'พิมพ์ / วางข้อความ', kLink:'ลิงก์',
  pickPdf:'แตะเพื่อเลือกไฟล์ PDF', keepFile:'ไม่เลือก = ใช้ไฟล์เดิม', cover:'รูปหน้าปก (ไม่ใส่ก็ได้)', pickImg:'แตะเพื่อเลือกรูป', noCover:'ไม่ใช้รูปปก',
  text:'เนื้อหา', url:'ลิงก์ (https://...)', pickAudio:'แตะเพื่อเลือกไฟล์เสียง (เลือกได้หลายไฟล์)', orLink:'หรือใส่ลิงก์เสียง', linkTitle:'ชื่อคลิป',
  saving:'กำลังบันทึก…', uploading:'กำลังอัปโหลด', savedNote:'บันทึกแล้ว คนอื่นจะเห็นในไม่กี่นาที', saveErr:'บันทึกไม่สำเร็จ',
  settings:'ตั้งค่า', language:'ภาษา', owner:'เจ้าของ', ownerMode:'โหมดเจ้าของ (แก้ไขได้)', ownerKey:'กุญแจเจ้าของจาก GitHub',
  ownerIn:'เข้าโหมดเจ้าของ', ownerOn:'เปิดโหมดเจ้าของแล้ว', ownerOff:'ออกจากโหมดเจ้าของ', keyBad:'กุญแจนี้ใช้ไม่ได้ หรือไม่มีสิทธิ์แก้ไขแอปนี้',
  checking:'กำลังตรวจ…', offline:'ไม่มีอินเทอร์เน็ต · เปิดได้เฉพาะที่ดาวน์โหลดไว้', needOnline:'ต้องต่ออินเทอร์เน็ตก่อนจึงบันทึกได้',
  appName:'ชื่อแอป', nameLo:'ชื่อภาษาลาว', nameTh:'ชื่อภาษาไทย', storage:'ไฟล์ที่เก็บในเครื่องนี้', clearDl:'ลบไฟล์ที่ดาวน์โหลดทั้งหมด',
  openYt:'เปิดใน YouTube', openDrive:'เปิดใน Google Drive', vBack:'กลับ', vAlbNew:'อัลบั้มวิดีโอใหม่', vAlbEdit:'แก้ชื่อและปกอัลบั้ม', vNet:'ต้องต่ออินเทอร์เน็ตจึงดูวิดีโอได้', clips:'คลิป', speed:'ความเร็ว', sleep:'ตั้งเวลาปิด', min:'นาที', off:'ปิด', endClip:'จบคลิปนี้',
  page:'หน้า', confirmDel:'ลบจริงไหม', tooBig:'ไฟล์ใหญ่เกิน '+MAXMB+' MB ลองบีบไฟล์ให้เล็กลง หรือใส่เป็นลิงก์แทน', dlFail:'ดาวน์โหลดไม่ได้',
  loading:'กำลังโหลด…', dlFirst:'หนังสือเล่มนี้ ต้องดาวน์โหลดก่อน จึงจะอ่านได้', dlRead:'ดาวน์โหลด แล้วอ่าน', openErr:'เปิดไม่ได้ ลองต่ออินเทอร์เน็ต หรือดาวน์โหลดเก็บไว้ก่อน', reconn:'สัญญาณอ่อน กำลังต่อเสียงใหม่…', up:'เลื่อนขึ้น', down:'เลื่อนลง',
  catNotEmpty:'หมวดนี้ยังมีหนังสือ ย้ายหนังสือออกก่อน', need:'กรุณาใส่', share:'แชร์แอป', version:'เวอร์ชัน',
  keySteps:'วิธีสร้างกุญแจ (ทำครั้งเดียว)', keyNote:'กุญแจเก็บไว้ในเครื่องนี้เท่านั้น อย่าส่งให้ใคร คนอื่นที่เปิดแอปจะเห็นแค่หน้าผู้ชม',
  linkCantDl:'ลิงก์นี้เก็บไว้ในเครื่องไม่ได้ ฟังได้ตอนมีเน็ต', fileBadType:'ไฟล์นี้ไม่ใช่', words:'ตัวอักษร', ofTotal:'จาก',
  dlOk:'เก็บไว้ในเครื่องแล้ว', bookN:'เล่ม', albumN:'อัลบั้ม', video:'วิดีโอ', channel:'ช่อง', playlist:'เพลย์ลิสต์', fontSize:'ขนาดตัวอักษร',
  moveTo:'ย้ายไปหมวด', cont:'อ่านต่อ', savePhone:'บันทึกไฟล์ PDF ลงโทรศัพท์', savedPhone:'บันทึกแล้ว ดูในโฟลเดอร์ Download', playAll:'เล่นทั้งหมด', newer:'มีเวอร์ชันใหม่ แตะเพื่อโหลด', added:'เพิ่มแล้ว', autoTitle:'ดึงชื่ออัตโนมัติ', nameEn:'ชื่อภาษาอังกฤษ (ไม่ใส่ก็ได้)', chooseLang:'เลือกภาษา',
  bigT:'ไฟล์นี้ใหญ่เกิน '+MAXMB+' MB แอปเก็บเองไม่ได้ ให้ใส่เป็นลิงก์ Google Drive แทน:', bigS1:'เปิดแอป Google Drive กด ＋ แล้วอัปโหลดไฟล์นี้', bigS2:'กด ⋮ ที่ไฟล์ > แชร์ > การเข้าถึง: ทุกคนที่มีลิงก์', bigS3:'กดคัดลอกลิงก์ แล้วมาวางในช่องลิงก์ด้านล่าง',
  menu:'เมนู', mNews:'ข่าวสาร', mGroups:'กลุ่มสนทนาธรรม', mContact:'ข้อมูลติดต่อ', mUpd:'อัปเดตข้อมูลใหม่',
  noNews:'ยังไม่มีข่าวสาร', noLinks:'ยังไม่มีลิงก์', noContact:'ยังไม่มีข้อมูลติดต่อ', addNews:'เพิ่มข่าว', editNews:'แก้ไขข่าว', addLink:'เพิ่มลิงก์', editLink:'แก้ไขลิงก์', editContact:'แก้ไขข้อมูลติดต่อ',
  body:'เนื้อข่าว', updating:'กำลังอัปเดต…', updated:'อัปเดตแล้ว ข้อมูลเป็นล่าสุด', offUpd:'ไม่มีอินเทอร์เน็ต อัปเดตไม่ได้', newerQ:'มีเวอร์ชันใหม่ โหลดตอนนี้ไหม?', contactHint:'เบอร์โทร, Facebook, WhatsApp, ที่อยู่ …', linkName:'ชื่อเว็บ / ชื่อกลุ่ม',
  cal:"ปฏิทิน", calTitle:"ปฏิทินพุทธ", calOf:"ปฏิทิน", otherMonths:"ดูเดือนอื่นๆ", vMonth:"เดือน", vYear:"ปี", be:"พ.ศ.", today:"วันนี้", tomorrow:"พรุ่งนี้", yesterday:"เมื่อวาน", inDays:"อีก {n} วัน", daysAgo:"{n} วันก่อน", sutta:"พระสูตร", source:"ที่มา", readSutta:"อ่านพระสูตร", suttaSoon:"คำแปลของพระสูตรนี้กำลังตรวจทาน และจะเพิ่มเร็วๆ นี้", suttaOwner:"วางคำแปลพระสูตรจากพระไตรปิฎกฉบับที่เชื่อถือได้ โดยกด ⋮ › แก้ไข", importantDays:"วันสำคัญ", inMonth:"วันพระและวันสำคัญในเดือนนี้", noEvent:"วันนี้ไม่ใช่วันพระหรือวันสำคัญ", addCal:"เพิ่มลงปฏิทินโทรศัพท์", gcalNote:"เปิด Google Calendar แล้วกดบันทึก ตั้งการแจ้งเตือนได้ในนั้น", icsBtn:"ดาวน์โหลดไฟล์ปฏิทิน (.ics)", icsNote:"เปิดไฟล์แล้วกดเพิ่ม โทรศัพท์จะแจ้งเตือน 6 โมงเย็นวันก่อน และ 6 โมงเช้าวันนั้น แม้ไม่ได้เปิดแอป", icsDone:"ดาวน์โหลดแล้ว เปิดไฟล์เพื่อเพิ่มลงปฏิทิน", icsYear:"เพิ่มวันสำคัญปี {y} ลงโทรศัพท์", icsYearPhra:"เพิ่มวันสำคัญและวันพระทั้งปี {y}", fromCal:"จากปฏิทิน", openCal:"เปิดปฏิทิน", addDay:"เพิ่มวันสำคัญ", editDay:"แก้ไขวันสำคัญ", date:"วันที่", meaning:"ความหมายและประวัติ", timeL:"เวลา", suttaName:"ชื่อพระสูตร", suttaRef:"ที่มาในพระไตรปิฎก", suttaText:"คำแปลพระสูตร (วางจากพระไตรปิฎก)", allYears:"ชื่อ ความหมาย และพระสูตร ใช้ทุกปี ส่วนวันที่ใช้เฉพาะปีนี้", allPhra:"ใช้กับวันพระทุกวัน", hiddenDay:"ซ่อนไว้", restore:"กดเพื่อแสดงอีกครั้ง", calRange:"ปฏิทินมีข้อมูลปี 2025–2031", calSrc:"วันพระและวันสำคัญคำนวณตามจันทรคติลาว และตรวจกับวันบุญทางการของลาว", dateOutYear:"วันที่ต้องอยู่ในปี", phraShort:"วันพระ",
 },
 en: {
  auLo:'Lao audio', auTh:'Thai audio', auEn:'English audio', auLang:'Audio language', noLangAu:'No audio in this language yet',
  impBk:'Import books from archive.org', impBkS:'Makes a book set, such as the Tipitaka', setN:'Book set name', vols:'volumes', vol:'Vol.', parts:'sections', impBkNone:'No PDF files in this item', impBkSum:'Found {n} volumes in {a} sections', impBkSkip:'{n} already in the app will be skipped', impBkNote:'Books open straight from archive.org and are not uploaded to GitHub', impIA:'Import audio from archive.org', impIAs:'Paste a link or ID and the app makes the albums', impId:'archive.org link or ID', impLoad:'Load the list', impNone:'No MP3 files in this item', impErr:'Could not load from archive.org. Check the internet and try again', impSum:'Found {n} talks in {a} albums', impSkip:'{n} already in the app will be skipped', impSave:'Add to the app', impNote:'Audio plays straight from archive.org and is not uploaded to GitHub', impMore:'Other', dlAllQ:'Download {n} talks ({mb}) to this phone?', rmDlQ:'Remove from this phone? You can still listen online', dlCors:'This source does not let the app keep the file. You can still listen online', dlStop:'Stop', mContactOnly:'Contact', mGroupOnly:'Dhamma discussion groups', dailyT:'Daily reminder', dailyS:'Uposatha days, important days and news', dailyOn:'On', dailyOff:'Off', dailyNo:'This phone does not support notifications yet. On iPhone, add the app to the Home Screen first', dailyDen:'Notifications are not allowed. You can allow them in the phone settings', dailyBg:'This phone will remind you each day, even when the app is closed', dailyFg:'This phone will remind you when you open the app each day', dailyTest:'You will get a reminder like this each day', newsNew:'New', nothingToday:'No special day today',
  donName:'Account name', donNo:'Account number', donCur:'Currency', donBank:'Bank', donAccs:'Donation accounts and QR', donAdd:'Add an account / currency', donRm:'Remove this account', copyNo:'Copy number', donNoAcc:'No account or QR yet. Tap Edit to add one', optional:'optional', lblEdit:'Rename buttons and menu', lblNote:'Everyone sees the new names. Leave empty to keep the original. Language:', lblDef:'Original', lblReset:'Back to the original names', home:'Home', hListen:'Listen', hRead:'Read books', hNext:'Next Uposatha day', hMsg:'Send a message', hContact:'Contact us',
  radio:'Dhamma radio', radioSub:'One tap plays talks one after another', radioOn:'Playing', radioPause:'Paused', noRadio:'No talks yet', noRadioOff:'No internet, and no talks kept on this phone',
  contHead:'Pick up where you left off', seeAll:'See all', contListen:'Keep listening', searchAll:'Search books, talks, teachers…', sTeachers:'Teachers', sFolders:'Folders', sClips:'Talks',
  tz0:'Normal', tz1:'Large', tz2:'Extra large', tzA:'A', srch:'Search', shrinkN:'Over '+MAXMB+' MB · the app will shrink it when you save (pages become pictures and read the same)', shrinkA:'Files over '+MAXMB+' MB will be shrunk to speech-quality MP3 when you save', shrinkP:'Shrinking the file', shrinkW:'Long audio can take several minutes · keep the app open and the screen on', shrinkOk:'File shrunk', shrinkNo:'Still over '+MAXMB+' MB after shrinking', shareIt:'Share', shareVia:'Share via', copyLink:'Copy link', linkCopied:'Link copied',
  mLinks:'Contact & groups', mGroupsH:'Discussion groups', mDon:'Donate', donNoQr:'No QR picture yet', donEdit:'Edit text and QR', donTitle:'Title', donBody:'Text', donInt:'Good to know before you give', donNoteL:'Good to know (shown first when Dana is tapped)', donIntH:'An example intention', donIntL:'Example intention', donGo:'I have set my intention · Continue',
  donQr:'Donation QR picture', donQrRm:'Remove the QR picture', donSaveQr:'Save the QR picture', donHint:'Save this picture, then open it in your bank app to scan', donReset:'Use the original text',
  icsAll:"Remind me of every Uposatha day (one tap)", icsAllSub:"All Uposatha and important days up to {y}, added to your phone calendar", icsAllNote:"Your phone reminds you at 18:00 the day before and 06:00 on the day, even with this app closed. iPhone: tap “Add All”. Android: open the file with your phone's calendar app", icsAllDone:"Downloaded {n} days. Open the file and add them all", myNote:"My note", notePh:"Write a note for this day...", noteSaved:"Saved", noteDel:"Delete note", notePriv:"Kept on this phone only. Nobody else sees it", noteMark:"Note",
  mStats:"App statistics", mChat:"Messages & comments", chatSub:"Write to the app owner and read replies", chatPriv:"Only the app owner can read your messages", chatPh:"Type a message...", yourName:"Your name (optional)", send:"Send", chatEmpty:"No messages yet. Ask a question or leave a comment", chatOff:"The chat room is not open yet", chatErr:"Could not send. Check the internet and try again", chatSlow:"Wait a moment, then send again", chatLoadErr:"Could not load messages. Check the internet", inbox:"Inbox", noThreads:"Nobody has written yet", guest:"Viewer", ownerName:"App owner", delThread:"Delete this conversation", chatSet:"Chat room settings", chatUrl:"Web app link (https://script.google.com/...)", chatKey:"Owner key", chatKeyNote:"This key stays on this phone. Use it to set up the chat room on another phone. Do not share it.", chatHow:"How to open the chat room (once; easier on a computer)", chatS1:"Open script.google.com with your Google account and tap New project", chatS2:"Delete the code there, paste the code from the button below, and save", chatS3:"Deploy › New deployment › Web app. Execute as: Me, Who has access: Anyone. Tap Deploy, then Authorize", chatS4:"Copy the Web app link, paste it here and save", copyCode:"Copy code", copied:"Copied", chatBadUrl:"Wrong link. It must be a Web app link ending in /exec", chatNoReach:"Cannot reach this link. Check Who has access: Anyone", chatTaken:"This chat room was set up on another phone. Enter the owner key from that phone", chatOn:"Chat room is open", chatNoKey:"This phone has no owner key yet. Open chat room settings",
  teachers:"Teachers", folders:"folders", folder:"Folder", newFolder:"＋ New folder", otherFolders:"Other folders", teacherN:"Teacher name", editTeacher:"Edit teacher name and picture", cvTeacher:"Teacher picture (none = gold cover)", folderN:"Folder name (topic)", addFolder:"Add folder", editFolder:"Edit folder",
  cvAuto:"No cover picture? The app uses the first page of the PDF, at its own size", mkCover:"Making the cover from the PDF", upAudio:"Upload audio", upAudioS:"Choose audio files from your phone, a teacher and a folder", albumN2:"Put in folder", newAlbum:"＋ New folder", newAlbumN:"New folder name", cvAlbum:"Folder cover picture (none = the app makes a gold title cover)", cvKeep:"Nothing chosen = keep the current cover", changeCover:"Change cover",
  sm:'Meditate', audio:'Audio', books:'Books', yt:'Video', searchBooks:'Search books', searchAlbums:'Search albums', all:'All', bkLo:'Lao books', bkTh:'Thai books', bkEn:'English books', bkTpl:'Lao Tipitaka', bkTpt:'Thai Tipitaka', bkTpe:'English Tipitaka', tpeNote:'Translated by Bhikkhu Sujato and Bhikkhu Brahmali (SuttaCentral, free to share). Abhidhamma and some Sutta books are not included.', alCover:'Change album cover', bkLang:'Book language', langAuto:'Picked from the title. You can change it.', noLangBk:'No books in this language yet',
  qList:'Play queue', items:'items', favAdd:'Add to favorites', favRm:'Remove from favorites', kBooks:'Books', kMp3:'MP3 audio', kAudio:'Audio', dlNone:'Nothing downloaded yet', favEmpty:'Tap the heart on a book or a talk to keep it here', favs:'Favorites', downloads:'Downloads', noBooks:'No books yet', noAlbums:'No albums yet', noYt:'No YouTube links yet',
  noFound:'Nothing found', ownerAdd:'Tap ＋ to add', noTracks:'No audio clips yet', read:'Read', open:'Open',
  download:'Download to this phone', downloaded:'On this phone', removeDl:'Remove from phone', edit:'Edit', del:'Delete',
  save:'Save', reoH:'Drag books to where you want them', reoDone:'Done', reoHint:'Press and hold a book, then drag to reorder', cancel:'Cancel', close:'Close', addBook:'Add book', editBook:'Edit book', addAlbum:'Add audio folder', editAlbum:'Edit folder',
  addTracks:'Add audio clips', editTrack:'Edit audio clip', addYt:'Add YouTube link', editYt:'Edit YouTube link', addCat:'Add category', manageCats:'Manage categories',
  title:'Title', author:'Author / compiler', teacher:'Teacher', category:'Category', kind:'Type', kPdf:'PDF file', kText:'Type / paste text', kLink:'Link',
  pickPdf:'Tap to choose a PDF file', keepFile:'Nothing chosen = keep the current file', cover:'Cover picture (optional)', pickImg:'Tap to choose a picture', noCover:'No cover picture',
  text:'Text', url:'Link (https://...)', pickAudio:'Tap to choose audio files (you can pick several)', orLink:'Or add an audio link', linkTitle:'Clip title',
  saving:'Saving…', uploading:'Uploading', savedNote:'Saved. Others will see it within a few minutes', saveErr:'Could not save',
  settings:'Settings', language:'Language', owner:'Owner', ownerMode:'Owner mode (can edit)', ownerKey:'Owner key from GitHub',
  ownerIn:'Enter owner mode', ownerOn:'Owner mode is on', ownerOff:'Leave owner mode', keyBad:'This key does not work or cannot edit this app',
  checking:'Checking…', offline:'No internet · only downloaded items open', needOnline:'Connect to the internet to save',
  appName:'App name', nameLo:'Lao name', nameTh:'Thai name', storage:'Files kept on this phone', clearDl:'Remove all downloaded files',
  openYt:'Open in YouTube', openDrive:'Open in Google Drive', vBack:'Back', vAlbNew:'New video album', vAlbEdit:'Edit album name and cover', vNet:'Connect to the internet to watch', clips:'clips', speed:'Speed', sleep:'Sleep timer', min:'min', off:'Off', endClip:'End of this clip',
  page:'Page', confirmDel:'Delete this?', tooBig:'File is larger than '+MAXMB+' MB. Make it smaller or add it as a link', dlFail:'Could not download',
  loading:'Loading…', dlFirst:'Please download this book first to read it', dlRead:'Download and read', openErr:'Cannot open. Connect to the internet or download it first', reconn:'Weak signal, reconnecting…', up:'Move up', down:'Move down',
  catNotEmpty:'This category still has books. Move them out first', need:'Please enter', share:'Share app', version:'Version',
  keySteps:'How to make the key (once)', keyNote:'The key stays on this phone only. Do not send it to anyone. Others who open the app only see the viewer page.',
  linkCantDl:'This link cannot be kept on the phone. It plays when online', fileBadType:'This file is not', words:'characters', ofTotal:'of',
  dlOk:'Kept on this phone', bookN:'books', albumN:'albums', video:'Video', channel:'Channel', playlist:'Playlist', fontSize:'Text size',
  moveTo:'Move to category', cont:'Continue reading', savePhone:'Save PDF file to phone', savedPhone:'Saved. Look in the Download folder', playAll:'Play all', newer:'New version available. Tap to load', added:'Added', autoTitle:'Title filled in automatically',
  nameEn:'English name (optional)', chooseLang:'Choose language',
  menu:'Menu', mNews:'News', mGroups:'Dhamma discussion groups', mContact:'Contact', mUpd:'Check for updates',
  noNews:'No news yet', noLinks:'No links yet', noContact:'No contact info yet', addNews:'Add news', editNews:'Edit news', addLink:'Add link', editLink:'Edit link', editContact:'Edit contact info',
  body:'News text', updating:'Updating…', updated:'Up to date. You have the latest content', offUpd:'No internet, so updates can\'t be checked', newerQ:'A new version is available. Load it now?', contactHint:'Phone, Facebook, WhatsApp, address …', linkName:'Website or group name',
  bigT:'This file is over '+MAXMB+' MB, too big for the app to store. Add it as a Google Drive link instead:', bigS1:'Open the Google Drive app, tap ＋ and upload this file', bigS2:'Tap ⋮ on the file > Share > General access: Anyone with the link', bigS3:'Tap Copy link, then paste it in the link box below',
  cal:"Calendar", calTitle:"Buddhist calendar", calOf:"Calendar", otherMonths:"Other months", vMonth:"Month", vYear:"Year", be:"BE", today:"Today", tomorrow:"Tomorrow", yesterday:"Yesterday", inDays:"In {n} days", daysAgo:"{n} days ago", sutta:"Sutta", source:"Source", readSutta:"Read the sutta", suttaSoon:"The translation of this sutta is being checked and will be added soon", suttaOwner:"Paste the sutta from a trusted Lao Tipitaka with ⋮ › Edit", importantDays:"Important days", inMonth:"Uposatha and important days this month", noEvent:"Today is not an Uposatha day or an important day", addCal:"Add to phone calendar", gcalNote:"Opens Google Calendar. Tap Save; you can set reminders there.", icsBtn:"Download calendar file (.ics)", icsNote:"Open the file and tap Add. Your phone reminds you at 6 pm the evening before and 6 am that day, even when the app is closed.", icsDone:"Downloaded. Open the file to add it to your calendar", icsYear:"Add {y} important days to your phone", icsYearPhra:"Add all {y} important and Uposatha days", fromCal:"From the calendar", openCal:"Open calendar", addDay:"Add important day", editDay:"Edit important day", date:"Date", meaning:"Meaning and history", timeL:"Time", suttaName:"Sutta name", suttaRef:"Tipitaka reference", suttaText:"Sutta translation (paste from the Tipitaka)", allYears:"Name, meaning and sutta apply every year. The date is for this year only.", allPhra:"Applies to every Uposatha day.", hiddenDay:"hidden", restore:"tap to show again", calRange:"The calendar covers 2025–2031", calSrc:"Uposatha and important days follow the Lao lunar calendar and were checked against official Lao dates.", dateOutYear:"The date must be in", phraShort:"Uposatha"
 }
};
Object.assign(L.lo, { dnDhamma:'ທັມມະວັນນີ້', dnSpecial:'ວັນສຳຄັນມື້ນີ້', dnMore:'ອ່ານເພີ່ມ', dnEarlier:'ຂ່າວວັນກ່ອນ' });
Object.assign(L.th, { dnDhamma:'ธรรมะวันนี้', dnSpecial:'วันสำคัญวันนี้', dnMore:'อ่านเพิ่ม', dnEarlier:'ข่าววันก่อน' });
Object.assign(L.en, { dnDhamma:'Today\'s Dhamma', dnSpecial:'A special day today', dnMore:'Read more', dnEarlier:'Earlier days' });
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
/* the owner's tagline and the homage to the Buddha, each in the chosen language (two parts: the drawer shows them on two lines) */
const TAGLINE = { lo: ['ລວບລວມ ເຜີຍແຜ່ ຊົງຈຳໄວ້', 'ຊຶ່ງຄຳສອນຂອງພຣະພຸດທະເຈົ້າ'], th: ['รวบรวม เผยแผ่ ทรงจำไว้', 'ซึ่งคำสอนของพระพุทธเจ้า'], en: ['Gathering, spreading', 'and keeping the Buddha’s teachings'] };
const NAMO = { lo: ['ນະໂມ ຕັສສະ', 'ພະຄະວະໂຕ', 'ອະຣະຫະໂຕ', 'ສັມມາສັມພຸດທັສສະ'], th: ['นะโม ตัสสะ', 'ภะคะวะโต', 'อะระหะโต', 'สัมมาสัมพุทธัสสะ'], en: ['Namo tassa', 'Bhagavato', 'Arahato', 'Samma-sambuddhassa'] };
const DANA = { lo: 'ຈາຄະ', th: 'จาคะ', en: 'Dana' };
(function splash() {
 const sp = document.getElementById('splash'); if (!sp) return;
 document.getElementById('spName').textContent = APPNAME[lang];
 const q = document.getElementById('spQ'); q.textContent = TAGLINE[lang].join(' '); q.lang = lang;
 const nv = document.getElementById('namo'); if (nv) { nv.lang = lang; nv.setAttribute('aria-label', NAMO[lang].join(' ')); nv.innerHTML = NAMO[lang].map(x => '<p>' + esc(x) + '</p>').join(''); }
 let gone = false;
 const rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
 // aim the light from the two top corners at the Bodhi tree
 const aim = () => {
  const lg = sp.querySelector('.sp-logo'); if (!lg || !lg.getBoundingClientRect) return;
  const r = lg.getBoundingClientRect(), W = window.innerWidth || 390, H = window.innerHeight || 844;
  const x = (r.left + r.width / 2) || W / 2, y = (r.top + r.height * 0.5) || H * 0.55;
  const d = Math.hypot(x, y) || H;
  sp.style.setProperty('--ba', (Math.atan2(y, x) * 180 / Math.PI).toFixed(1) + 'deg');
  sp.style.setProperty('--bl', Math.round(d * 1.35) + 'px');
  sp.style.setProperty('--bw', Math.round(Math.max(r.width || 0, Math.min(W, H) * 0.5) * 1.15) + 'px');
 };
 try { aim(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { aim(); } catch (e) {} }); window.addEventListener('resize', aim); } catch (e) {}
 const hide = () => { if (gone) return; gone = true; window.removeEventListener('resize', aim); sp.classList.add('out'); setTimeout(() => sp.remove(), 600); };
 // one opening page: the homage to the Buddha (Namo), the tree and the name; a tap anywhere skips it
 sp.addEventListener('click', hide);
 setTimeout(hide, rm ? 2600 : 6200);
})();
let tok = LS.get('tok', '');
let owner = !!tok;
let tab = 'home';
let radio = false;
/* search key: Lao letters become their Thai twins, letters that sound alike are merged and vowel/tone marks dropped,
   so ອານາປານະສະຕິ finds อานาปานสติ and ທັມ finds ธรรม */
const FOLDC = { 'ฆ': 'ค', 'ธ': 'ท', 'ถ': 'ท', 'ภ': 'พ', 'ศ': 'ส', 'ษ': 'ส', 'ฎ': 'ด', 'ฏ': 'ด', 'ต': 'ด', 'ฐ': 'ท', 'ฑ': 'ท', 'ฒ': 'ท', 'ณ': 'น', 'ญ': 'ย', 'ฬ': 'ล', 'ร': 'ล', 'ฌ': 'ช', 'ฃ': 'ข', 'ฅ': 'ค' };
function fold(x) {
 let o = '';
 for (const ch of String(x || '').toLowerCase()) {
  const c = ch.codePointAt(0);
  if (c === 0x0EDC) o += 'หน'; else if (c === 0x0EDD) o += 'หม'; else if (c === 0x0EBC) o += 'ล'; else if (c === 0x0EBD) o += 'ย';
  else if (c >= 0x0E81 && c <= 0x0EDF) o += String.fromCodePoint(c - 0x80); else o += ch;
 }
 o = o.replace(/รร/g, '').replace(/[ะั็่้๊๋์ํฺ\u0E3B]/g, '');
 return o.replace(/[\u0E01-\u0E2E]/g, ch => FOLDC[ch] || ch).replace(/([\u0E01-\u0E2E])\1+/g, '$1').replace(/\s+/g, ' ');
}
const fHas = (hay, q) => fold(hay).includes(fold(q));
const BLANG = ['lo', 'th', 'en'], LANGK = { lo: 'bkLo', th: 'bkTh', en: 'bkEn' };
/* extra shelves next to the language chips (the Lao and Thai Tipitaka, 45 volumes each, and the English one); their books carry shelf:'tpl' / 'tpt' / 'tpe' and show only there. The owner renames the chips in button names */
const SHELF = { tpl: 'bkTpl', tpt: 'bkTpt', tpe: 'bkTpe' }, isChip = c => BLANG.includes(c) || !!SHELF[c];
// book language from the script of its title: Lao, Thai or Latin letters; the most letters wins
function langOf(str) {
 let lo = 0, th = 0, en = 0;
 for (const ch of String(str || '')) { const c = ch.codePointAt(0); if (c >= 0x0E80 && c <= 0x0EFF) lo++; else if (c >= 0x0E00 && c <= 0x0E7F) th++; else if (/[A-Za-z]/.test(ch)) en++; }
 if (!lo && !th && !en) return '';
 return lo >= th && lo >= en ? 'lo' : th >= en ? 'th' : 'en';
}
const bookLang = b => BLANG.includes(b.lang) ? b.lang : (langOf(b.t) || langOf(b.a) || 'lo');
let catSel = LS.get('bkLang', 'lo'); if (!isChip(catSel)) catSel = 'lo';
let favs = new Set(LS.get('favs', []));
let pos = LS.get('pos', {});
let DL = new Set();
let C = null;
const t = k => { const o = C && C.labels && C.labels[lang]; return (o && typeof o[k] === 'string' && o[k]) || (L[lang] && L[lang][k]) || L.lo[k] || k; }; // owner's own names for buttons come first
const LANGS = [['lo', 'ພາສາລາວ', 'ລາວ'], ['th', 'ภาษาไทย', 'ไทย'], ['en', 'English', 'EN']];
const nm = o => !o ? '' : typeof o === 'string' ? o : (o[lang] || o.lo || o.th || '');
/* a count with its word; English says 1 item, 2 items */
const pl = (n, k) => { const w = t(k); return (typeof n === 'number' ? n.toLocaleString() : n) + ' ' + (lang === 'en' && String(n) === '1' ? w.replace(/s$/, '') : w); };
const appNm = () => { const n = C && C.app && C.app.name; return (n && typeof n === 'object' ? n[lang] : typeof n === 'string' ? n : '') || APPNAME[lang]; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function hue(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function defCat() {
 return { v: 1, app: { name: { lo: 'ທັມມະວົງສ໌', th: 'ธรรมะวงศ์' } },
  cats: [{ id: 'lao', name: { lo: 'ປຶ້ມລາວ', th: 'หนังสือลาว', en: 'Lao books' } }, { id: 'thai', name: { lo: 'ປຶ້ມໄທ', th: 'หนังสือไทย', en: 'Thai books' } }],
  books: [], albums: [], tracks: [], yt: [], menu: { news: [], groups: [], contact: '' } };
}
function normalize(c) { const d = defCat(); for (const k of ['app', 'cats', 'books', 'albums', 'tracks', 'yt', 'menu']) if (!c[k]) c[k] = d[k]; calNorm(c); if (!c.chat || typeof c.chat !== 'object') c.chat = {}; if (!c.donate || typeof c.donate !== 'object') c.donate = {}; if (c.labels && (typeof c.labels !== 'object' || Array.isArray(c.labels))) delete c.labels; if (!c.teachers || typeof c.teachers !== 'object' || Array.isArray(c.teachers)) c.teachers = {}; for (const k of ['news', 'groups']) if (!Array.isArray(c.menu[k])) c.menu[k] = []; if (typeof c.menu.contact !== 'string') c.menu.contact = ''; if (!c.app.name) c.app.name = d.app.name; for (const x of c.cats) { const dc = d.cats.find(y => y.id === x.id); if (dc && x.name && typeof x.name === 'object' && !x.name.en) x.name.en = dc.name.en; } return c; }
const catOf = id => C.cats.find(c => c.id === id);
const albumOf = id => C.albums.find(a => a.id === id);
const tracksOf = id => C.tracks.filter(x => x.al === id);

/* ---------- ui helpers ---------- */
let toastT;
function toast(msg, ms = 2600) { const e = $('#toast'); e.textContent = msg; e.classList.remove('hide'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.add('hide'), ms); }
let wake = null;
function busy(msg) {
 const e = $('#busy');
 if (msg === false) { e.classList.add('hide'); if (wake) { wake.then(w => w && w.release()).catch(() => {}); wake = null; } return; }
 $('#busyT').textContent = msg; e.classList.remove('hide');
 if (!wake && navigator.wakeLock) wake = navigator.wakeLock.request('screen').catch(() => null);
}
const IC = {
 hpi: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-9 9v6.5A2.5 2.5 0 0 0 5.5 21H7a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1H5v-1a7 7 0 0 1 14 0v1h-2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1.5a2.5 2.5 0 0 0 2.5-2.5V12a9 9 0 0 0-9-9z"/></svg>',
 bars: '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="4" height="10" rx="2"/><rect x="10" y="4" width="4" height="16" rx="2"/><rect x="16" y="8" width="4" height="12" rx="2"/></svg>',
 shuf: '<svg viewBox="0 0 24 24"><path d="M10.6 9.2 5.4 4 4 5.4l5.2 5.2zM14.5 4l2 2L4 18.6 5.4 20 18 7.5l2 2V4zm.3 9.4-1.4 1.4 3.1 3.1-2 2H20v-5.5l-2 2z"/></svg>',
 bkb: '<svg viewBox="0 0 44 32" aria-label="book"><path d="M22 7.5c-3.6-2.6-8.6-3.4-15-2.5v20c6.4-.9 11.4-.1 15 2.5 3.6-2.6 8.6-3.4 15-2.5V5c-6.4-.9-11.4-.1-15 2.5z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M22 8v19" stroke="currentColor" stroke-width="2.2"/><path d="M11 11.2c2.6-.2 5 .2 7 1M11 15.6c2.6-.2 5 .2 7 1M26 12.2c2-.8 4.4-1.2 7-1M26 16.6c2-.8 4.4-1.2 7-1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>',
 gauge: '<svg viewBox="0 0 24 24"><path d="M12 4a10 10 0 0 0-8.7 15h17.4A10 10 0 0 0 12 4zm0 2a8 8 0 0 1 7.5 11h-15A8 8 0 0 1 12 6zm4.2 2.4-4.6 4.7a1.6 1.6 0 1 0 1.4 1.3l4.6-4.6z"/></svg>',
 moon: '<svg viewBox="0 0 24 24"><path d="M14.6 2.2A10 10 0 1 0 21.8 14a8 8 0 0 1-7.2-11.8z"/></svg>',
 queue: '<svg viewBox="0 0 24 24"><path d="M3 6h13v2H3zm0 5h13v2H3zm0 5h8v2H3zm15-6v6.3a2.6 2.6 0 1 0 2 2.5V12h2.5v-2z"/></svg>',
 hp: '<svg viewBox="0 0 44 32" aria-label="MP3"><path d="M7 19v-3a15 15 0 0 1 30 0v3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="2.5" y="16.5" width="7" height="13" rx="3.2"/><rect x="34.5" y="16.5" width="7" height="13" rx="3.2"/><text x="22" y="27.6" text-anchor="middle" font-family="system-ui,sans-serif" font-size="8.6" font-weight="800">MP3</text></svg>',
 radio: '<svg viewBox="0 0 24 24"><path d="M3.2 6.3 16.6 1l.7 1.9L8.9 6H20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8c0-.8.5-1.5 1.2-1.7zM7 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm6 0v2h7v-2zm0 4v2h5v-2z"/></svg>',
 copy: '<svg viewBox="0 0 24 24"><path d="M16 1H5a2 2 0 0 0-2 2v13h2V3h11zm3 4H9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H9V7h10z"/></svg>',
 gear: '<svg viewBox="0 0 24 24"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3.3h-4l-.3 2.6a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1l.3 2.6h4l.3-2.6a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5A3.5 3.5 0 1 1 13 8.5a3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg>',
 donbox: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 1.6a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2zm0 1.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM3.6 7.6h16.8c.6 0 1.1.5 1.1 1.1v1.3c0 .6-.5 1.1-1.1 1.1H3.6c-.6 0-1.1-.5-1.1-1.1V8.7c0-.6.5-1.1 1.1-1.1zm5.4 1.05h6v.95H9zM4 11.8h16v8.1c0 .9-.7 1.6-1.6 1.6H5.6c-.9 0-1.6-.7-1.6-1.6zM12 19.9c-2.5-1.6-3.6-2.8-3.6-4.1 0-1 .8-1.7 1.7-1.7.8 0 1.4.4 1.9 1 .5-.6 1.1-1 1.9-1 .9 0 1.7.7 1.7 1.7 0 1.3-1.1 2.5-3.6 4.1z"/></svg>',
 gift: '<svg viewBox="0 0 24 24"><path d="M20 7h-2.2A3 3 0 0 0 12 3.8 3 3 0 0 0 6.2 7H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h7V7h2v5h7a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zM9 7a1 1 0 1 1 1-1v1zm5 0V6a1 1 0 1 1 1 1zM4 13v7a1 1 0 0 0 1 1h6v-8zm9 8h6a1 1 0 0 0 1-1v-7h-7z"/></svg>',
 search: '<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/></svg>',
 bell: '<svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>',
 msg: '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8.5L4 21.5V18a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 6v2h10V9zm0-3v2h10V6zm0 6v2h7v-2z"/></svg>',
 send: '<svg viewBox="0 0 24 24"><path d="M3 20.5 22 12 3 3.5 3 10l13 2-13 2z"/></svg>',
 upl: '<svg viewBox="0 0 24 24"><path d="M11 16V7.8l-3.3 3.3-1.4-1.4L12 4l5.7 5.7-1.4 1.4L13 7.8V16zM5 18h14v2H5z"/></svg>',
 folder: '<svg class="fo" viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2h8A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/></svg>',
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
 wheel: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="5"/><path d="M24 3v16M24 29v16M3 24h16M29 24h16M9.2 9.2l11.3 11.3M27.5 27.5l11.3 11.3M38.8 9.2L27.5 20.5M20.5 27.5L9.2 38.8"/></svg>',
 buddha: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="3.1" r="1.1"/><circle cx="12" cy="6.3" r="2.4"/><path d="M12 9.3c-2.6 0-4 1.6-4.4 4l-.8 4.2c-2 .3-3.4 1.1-3.4 2.2 0 1.3 4.1 2.3 8.6 2.3s8.6-1 8.6-2.3c0-1.1-1.4-1.9-3.4-2.2l-.8-4.2c-.4-2.4-1.8-4-4.4-4z"/></svg>',
 cal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14zM7 12h5v5H7z"/></svg>',
 clock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7z"/></svg>',
 lotus: '<svg viewBox="0 0 24 14" fill="currentColor"><path d="M12 1c-1.8 2-2.6 4.3-2.6 6.4 0 2.4 1.2 4.3 2.6 5.6 1.4-1.3 2.6-3.2 2.6-5.6C14.6 5.3 13.8 3 12 1zM6 4.5c-.3 2.6.4 5.2 2.5 7 1 .9 2.2 1.4 3.3 1.5-1.5-1.7-2.6-3.8-2.8-6.2C8 5.8 7 5 6 4.5zm12 0c-1 .5-2 1.3-3 2.3-.2 2.4-1.3 4.5-2.8 6.2 1.1-.1 2.3-.6 3.3-1.5 2.1-1.8 2.8-4.4 2.5-7zM1 8.5c1 2.6 3.6 4.5 7 4.5-.9-.4-1.7-1-2.4-1.7C4.4 10.1 2.8 9 1 8.5zm22 0c-1.8.5-3.4 1.6-4.6 2.8-.7.7-1.5 1.3-2.4 1.7 3.4 0 6-1.9 7-4.5z"/></svg>',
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
   Closing in code drops the entry a moment later; a layer opened right after reuses it instead.
   A layer that opens while that step back is still on its way waits for it, so the two never cross and the app is never left by mistake. */
let skipPop = 0, pendBack = 0, pendT = 0, goingBack = 0, waitPush = [];
function flushPush() { clearTimeout(goingBack); goingBack = 0; const q = waitPush; waitPush = []; q.forEach(st => history.pushState(st, '')); }
window.addEventListener('popstate', () => { if (skipPop > 0) { skipPop--; if (goingBack) flushPush(); return; } closeTop(); });
function dropEntry() { pendBack++; if (!pendT) pendT = setTimeout(() => { const n = pendBack; pendBack = 0; pendT = 0; if (n > 0) { skipPop++; goingBack = setTimeout(flushPush, 800); history.go(-n); } }, 0); }
function pushH(st) { if (pendBack > 0) { pendBack--; history.replaceState(st, ''); return; } if (goingBack) { waitPush.push(st); return; } history.pushState(st, ''); }
function done(s) { const i = stack.indexOf(s); if (i >= 0) { stack.splice(i, 1); s.close ? s.close() : s.remove(); dropEntry(); } }
function confirmDel(name) { return confirm(t('confirmDel') + (name ? '\n' + name : '')); }
function fileBox(id, label, accept, multiple) { return `<div class="filebox" id="${id}Box"><span id="${id}L">${esc(label)}</span><input type="file" id="${id}" accept="${accept}" ${multiple ? 'multiple' : ''}></div>`; }
function fmtMB(n) { return (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + ' MB'; }
function fmtT(s) { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); }

/* ---------- files ---------- */
const urlCache = new Map();
async function srcOf(path) {
 if (!path) return '';
 if (DL.has(path)) {
  if (urlCache.has(path)) return urlCache.get(path);
  const b = await fget(path).catch(() => null);
  if (b) { const u = URL.createObjectURL(b); urlCache.set(path, u); return u; }
 }
 return path;
}
/* the home tiles (favourites, downloads) redraw as soon as a heart or a download changes */
function homeSoon() { if (tab === 'home') try { rHome(); } catch (e) {} }
/* onp gets 0..1 while a book comes in, so the reader can show how far it has loaded */
async function blobOf(path, onp) {
 if (DL.has(path)) { const b = await fget(path).catch(() => null); if (b) return b; }
 const r = await fetch(path); if (!r.ok) throw new Error(r.status);
 const tot = onp && r.headers ? +r.headers.get('content-length') || 0 : 0;
 if (!tot || !r.body || !r.body.getReader) return r.blob();
 const rd = r.body.getReader(), parts = []; let got = 0;
 for (;;) { const { done: d, value } = await rd.read(); if (d) break; parts.push(value); got += value.length; onp(Math.min(1, got / tot)); }
 return new Blob(parts, { type: r.headers.get('content-type') || '' });
}
// one download for books and talks (own files or links such as archive.org); onp gets 0..1
const tsrc = x => (x && (x.file || x.url)) || '';
async function download(path, onp) {
 let r; try { r = await fetch(path, { cache: 'no-store' }); } catch (e) { if (/^https?:/.test(path)) throw new Error(t('dlCors')); throw e; }
 if (!r.ok) throw new Error('HTTP ' + r.status);
 let b; const tot = onp && r.headers && r.headers.get ? +r.headers.get('content-length') || 0 : 0;
 if (onp && tot && r.body && r.body.getReader) {
  const rd = r.body.getReader(), parts = []; let got = 0;
  for (;;) { const { done: d, value } = await rd.read(); if (d) break; parts.push(value); got += value.length; onp(Math.min(1, got / tot)); }
  b = new Blob(parts, { type: r.headers.get('content-type') || '' });
 } else b = await r.blob();
 await fput(path, b); DL.add(path); homeSoon();
 try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
}
async function undownload(path) { await fdel(path); DL.delete(path); homeSoon(); const u = urlCache.get(path); if (u) { URL.revokeObjectURL(u); urlCache.delete(path); } }
function hydrate(root = document) {
 if (typeof pdfCovers === 'function') pdfCovers(root);
 root.querySelectorAll('img[data-p]').forEach(async im => { const p = im.dataset.p; im.removeAttribute('data-p'); im.src = await srcOf(p); });
}
const COVH = [8, 28, 350, 165, 215, 285, 40];
/* A Thai file name that was unzipped with the wrong code page shows as symbols like "ÃÈ╩ÏÀ".
   Read the symbols back as bytes and decode them as Thai (Windows-874) or UTF-8. */
const CP1252 = "\u20ac\u0081\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152\u008d\u017d\u008f\u0090\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153\u009d\u017e\u0178\u00a0\u00a1\u00a2\u00a3\u00a4\u00a5\u00a6\u00a7\u00a8\u00a9\u00aa\u00ab\u00ac\u00ad\u00ae\u00af\u00b0\u00b1\u00b2\u00b3\u00b4\u00b5\u00b6\u00b7\u00b8\u00b9\u00ba\u00bb\u00bc\u00bd\u00be\u00bf\u00c0\u00c1\u00c2\u00c3\u00c4\u00c5\u00c6\u00c7\u00c8\u00c9\u00ca\u00cb\u00cc\u00cd\u00ce\u00cf\u00d0\u00d1\u00d2\u00d3\u00d4\u00d5\u00d6\u00d7\u00d8\u00d9\u00da\u00db\u00dc\u00dd\u00de\u00df\u00e0\u00e1\u00e2\u00e3\u00e4\u00e5\u00e6\u00e7\u00e8\u00e9\u00ea\u00eb\u00ec\u00ed\u00ee\u00ef\u00f0\u00f1\u00f2\u00f3\u00f4\u00f5\u00f6\u00f7\u00f8\u00f9\u00fa\u00fb\u00fc\u00fd\u00fe\u00ff", CP850 = "\u00c7\u00fc\u00e9\u00e2\u00e4\u00e0\u00e5\u00e7\u00ea\u00eb\u00e8\u00ef\u00ee\u00ec\u00c4\u00c5\u00c9\u00e6\u00c6\u00f4\u00f6\u00f2\u00fb\u00f9\u00ff\u00d6\u00dc\u00f8\u00a3\u00d8\u00d7\u0192\u00e1\u00ed\u00f3\u00fa\u00f1\u00d1\u00aa\u00ba\u00bf\u00ae\u00ac\u00bd\u00bc\u00a1\u00ab\u00bb\u2591\u2592\u2593\u2502\u2524\u00c1\u00c2\u00c0\u00a9\u2563\u2551\u2557\u255d\u00a2\u00a5\u2510\u2514\u2534\u252c\u251c\u2500\u253c\u00e3\u00c3\u255a\u2554\u2569\u2566\u2560\u2550\u256c\u00a4\u00f0\u00d0\u00ca\u00cb\u00c8\u0131\u00cd\u00ce\u00cf\u2518\u250c\u2588\u2584\u00a6\u00cc\u2580\u00d3\u00df\u00d4\u00d2\u00f5\u00d5\u00b5\u00fe\u00de\u00da\u00db\u00d9\u00fd\u00dd\u00af\u00b4\u00ad\u00b1\u2017\u00be\u00b6\u00a7\u00f7\u00b8\u00b0\u00a8\u00b7\u00b9\u00b3\u00b2\u25a0\u00a0", CP437 = "\u00c7\u00fc\u00e9\u00e2\u00e4\u00e0\u00e5\u00e7\u00ea\u00eb\u00e8\u00ef\u00ee\u00ec\u00c4\u00c5\u00c9\u00e6\u00c6\u00f4\u00f6\u00f2\u00fb\u00f9\u00ff\u00d6\u00dc\u00a2\u00a3\u00a5\u20a7\u0192\u00e1\u00ed\u00f3\u00fa\u00f1\u00d1\u00aa\u00ba\u00bf\u2310\u00ac\u00bd\u00bc\u00a1\u00ab\u00bb\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255d\u255c\u255b\u2510\u2514\u2534\u252c\u251c\u2500\u253c\u255e\u255f\u255a\u2554\u2569\u2566\u2560\u2550\u256c\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256b\u256a\u2518\u250c\u2588\u2584\u258c\u2590\u2580\u03b1\u00df\u0393\u03c0\u03a3\u03c3\u00b5\u03c4\u03a6\u0398\u03a9\u03b4\u221e\u03c6\u03b5\u2229\u2261\u00b1\u2265\u2264\u2320\u2321\u00f7\u2248\u00b0\u2219\u00b7\u221a\u207f\u00b2\u25a0\u00a0", CP874 = "\u20ac\ufffd\ufffd\ufffd\ufffd\u2026\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\u2018\u2019\u201c\u201d\u2022\u2013\u2014\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\ufffd\u00a0\u0e01\u0e02\u0e03\u0e04\u0e05\u0e06\u0e07\u0e08\u0e09\u0e0a\u0e0b\u0e0c\u0e0d\u0e0e\u0e0f\u0e10\u0e11\u0e12\u0e13\u0e14\u0e15\u0e16\u0e17\u0e18\u0e19\u0e1a\u0e1b\u0e1c\u0e1d\u0e1e\u0e1f\u0e20\u0e21\u0e22\u0e23\u0e24\u0e25\u0e26\u0e27\u0e28\u0e29\u0e2a\u0e2b\u0e2c\u0e2d\u0e2e\u0e2f\u0e30\u0e31\u0e32\u0e33\u0e34\u0e35\u0e36\u0e37\u0e38\u0e39\u0e3a\ufffd\ufffd\ufffd\ufffd\u0e3f\u0e40\u0e41\u0e42\u0e43\u0e44\u0e45\u0e46\u0e47\u0e48\u0e49\u0e4a\u0e4b\u0e4c\u0e4d\u0e4e\u0e4f\u0e50\u0e51\u0e52\u0e53\u0e54\u0e55\u0e56\u0e57\u0e58\u0e59\u0e5a\u0e5b\ufffd\ufffd\ufffd\ufffd";
function fixName(n) {
 n = String(n || '');
 if (/[\u0E00-\u0EFF]/.test(n) || !/[\u0080-\u00FF\u2500-\u25A0\u0192\u0131\u2017]/.test(n)) return n;
 const ok = r => { if (!r || r.includes('\uFFFD')) return false; const th = (r.match(/[\u0E00-\u0E7F]/g) || []).length, la = (r.replace(/\.[a-z0-9]{1,5}$/i, '').match(/[A-Za-z]/g) || []).length; return th >= 2 && th > la * 2 && !/[^\u0000-\u007F\u0E00-\u0E7F\u2018-\u201D\u2026\u2013\u2014\u00A0]/.test(r); };
 for (const tab of [CP850, CP437, CP1252]) {
  const by = []; let bad = false;
  for (const ch of n) { const c = ch.codePointAt(0); if (c < 128) { by.push(c); continue; } const k = tab.indexOf(ch); if (k < 0) { bad = true; break; } by.push(128 + k); }
  if (bad) continue;
  let r = null; try { r = new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(by)); } catch (e) { r = null; }
  if (ok(r)) return r;
  r = by.map(b => b < 128 ? String.fromCharCode(b) : CP874[b - 128]).join('');
  if (ok(r)) return r;
 }
 return n;
}
const fileTitle = f => fixName(f.name).replace(/\.[a-z0-9]{1,5}$/i, '').replace(/_/g, ' ');
/* "เล่ม 1 · name" -> the volume label, number and name, so the cover can show a big number */
function volOf(x) { const m = /^\s*(เล่ม|ເຫຼັ້ມ|ເຫລັ້ມ|Vol\.?|Volume)\s*([0-9๐-๙໐-໙]+)\s*[·•:\-–]\s*(.+)$/u.exec(String(x || '')); return m ? { lab: m[1], n: m[2], name: m[3].trim() } : null; }
/* the Thai Royal Edition volumes: a drawn yellow cloth cover (no picture file) with a plain Dhamma wheel */
const TPT_SET = 'พระไตรปิฎก ฉบับหลวง', isRoyal = it => it.shelf === 'tpt' && it.set === TPT_SET;
const TPW = '<svg class="tpw" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="50" cy="50" r="40" stroke-width="7"/><circle cx="50" cy="50" r="31" stroke-width="2"/><path d="M50 19V81M19 50H81M28 28L72 72M72 28L28 72" stroke-width="5"/><circle cx="50" cy="50" r="11" fill="#f7da20" stroke-width="5"/><path d="M50 10V3M50 90V97M10 50H3M90 50H97M21.7 21.7L16.8 16.8M78.3 21.7L83.2 16.8M21.7 78.3L16.8 83.2M78.3 78.3L83.2 83.2" stroke-width="7" stroke-linecap="round"/></svg>';
/* a volume name on the cover may only wrap at a space or after a hyphen, never inside a Pali word */
const tpName = s => esc(s).split(' ').map(w => w.split('-').map(p => `<b>${p}</b>`).join('-<wbr>')).join(' ');
function coverHTML(it, cls = '') {
 if (!it.cover && isRoyal(it)) return `<div class="cv tp ${cls}"><div class="tph"><span class="tp1">พระไตรปิฎกภาษาไทย</span><span class="tp2">ฉบับหลวง</span></div>${TPW}<div class="tpf"><span class="tp3">${esc(it.part || '')}</span><span class="tp4">${tpName(it.t)}</span></div></div>`;
 if (it.cover) return `<div class="cv pic ${cls}"${+it.cr > .2 && +it.cr < 5 ? ` style="aspect-ratio:${+it.cr}"` : ''}><img class="cvi" data-p="${esc(it.cover)}" alt="" loading="lazy"></div>`;
 const hh = it.h != null ? it.h : COVH[hue(it.id) % COVH.length], v = volOf(it.t);
 if (v) return `<div class="cv auto vol ${cls}" style="--h:${hh}"><span class="vl">${esc(v.lab)}</span><b class="vnum${v.n.length > 1 ? ' d2' : ''}">${esc(v.n)}</b><span class="ct">${esc(v.name)}</span><img class="em" src="icons/logo.png" alt=""></div>`;
 return `<div class="cv auto ${cls}" style="--h:${hh}"><span class="ct">${esc(it.t)}</span><img class="em" src="icons/logo.png" alt=""></div>`;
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
/* Send one file to GitHub, reporting how much has gone up (big files take a while on a phone). */
async function ghBlob(blob, onPc) {
 const b64 = await readFileB64(blob);
 if (typeof XMLHttpRequest === 'undefined' || window.__noXhr || blob.size < 1048576) return gh('/git/blobs', { method: 'POST', body: JSON.stringify({ content: b64, encoding: 'base64' }) });
 const body = new Blob(['{"encoding":"base64","content":"', b64, '"}'], { type: 'application/json' });
 return new Promise((res, rej) => {
  const x = new XMLHttpRequest(); x.open('POST', API + '/git/blobs');
  x.setRequestHeader('Accept', 'application/vnd.github+json'); x.setRequestHeader('Authorization', 'Bearer ' + tok); x.setRequestHeader('Content-Type', 'application/json');
  x.upload.onprogress = e => { if (e.lengthComputable && onPc) onPc(Math.min(99, Math.floor(e.loaded * 100 / e.total))); };
  x.onload = () => { let j = null; try { j = JSON.parse(x.responseText); } catch (e) {} if (x.status >= 200 && x.status < 300 && j) res(j); else { const er = new Error('GitHub ' + x.status + (j && j.message ? ': ' + j.message : '')); er.status = x.status; rej(er); } };
  x.onerror = () => rej(new Error('network')); x.send(body);
 });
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
  const bl = await ghBlob(f.blob, pc => prog && prog(i, ups.length, f.name || '', pc));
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
   try { await ghCommit(all, msg || 'update', (i, n, name, pc) => busy(t('uploading') + ' ' + i + '/' + n + (pc != null ? ' · ' + pc + '%' : '') + (name ? '\n' + name : ''))); C = c; LS.set('cat', c); break; }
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
 const an = appNm(); $('#appName').textContent = an; document.title = an;
 qa('#donLbl, #donTopLbl').forEach(dl => { dl.textContent = DANA[lang]; dl.lang = lang; });
}
function render() {
 applyLang();
 $('#ownerBadge').classList.toggle('hide', !owner);
 qa('nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
 ['home', 'audio', 'books', 'yt'].forEach(v => $('#v-' + v).classList.toggle('hide', v !== tab));
 $('#fab').classList.toggle('hide', !owner || tab === 'home');
 if (reo && tab !== 'books') reoEnd(false);
 $('#donBtn').classList.add('hide'); $('#donTop').setAttribute('aria-label', t('mDon')); $('#donTop').title = t('mDon'); $('#donBtn').setAttribute('aria-label', t('mDon')); $('#donBtn').title = t('mDon');
 if (tab === 'home') rHome(); else if (tab === 'books') rBooks(); else if (tab === 'audio') rAudio(); else rYt();
 rTeacher(); rSet();
 const pg = $('#albumPage'); if (pg) rAlbumPage(pg.dataset.id, pg.dataset.kind);
 calCache = {}; rCal();
 $('#offbar').classList.toggle('hide', navigator.onLine);
}
/* ---------- home: big buttons for everyone, radio, continue, one search ---------- */
function nextHoly() {
 const np = nextPhra(), up = calUpcoming(1)[0];
 const ph = np ? { key: 'phra-' + np, type: 'phra', date: np } : null;
 if (up && (!ph || up.date <= ph.date)) return up; return ph;
}
const playable = () => C.tracks.filter(x => (x.file || x.url) && (navigator.onLine || DL.has(tsrc(x))));
/* the radio keeps to the language the listener chose for the app (English, which has no talks yet, uses the Audio tab's language) */
const radioLang = () => C.albums.some(a => albLang(a) === lang) ? lang : auSel;
const radioList = () => { const rl = radioLang(), al = new Map(C.albums.map(a => [a.id, a])); return playable().filter(x => { const a = al.get(x.al); return a && albLang(a) === rl; }); };
function shuffled(l) { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }
async function radioToggle() {
 if (radio && Q[qi]) { au.paused ? au.play() : au.pause(); return; }
 const l = shuffled(radioList());
 if (!l.length) { toast(t(C.tracks.length && !navigator.onLine ? 'noRadioOff' : (playable().length ? 'noLangAu' : 'noRadio')), 3500); return; }
 await playQueue(l, 0, true);
}
function updRadio() {
 const r = $('#hRadio'); if (!r) return;
 const on = radio && Q[qi], playing = on && !au.paused;
 r.classList.toggle('on', !!playing);
 r.querySelector('.rp').innerHTML = playing ? IC.pause : IC.play;
 r.querySelector('small').textContent = on ? t(playing ? 'radioOn' : 'radioPause') + ': ' + Q[qi].t : t('radioSub');
}
/* a book being read: cover, how far, title and the page to go back to; a tap opens it at that page */
const contCard = x => { const pc = progPct(x.id); return `<button class="bk" data-cb="${esc(x.id)}">${coverHTML(x, 'book')}<div class="pb"><i style="width:${pc}%"></i></div><div class="t">${esc(x.t)}</div><small class="pg">${x.type === 'pdf' ? esc(t('page')) + ' ' + prog[x.id].p : pc + '%'}</small></button>`; };
function contAll() {
 const all = contBooks();
 const s = sheet(`<h2>${esc(t('cont'))} · ${all.length}</h2><div class="grid hcont">${all.map(contCard).join('')}</div><button class="btn" id="cx">${esc(t('close'))}</button>`);
 hydrate(s);
 s.addEventListener('click', e => { const x = e.target.closest('[data-cb]'); if (x) { const bk = C.books.find(y => y.id === x.dataset.cb); done(s); if (bk) openBook(bk); } });
 s.q('#cx').onclick = () => done(s);
}
const contBooks = () => C.books.filter(b => prog[b.id] && progPct(b.id) < 100 && prog[b.id].p > 1).sort((x, y) => prog[y.id].ts - prog[x.id].ts);
function lastTrack() { const l = LS.get('lastT', null), tr = l && C.tracks.find(x => x.id === l.id); return tr && pos[tr.id] > 5 ? tr : null; }
/* home calendar box (v96, long and low like the old tile): every day shows weekday, date, month, year and the lunar day; a holy or important day gets the gold look with a turning Dhamma wheel */
let boxDay = '';
function dayBoxHTML() {
 const td = todayISO(), d = dOf(td), y = d.getFullYear(), its = dayItems(td), [a, b] = lunarParts(lunarOf(td));
 const holy = its.length > 0, evs = its.filter(e => e.type !== 'phra'), ph = its.find(e => e.type === 'phra'), wd = WD[lang][d.getDay()];
 const y2 = lang === 'th' ? y + 543 : y, date = `${d.getDate()} ${GM[lang][d.getMonth()]} ${y2}`, moon = a ? `<span class="db-l"><span>${esc(a)}</span> <span>${esc(b)}</span></span>` : '';
 let head = `${wd} ${date}`, lines = moon;
 if (holy) {
  head = evs.length ? evs.map(evName).join(' · ') : t('today') + (lang === 'en' ? ': ' : '') + evName(ph);
  lines = `<span class="db-w">${esc(wd + ' ' + date + (evs.length && ph ? ' · ' + evName(ph) : ''))}</span>${moon}`;
 } else {
  const nh = nextHoly();
  if (nh) lines += `<small>${esc((nh.type === 'phra' ? t('hNext') : evName(nh)) + ' · ' + relTxt(nh.date))}</small>`;
 }
 boxDay = td;
 return `<button class="tile dbox${holy ? ' holy' : ''}" data-h="holy"><span class="ti">${holy ? IC.wheel : IC.buddha}</span><span class="db-t"><b>${esc(head)}</b>${lines}</span></button>`;
}
/* the box follows the date even when the app stays open past midnight */
const dayRoll = () => { if (tab === 'home' && boxDay && boxDay !== todayISO() && !($('#hq').value || '').trim()) rHome(); };
setInterval(dayRoll, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) dayRoll(); });
function rHome() {
 const b = $('#hBody'), q = ($('#hq').value || '').trim().toLowerCase();
 if (q) { b.innerHTML = searchAllHTML(q); hydrate(b); return; }
 const tile = (k, ic, lab, sub, cls = '') => `<button class="tile ${cls}" data-h="${k}"><span class="ti">${ic}</span><b>${esc(t(lab))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
 const allCb = contBooks(), cb = allCb.slice(0, 3);
 const cont = cb.length ? `<div class="secT">${esc(t('contHead'))}</div>` +
  (cb.length ? `<div class="cr-h"><b>${esc(t('cont'))}</b>${allCb.length > 3 ? `<button class="lnk" data-h="contAll">${esc(t('seeAll'))} (${allCb.length}) ${IC.chev}</button>` : ''}</div><div class="grid hcont">${cb.map(contCard).join('')}</div>` : '') : '';
 b.innerHTML = `<button class="radio" id="hRadio" data-h="radio"><span class="ri">${IC.radio}</span><span class="tt"><b>${esc(t('radio'))}</b><small></small></span><span class="rp"></span></button>
  <div class="tiles">${tile('favs', IC.heart, 'favs', pl(favCount(), 'items'))}${tile('dls', IC.dl, 'downloads', pl(dlCount(), 'items'))}
  ${dayBoxHTML()}</div>${cont}${owner ? `<button class="btn" data-h="lbl" id="hLbl">${IC.edit} ${esc(t('lblEdit'))}</button>` : ''}`;
 hydrate(b); updRadio();
}
function searchAllHTML(q) {
 const m = s => fHas(s, q), sec = (k, h) => h ? `<div class="secT">${esc(t(k))}</div>${h}` : '';
 const bs = C.books.filter(b => m(b.t + ' ' + (b.a || ''))).slice(0, 30);
 const ts = teacherList().filter(([n]) => m(n));
 const as = C.albums.filter(a => m(a.t)).slice(0, 30);
 const tr = C.tracks.filter(x => m(x.t)).slice(0, 40);
 const ys = C.yt.filter(y => m(y.t || y.url)).slice(0, 20);
 const card = b => `<button class="bk" data-b="${esc(b.id)}">${coverHTML(b, 'book')}<div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`;
 const h = sec('books', bs.length ? `<div class="grid">${bs.map(card).join('')}</div>` : '') +
  sec('sTeachers', ts.map(([n, als]) => `<button class="alb tch" data-tc="${esc(n)}">${coverHTML(tchIt(n), 'sm')}<span class="tt"><b>${esc(n)}</b><small>${esc(pl(als.length, 'folders'))}</small></span><span class="chev">${IC.chev}</span></button>`).join('')) +
  sec('sFolders', as.map(albRow).join('')) +
  sec('sClips', tr.map(x => `<button class="row" data-st="${esc(x.id)}"><span class="ic">${IC.play}</span><span class="tt"><b>${esc(x.t)}</b><small>${esc((albumOf(x.al) || {}).t || '')}</small></span></button>`).join('')) +
  sec('yt', ys.map(y => `<button class="row" data-y="${esc(y.id)}"><span class="ic">${IC.yt}</span><span class="tt"><b>${esc(y.t || y.url)}</b></span></button>`).join(''));
 return h || `<div class="empty">${esc(t('noFound'))}</div>`;
}
function playTrackIn(id) { const tr = C.tracks.find(x => x.id === id); if (!tr) return; const l = tracksOf(tr.al); playQueue(l.length ? l : [tr], Math.max(0, l.findIndex(x => x.id === id))); }
function goTab(k) { if (k === 'home') { const q = $('#hq'); if (q) q.value = ''; } /* v83: Home starts clean, without the last search */ tab = k; LS.set('tab', tab); render(); window.scrollTo(0, 0); }
function homeClick(e) {
 const g = s => e.target.closest(s);
 let x;
 if ((x = g('[data-h]'))) {
  const k = x.dataset.h;
  if (k === 'radio') return radioToggle();
  if (k === 'audio' || k === 'books') return goTab(k);
  if (k === 'favs' || k === 'dls') return openAlbum('', k);
  if (k === 'holy') { const nh = nextHoly(); return nh ? daySheet(nh.date) : openCal('month'); }
  if (k === 'msg') return linksSheet(C.menu.contact.trim() || !C.menu.groups.length ? 'contact' : 'groups');
  if (k === 'donate') return donIntent();
  if (k === 'lbl') return labelsForm();
  if (k === 'contAll') return contAll();
 }
 if ((x = g('[data-ct]'))) return playTrackIn(x.dataset.ct);
 if ((x = g('[data-cb]'))) { const bk = C.books.find(y => y.id === x.dataset.cb); if (bk) openBook(bk); return; }
 if ((x = g('[data-st]'))) return playTrackIn(x.dataset.st);
 if ((x = g('[data-b]'))) return openBookId(x.dataset.b);
 if ((x = g('[data-tc]'))) return openTeacher(x.dataset.tc);
 if ((x = g('[data-al]'))) return openAlbum(x.dataset.al, 'album');
 if ((x = g('[data-y]'))) return ytOpen(x.dataset.y);
}
/* text size for the whole app (the book reader keeps its own zoom) */
function applyTsz() { const z = LS.get('tsz', 0); document.body.classList.toggle('tz1', z === 1); document.body.classList.toggle('tz2', z === 2); }
function setTsz(z) { LS.set('tsz', z); applyTsz(); }
/* share one book, folder or talk: the link opens that item */
const baseUrl = () => location.href.split('#')[0].split('?')[0];
async function shareItem(kind, id, title) {
 const url = baseUrl() + '#' + kind + '=' + encodeURIComponent(id), an = appNm(), text = title + ' · ' + an;
 if (navigator.share) { try { await navigator.share({ title: text, text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
 const u = encodeURIComponent(url), tx = encodeURIComponent(text);
 const s = sheet(`<h2>${esc(t('shareVia'))}</h2><p class="note" style="margin-bottom:6px">${esc(title)}</p>
  <a class="btn" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${u}">LINE</a>
  <a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a>
  <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${tx}%20${u}">WhatsApp</a>
  <button class="btn pri" id="sCp">${esc(t('copyLink'))}</button><button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.q('#cC').onclick = () => done(s);
 s.q('#sCp').onclick = async () => { try { await navigator.clipboard.writeText(url); } catch (e) { prompt('', url); } toast(t('linkCopied')); done(s); };
}
function openHash() {
 if (location.hash === '#news') { try { history.replaceState(history.state, '', baseUrl()); } catch (e) {} newsSheet(); return; }
 const m = /^#(b|al|tr)=(.+)$/.exec(location.hash || ''); if (!m) return;
 const id = decodeURIComponent(m[2]);
 try { history.replaceState(history.state, '', baseUrl()); } catch (e) {}
 if (m[1] === 'b') { if (C.books.find(x => x.id === id)) bookSheet(id); return; }
 if (m[1] === 'al') { if (albumOf(id)) openAlbum(id, 'album'); return; }
 const tr = C.tracks.find(x => x.id === id); if (!tr || !albumOf(tr.al)) return;
 openAlbum(tr.al, 'album');
 const i = tracksOf(tr.al).findIndex(x => x.id === id), el = $('#albumPage') && $('#albumPage').querySelectorAll('.trk')[i];
 if (el) { el.classList.add('hl'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 50); }
}
/* donation: the owner's own QR picture and text; the app itself takes no payments */
const DON_T = 'ร่วมบุญเผยแพร่ธรรมะ';
const DON_B = 'แอปธรรมะวงศ์เปิดให้ฟังและอ่านธรรมะฟรีสำหรับทุกคน เงินบริจาคจะนำไปใช้เผยแพร่ธรรมะ เช่น ค่าดูแลแอป ค่าบันทึกเสียงและจัดทำหนังสือ และช่วยให้ผู้จัดทำทำงานนี้ต่อไปได้ ร่วมบุญได้ตามกำลังศรัทธา อนุโมทนาบุญ';
// default donation text for each language; Thai is the approved text, Lao and English say the same
const DON = {
 th: { t: DON_T, b: DON_B, n: 'ผู้จัดทำแอปธรรมะวงศ์เป็นฆราวาสธรรมดา ไม่ใช่พระภิกษุ และไม่ใช่วัด ปัจจัยที่ท่านร่วมบุญจะนำไปใช้เผยแผ่ธรรมะผ่านแอปนี้\nขอให้ท่านตั้งเจตนาของท่านเองก่อนให้ ให้ด้วยความเต็มใจ ไม่เดือดร้อน ตามกำลังศรัทธา', i: 'ข้าพเจ้าขอสละทรัพย์นี้เป็นจาคะ ด้วยศรัทธาและใจที่บริสุทธิ์ เพื่อการเผยแผ่พระธรรม ขอบุญกุศลนี้จงเป็นปัจจัยให้ข้าพเจ้าและสรรพสัตว์ทั้งหลาย พ้นจากทุกข์ ถึงซึ่งพระนิพพานในอนาคตกาลเทอญ' },
 lo: { t: 'ຮ່ວມບຸນເຜີຍແຜ່ທັມມະ', n: 'ຜູ້ຈັດທຳແອັບທັມມະວົງສ໌ ເປັນຄາລະວາດທຳມະດາ ບໍ່ແມ່ນພຣະສົງ ແລະ ບໍ່ແມ່ນວັດ. ປັດໄຈທີ່ທ່ານຮ່ວມບຸນ ຈະນຳໄປໃຊ້ເຜີຍແຜ່ທັມມະຜ່ານແອັບນີ້.\nຂໍໃຫ້ທ່ານຕັ້ງເຈດຕະນາຂອງທ່ານເອງກ່ອນໃຫ້ ໃຫ້ດ້ວຍຄວາມເຕັມໃຈ ບໍ່ເດືອດຮ້ອນ ຕາມກຳລັງສັດທາ.', b: 'ແອັບທັມມະວົງສ໌ ເປີດໃຫ້ຟັງ ແລະ ອ່ານທັມມະຟຣີ ສຳລັບທຸກຄົນ. ເງິນບໍລິຈາກຈະນຳໄປໃຊ້ເຜີຍແຜ່ທັມມະ ເຊັ່ນ ຄ່າດູແລແອັບ, ຄ່າບັນທຶກສຽງ ແລະ ຈັດທຳປຶ້ມ, ແລະ ຊ່ວຍໃຫ້ຜູ້ຈັດທຳເຮັດວຽກນີ້ຕໍ່ໄປໄດ້. ຮ່ວມບຸນໄດ້ຕາມກຳລັງສັດທາ. ອະນຸໂມທະນາບຸນ.', i: 'ຂ້າພະເຈົ້າ ຂໍສະລະຊັບນີ້ເປັນຈາຄະ ດ້ວຍສັດທາ ແລະ ໃຈທີ່ບໍລິສຸດ ເພື່ອການເຜີຍແຜ່ພຣະທັມ. ຂໍໃຫ້ບຸນກຸສົນນີ້ ເປັນປັດໄຈໃຫ້ຂ້າພະເຈົ້າ ແລະ ສັບພະສັດທັງຫຼາຍ ພົ້ນຈາກທຸກຂ໌ ເຖິງພຣະນິບພານ ໃນອະນາຄົດກາລ ເທີ້ນ.' },
 en: { t: 'Support the spreading of the Dhamma', n: 'The maker of the Dhammawong app is an ordinary lay person, not a monk and not a temple. What you give is used to spread the Dhamma through this app.\nPlease set your own intention before you give, and give willingly, without hardship, as your faith allows.', b: 'The Dhammawong app lets everyone listen to and read the Dhamma for free. Donations are used to spread the Dhamma, such as looking after the app, recording talks and making books, and they help the makers keep doing this work. Give as your faith allows. Anumodana.', i: 'With faith and a pure heart, I give this as Dana for the spreading of the Dhamma. May this merit be a condition for me and all beings to be free from suffering and to reach Nibbana in the future.' }
};
const DON_L = ['lo', 'th', 'en'];
const donTx = (k, lg) => { lg = DON[lg] ? lg : 'lo'; const v = C.donate[k]; if (typeof v === 'string') return lg === 'th' ? v : DON[lg][k]; if (v && typeof v === 'object' && typeof v[lg] === 'string') return v[lg]; return DON[lg][k]; };
const donT = lg => donTx('t', lg || lang), donB = lg => donTx('b', lg || lang), donI = lg => donTx('i', lg || lang), donN = lg => donTx('n', lg || lang);
// donation accounts: the owner types each one in the app (currency, bank, account name, number, QR); nothing is filled in for them
const donAccs = () => { const d = C.donate || {}; if (Array.isArray(d.acc)) return d.acc; return d.qr ? [{ id: 'q0', cur: '', qr: d.qr }] : []; };
const DON_CUR = ['ກີບ (LAK)', 'ບາດ (THB)', 'ໂດລາ (USD)', 'ຢວນ (CNY)', 'ດົ່ງ (VND)', 'ຢູໂຣ (EUR)'];
async function copyTxt(v) { try { await navigator.clipboard.writeText(v); } catch (e) { const ta = document.createElement('textarea'); ta.value = v; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) {} ta.remove(); } toast(t('copied')); }
async function saveQr(p) {
 try { const bl = await blobOf(p); const u = URL.createObjectURL(bl), x = document.createElement('a'); x.href = u; x.download = 'dhammawong-qr.' + (extOf(p) || 'jpg'); document.body.appendChild(x); x.click(); x.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
 catch (e) { alert(t('dlFail') + ' ' + e.message); }
}
// the giver states their intention first, then sees the donation details
function donIntent() {
 if (PLAY) return; // Google Play rules: no donation in the Play app; the web keeps it
 const ii = donI(), nn = donN();
 if (!ii && !nn) return donateSheet();
 const s = sheet(`<div class="don don-int"><div class="don-ic">${IC.lotus}</div><h2>${esc(t('donInt'))}</h2><div class="orn"><i></i>${IC.lotus}<i></i></div>
  ${nn ? `<p class="don-b don-nt">${esc(nn)}</p>` : ''}
  ${ii ? `<div class="don-ih">${esc(t('donIntH'))}</div><p class="don-b don-iv">${esc(ii)}</p>` : ''}</div>
  <button class="btn pri" id="iGo">${esc(t('donGo'))}</button><button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.q('#cC').onclick = () => done(s);
 s.q('#iGo').onclick = () => { done(s); donateSheet(); };
}
function donateSheet() {
 const tt = donT(), bb = donB(), ac = donAccs();
 const card = (e, i) => `<div class="dacc">
  ${(e.cur || e.bank) ? `<div class="dah">${e.cur ? `<span class="dcur">${esc(e.cur)}</span>` : ''}${e.bank ? `<b>${esc(e.bank)}</b>` : ''}</div>` : ''}
  ${e.name ? `<div class="dan">${esc(t('donName'))}: <b>${esc(e.name)}</b></div>` : ''}
  ${e.no ? `<div class="dno"><span>${esc(e.no)}</span><button class="btn" data-cp="${i}">${IC.copy || ''} ${esc(t('copyNo'))}</button></div>` : ''}
  ${e.qr ? `<div class="don-qr"><img data-p="${esc(e.qr)}" alt="QR"></div><button class="btn pri" data-sq="${i}">${IC.dl} ${esc(t('donSaveQr'))}</button>` : ''}
 </div>`;
 const s = sheet(`<div class="don"><div class="don-ic">${IC.donbox}</div>${tt ? `<h2>${esc(tt)}</h2>` : `<h2>${esc(t('mDon'))}</h2>`}<div class="orn"><i></i>${IC.lotus}<i></i></div>
  ${bb ? `<p class="don-b">${linkify(bb)}</p>` : ''}
  ${ac.map(card).join('')}
  ${ac.some(e => e.qr) ? `<div class="note">${esc(t('donHint'))}</div>` : ''}
  ${!ac.length && owner ? `<div class="note">${esc(t('donNoAcc'))}</div>` : ''}</div>
  ${owner ? `<button class="btn" id="dE">${IC.edit} ${esc(t('donEdit'))}</button>` : ''}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 hydrate(s);
 s.q('#cC').onclick = () => done(s);
 s.addEventListener('click', e => {
  const c = e.target.closest('[data-cp]'), q = e.target.closest('[data-sq]');
  if (c) { const x = ac[+c.dataset.cp]; if (x && x.no) copyTxt(x.no); }
  if (q) { const x = ac[+q.dataset.sq]; if (x && x.qr) saveQr(x.qr); }
 });
 const ed = s.q('#dE'); if (ed) ed.onclick = () => { done(s); donateForm(); };
}
function donateForm() {
 if (!owner) return;
 const old = donAccs().map(e => Object.assign({}, e));
 let n = 0;
 const ent = e => { const k = 'a' + (n++); return `<div class="dacc ed" data-k="${k}" data-id="${esc(e.id || '')}" data-qr="${esc(e.qr || '')}">
  <button class="ib dx" data-rm="${k}" aria-label="${esc(t('donRm'))}" title="${esc(t('donRm'))}">${IC.close || '✕'}</button>
  <div class="fld"><label>${esc(t('donCur'))}</label><input class="eCur" list="curL" value="${esc(e.cur || '')}"></div>
  <div class="fld"><label>${esc(t('donBank'))} · ${esc(t('optional'))}</label><input class="eBank" value="${esc(e.bank || '')}"></div>
  <div class="fld"><label>${esc(t('donName'))} · ${esc(t('optional'))}</label><input class="eName" value="${esc(e.name || '')}"></div>
  <div class="fld"><label>${esc(t('donNo'))}</label><input class="eNo" inputmode="text" autocomplete="off" value="${esc(e.no || '')}"></div>
  <div class="fld"><label>${esc(t('donQr'))} · ${esc(t('optional'))}</label>${fileBox('q' + k, t('pickImg'), 'image/*')}<div class="eQp" style="margin-top:8px">${e.qr ? `<img data-p="${esc(e.qr)}" style="width:110px;border-radius:8px;background:#fff">` : ''}</div>${e.qr ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" class="eQx" style="width:auto"> ${esc(t('donQrRm'))}</label>` : ''}</div>
 </div>`; };
 const s = sheet(`<h2>${esc(t('donEdit'))}</h2>
  ${DON_L.map(lg => `<div class="secT">${esc((LANGS.find(x => x[0] === lg) || [lg, lg])[1])}</div>
  <div class="fld"><label>${esc(t('donTitle'))}</label><input id="fT_${lg}" value="${esc(donT(lg))}"></div>
  <div class="fld"><label>${esc(t('donBody'))}</label><textarea id="fB_${lg}" rows="5">${esc(donB(lg))}</textarea></div>
  <div class="fld"><label>${esc(t('donNoteL'))}</label><textarea id="fN_${lg}" rows="5">${esc(donN(lg))}</textarea></div>
  <div class="fld"><label>${esc(t('donIntL'))}</label><textarea id="fI_${lg}" rows="4">${esc(donI(lg))}</textarea></div>`).join('')}
  <button class="btn" id="fR">${esc(t('donReset'))}</button>
  <div class="secT">${esc(t('donAccs'))}</div><datalist id="curL">${DON_CUR.map(c => `<option value="${esc(c)}">`).join('')}</datalist>
  <div id="fA">${old.map(ent).join('')}</div>
  <button class="btn" id="fAdd">＋ ${esc(t('donAdd'))}</button>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 hydrate(s);
 const box = s.q('#fA');
 s.q('#fR').onclick = () => DON_L.forEach(lg => { s.q('#fT_' + lg).value = DON[lg].t; s.q('#fB_' + lg).value = DON[lg].b; s.q('#fI_' + lg).value = DON[lg].i; s.q('#fN_' + lg).value = DON[lg].n; });
 s.q('#fAdd').onclick = () => { box.insertAdjacentHTML('beforeend', ent({})); const l = box.lastElementChild; const i = l && l.querySelector('.eCur'); if (i) i.focus(); };
 box.addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) { const el = box.querySelector(`[data-k="${r.dataset.rm}"]`); if (el) el.remove(); } });
 box.addEventListener('change', e => {
  const f = e.target.type === 'file' && e.target.files[0]; if (!e.target.closest('.filebox')) return;
  const el = e.target.closest('.dacc'); el.querySelector('.eQp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:110px;border-radius:8px;background:#fff">` : '';
  el.querySelector('.filebox span').textContent = f ? f.name : t('pickImg');
 });
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const nt = {}, nb = {}, ni = {}, nn = {}, rows = []; DON_L.forEach(lg => { const a = s.q('#fT_' + lg).value.trim(), b = s.q('#fB_' + lg).value.trim(), i = s.q('#fI_' + lg).value.trim(); if (a !== DON[lg].t) nt[lg] = a; if (b !== DON[lg].b) nb[lg] = b; if (i !== DON[lg].i) ni[lg] = i; const m = s.q('#fN_' + lg).value.trim(); if (m !== DON[lg].n) nn[lg] = m; });
  for (const el of box.querySelectorAll('.dacc')) {
   const v = c => (el.querySelector(c).value || '').trim();
   const f = el.querySelector('input[type=file]').files[0], rm = el.querySelector('.eQx') && el.querySelector('.eQx').checked;
   const r = { id: el.dataset.id || uid(), cur: v('.eCur'), bank: v('.eBank'), name: v('.eName'), no: v('.eNo'), oldQr: el.dataset.qr || '', rm, blob: null, ext: 'jpg' };
   if (f) { if (f.size <= 2.5 * 1048576 && /^image\/(png|jpeg|webp)$/.test(f.type)) { r.blob = f; r.ext = f.type === 'image/png' ? 'png' : f.type === 'image/webp' ? 'webp' : 'jpg'; } else { try { r.blob = await resizeImg(f, 1400); } catch (e) { alert(t('dlFail')); return; } } }
   if (!r.no && !r.blob && (!r.oldQr || r.rm)) continue; // a card with no number and no QR is dropped
   rows.push(r);
  }
  done(s);
  const ok = await save(c => {
   const files = [], dn = c.donate || (c.donate = {});
   if (Object.keys(nt).length) dn.t = nt; else delete dn.t;
   if (Object.keys(nb).length) dn.b = nb; else delete dn.b;
   if (Object.keys(ni).length) dn.i = ni; else delete dn.i;
   if (Object.keys(nn).length) dn.n = nn; else delete dn.n;
   const before = new Set((Array.isArray(dn.acc) ? dn.acc : []).map(e => e.qr).concat(dn.qr ? [dn.qr] : []).filter(Boolean)), keep = new Set();
   dn.acc = rows.map(r => {
    const e = { id: r.id }; ['cur', 'bank', 'name', 'no'].forEach(k => { if (r[k]) e[k] = r[k]; });
    if (r.blob) { e.qr = 'files/donate/qr-' + uid() + '.' + r.ext; files.push({ path: e.qr, blob: r.blob, name: 'QR' }); }
    else if (r.oldQr && !r.rm) { e.qr = r.oldQr; keep.add(r.oldQr); }
    return e;
   });
   delete dn.qr;
   before.forEach(p => { if (!keep.has(p)) files.push({ path: p, del: true }); });
   if (!dn.acc.length) delete dn.acc;
   return files;
  }, 'donation section');
  if (ok) donateSheet();
 };
}
// owner renames the home buttons, the donation icon and the side-menu items; saved in the catalog so every viewer sees them (per language)
const LBL_KEYS = [['home', ['radio', 'hListen', 'hRead', 'hNext', 'mDon']], ['books', ['bkTpl', 'bkTpt', 'bkTpe']], ['menu', ['mNews', 'mContactOnly', 'mGroupOnly', 'settings']]];
const defLbl = k => (L[lang] && L[lang][k]) || L.lo[k] || k;
function labelsForm() {
 if (!owner) return;
 const cur = (C.labels && C.labels[lang]) || {}, ln = (LANGS.find(x => x[0] === lang) || LANGS[0])[1];
 const s = sheet(`<h2>${esc(t('lblEdit'))}</h2><div class="note">${esc(t('lblNote'))} ${esc(ln)}</div>
  ${LBL_KEYS.map(([g, ks]) => `<div class="secT">${esc(defLbl(g))}</div>` + ks.map(k => `<div class="fld"><label>${esc(t('lblDef'))}: ${esc(defLbl(k))}</label><input data-lk="${k}" placeholder="${esc(defLbl(k))}" value="${esc(cur[k] || '')}"></div>`).join('')).join('')}
  <button class="btn" id="lR">${esc(t('lblReset'))}</button>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#lR').onclick = () => s.querySelectorAll('[data-lk]').forEach(i => { i.value = ''; });
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const nv = {}; s.querySelectorAll('[data-lk]').forEach(i => { const v = i.value.trim(); if (v && v !== defLbl(i.dataset.lk)) nv[i.dataset.lk] = v; });
  done(s);
  const ok = await save(c => { if (!c.labels || typeof c.labels !== 'object') c.labels = {}; if (Object.keys(nv).length) c.labels[lang] = nv; else delete c.labels[lang]; if (!Object.keys(c.labels).length) delete c.labels; return []; }, 'button names');
  if (ok) render();
 };
}
function emptyHTML(k) { return `<div class="empty"><div class="eart"><img src="icons/logo.png" alt=""></div><div>${esc(t(k))}</div>${owner ? `<div class="note">${esc(t('ownerAdd'))}</div>` : ''}</div>`; }
let reo = false; // owner is rearranging books
function rBooks() {
 if (reo) return; // keep the order the owner is dragging until they tap Done
 const cats = $('#cats');
 if (!isChip(catSel)) catSel = 'lo';
 if (catSel === 'en' && !owner && !C.books.some(b => !b.shelf && bookLang(b) === 'en')) catSel = 'lo';
 const enOn = owner || C.books.some(b => !b.shelf && bookLang(b) === 'en');
 cats.innerHTML = ['lo', 'tpl', 'th', 'tpt', 'en', 'tpe'].filter(k => k !== 'en' || enOn).map(k => `<button class="chip ${catSel === k ? 'on' : ''}" data-c="${k}">${esc(t(SHELF[k] || LANGK[k]))} <span class="cn">${C.books.filter(b => SHELF[k] ? b.shelf === k : !b.shelf && bookLang(b) === k).length}</span></button>`).join('');
 const q = ($('#bq').value || '').trim().toLowerCase();
 const list = C.books.filter(b => q ? fHas(b.t + ' ' + (b.a || ''), q) : SHELF[catSel] ? b.shelf === catSel : !b.shelf && bookLang(b) === catSel);
 const body = $('#bBody');
 const own = owner ? `<button class="row" data-impb="1"><span class="ic">${IC.globe}</span><span class="tt"><b>${esc(t('impBk'))}</b><small>${esc(t('impBkS'))}</small></span><span class="chev">${IC.chev}</span></button>` : '';
 if (!C.books.length) { body.innerHTML = own + emptyHTML('noBooks'); return; }
 if (!list.length) { body.innerHTML = own + `<div class="empty">${esc(t(q ? 'noFound' : 'noLangBk'))}</div>`; return; }
 const card = b => { const pc = progPct(b.id); return `<button class="bk" data-b="${esc(b.id)}">${coverHTML(b, 'book')}${pc ? `<div class="pb"><i style="width:${pc}%"></i></div>` : '<div class="pb e"></div>'}<div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`; };
 if (!q && SHELF[catSel]) { body.innerHTML = own + shelfHTML(list, catSel); hydrate(body); return; }
 const items = [], seenSet = new Set();
 for (const b of list) { if (!q && b.set) { if (!seenSet.has(b.set)) { seenSet.add(b.set); items.push(setCard(b.set)); } } else items.push(card(b)); }
 body.innerHTML = own + `<div class="grid">${items.join('')}</div>`;
 if (owner && list.length > 1) body.insertAdjacentHTML('beforeend', `<div class="note reo-tip">${esc(t('reoHint'))}</div>`);
 hydrate(body);
}
/* A PDF book with no cover picture shows the first page of its own file as its cover.
   Only the first page is read (range requests), drawn small, and kept on the phone so it is read once. */
const pdfCov = b => !b ? coverHTML(setIt(''), 'book') : !b.cover && !isRoyal(b) && b.type === 'pdf' && b.file ? coverHTML(b, 'book').replace('<div class="cv ', `<div data-pc="${esc(b.id)}" class="cv `) : coverHTML(b, 'book');
let pcQ = [], pcN = 0, pcIO = null;
const PCC = 'dw-pdfcov-1';
async function pcShow(el, blob) { const u = URL.createObjectURL(blob); el.classList.remove('auto'); el.classList.add('pic'); el.innerHTML = `<img class="cvi" src="${u}" alt="">`; }
async function pcLoad(el) {
 const b = C.books.find(x => x.id === el.dataset.pc); if (!b) return;
 const key = new URL('pdfcov/' + encodeURIComponent(b.file), location.href).href;
 try { const ca = await caches.open(PCC), hit = await ca.match(key); if (hit) return pcShow(el, await hit.blob()); } catch (e) {}
 if (pcN >= 2) { pcQ.push(el); return; }
 pcN++;
 try {
  const lib = await getPdfjs();
  const doc = await lib.getDocument({ url: b.file, disableAutoFetch: true, disableStream: true, rangeChunkSize: 65536, standardFontDataUrl: new URL('vendor/standard_fonts/', location.href).href }).promise;
  const pg = await doc.getPage(1), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 300 / v0.width });
  const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
  const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height);
  await pg.render({ canvasContext: x, viewport: vp }).promise; doc.destroy();
  const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', .8));
  if (blob) { try { (await caches.open(PCC)).put(key, new Response(blob, { headers: { 'Content-Type': 'image/jpeg' } })); } catch (e) {} pcShow(el, blob); }
 } catch (e) { /* keep the drawn cover */ }
 pcN--; const nx = pcQ.shift(); if (nx && nx.isConnected) pcLoad(nx);
}
function pdfCovers(root) {
 const els = root.querySelectorAll('[data-pc]'); if (!els.length) return;
 if (!pcIO) pcIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pcIO.unobserve(e.target); pcLoad(e.target); } }), { rootMargin: '300px' }) : null;
 els.forEach(el => pcIO ? pcIO.observe(el) : pcLoad(el));
}
/* a shelf of numbered volumes (Tipitaka): grouped by part, in volume order, each with its own cover */
const ALBUM_SHELF = { tpt: 1, tpl: 1, tpe: 1 }; // shelves with an album cover on top that the owner can change
function shelfHTML(bs, k) {
 bs = bs.slice().sort((a, b) => (a.vol || 0) - (b.vol || 0));
 const parts = []; for (const b of bs) { const k = b.part || ''; let g = parts.find(x => x[0] === k); if (!g) parts.push(g = [k, []]); g[1].push(b); }
 const card = b => { const pc = progPct(b.id); return `<button class="bk vb" data-b="${esc(b.id)}">${ALBUM_SHELF[k] ? pdfCov(b) + (b.vol && k !== 'tpl' ? `<span class="vn">${esc(String(b.vol))}</span>` : '') : coverHTML(b, 'book')}${pc ? `<div class="pb"><i style="width:${pc}%"></i></div>` : '<div class="pb e"></div>'}<div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`; };
 const sk = k; /* v88: on a Tipitaka shelf each part (Vinaya, Sutta, Abhidhamma) sits in its own framed area with a clear header band */
 return (ALBUM_SHELF[k] ? albumHead(k, bs) : '') + parts.map(([k, xs]) => ALBUM_SHELF[sk] && k ? `<section class="psec"><div class="psh"><b>${esc(k)}</b><span class="psn">${esc(pl(xs.length, 'vols'))}</span></div><div class="grid vbg shf">${xs.map(card).join('')}</div></section>` : (k ? `<div class="secT">${esc(k)} <small>${esc(pl(xs.length, 'vols'))}</small></div>` : '') + `<div class="grid vbg shf">${xs.map(card).join('')}</div>`).join('');
}
/* the album cover of a shelf: saved in the catalog (shelves.<key>.cover); a gold cover with the set name until the owner picks a picture */
const albumName = (k, bs) => (bs[0] && bs[0].set) || t(SHELF[k]);
const albumIt = (k, bs) => Object.assign(setIt(albumName(k, bs)), { cover: ((C.shelves || {})[k] || {}).cover });
function albumHead(k, bs) {
 const cv = coverHTML(albumIt(k, bs), 'book');
 return `<div class="shead alhead">${owner ? `<button class="alcv" data-alcv="${k}" aria-label="${esc(t('alCover'))}">${cv}</button>` : `<div class="alcv">${cv}</div>`}<div class="sh-t"><h2>${esc(albumName(k, bs))}</h2><p class="note">${esc(pl(bs.length, 'vols'))}</p>${k === 'tpe' ? `<p class="note">${esc(t('tpeNote'))}</p>` : ''}${owner ? `<button class="btn" data-alcv="${k}">${IC.edit} ${esc(t('alCover'))}</button>` : ''}</div></div>`;
}
function albumCoverForm(k) {
 if (!owner) return;
 const cur = (C.shelves || {})[k] || {};
 const s = sheet(`<h2>${esc(t('alCover'))}</h2>
  <div class="fld"><label>${esc(t('cover'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${cur.cover ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fVx" style="width:auto"> ${esc(t('noCover'))}</label>` : ''}</div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const noCv = s.q('#fVx') && s.q('#fVx').checked;
  done(s);
  if (!cv && !noCv) return;
  await save(c => {
   const files = [], all = c.shelves || (c.shelves = {}), m = Object.assign({}, all[k]);
   if (cv) { if (m.cover) files.push({ path: m.cover, del: true }); m.cover = 'files/covers/shelf-' + k + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: m.cover, blob: cv, name: 'cover' }); }
   else if (m.cover) { files.push({ path: m.cover, del: true }); delete m.cover; }
   all[k] = m;
   return files;
  }, 'album cover: ' + k);
 };
}
/* book sets (such as the 45 volumes of the Tipitaka): one card on the shelf, a page with its sections and volumes */
const setBooks = n => C.books.filter(b => b.set === n).sort((a, b) => (a.vol || 0) - (b.vol || 0));
const setIt = n => ({ id: 'set:' + n, t: n, h: 350 });
function setCard(n) {
 const bs = setBooks(n), all = bs.length && bs.every(b => b.file && DL.has(b.file));
 return `<button class="bk set" data-set="${esc(n)}">${pdfCov(bs[0] || setIt(n))}<div class="pb e"></div><div class="t">${esc(n)}</div><span class="pg">${esc(pl(bs.length, 'vols'))}</span>${all ? `<div class="dl" role="img" aria-label="${esc(t('downloaded'))}">${IC.done}</div>` : ''}</button>`;
}
function openSet(n) {
 let pg = $('#setPage');
 if (!pg) { pg = document.createElement('div'); pg.className = 'page'; pg.id = 'setPage'; document.body.appendChild(pg); pushH({ pg: 1 }); stack.push({ close: () => pg.remove() }); }
 pg.dataset.n = n; rSet(); pg.scrollTop = 0;
}
function rSet() {
 const pg = $('#setPage'); if (!pg) return;
 const n = pg.dataset.n, bs = setBooks(n);
 if (!bs.length) { closeTop(); dropEntry(); return; }
 const parts = []; for (const b of bs) { const k = b.part || ''; let g = parts.find(x => x[0] === k); if (!g) parts.push(g = [k, []]); g[1].push(b); }
 const dn = bs.filter(b => b.file && DL.has(b.file)).length;
 const card = b => { const pc = progPct(b.id); return `<button class="bk vb" data-b="${esc(b.id)}">${pdfCov(b)}${b.vol ? `<span class="vn">${esc(String(b.vol))}</span>` : ''}${pc ? `<div class="pb"><i style="width:${pc}%"></i></div>` : '<div class="pb e"></div>'}<div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`; };
 const sc = pg.scrollTop;
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(n)}</h1></header>
  <div class="shead"><div class="sh-t"><h2>${esc(n)}</h2><p class="note">${esc(pl(bs.length, 'vols'))}${parts.length > 1 ? ' · ' + parts.length + ' ' + esc(t('parts')) : ''}${dn ? ' · ' + dn + ' ' + esc(t('downloaded')) : ''}</p></div></div>
  <div style="padding:0 16px">${parts.map(([k, xs]) => (k ? `<div class="secT">${esc(k)} <small>${esc(pl(xs.length, 'vols'))}</small></div>` : '') + `<div class="grid vbg">${xs.map(card).join('')}</div>`).join('')}</div>`;
 pg.scrollTop = sc;
 hydrate(pg);
 pg.querySelector('#pgX').onclick = () => history.back();
 pg.querySelectorAll('.vb[data-b]').forEach(x => x.onclick = () => openBookId(x.dataset.b));
}
function rAudio() {
 const q = ($('#aq').value || '').trim().toLowerCase();
 let h = `${owner ? `<button class="row upa" data-up="1"><span class="ic">${IC.upl}</span><span class="tt"><b>${esc(t('upAudio'))}</b><small>${esc(t('upAudioS'))}</small></span><span class="chev">${IC.chev}</span></button>` : ''}
  ${owner ? `<button class="row" data-imp="1"><span class="ic">${IC.globe}</span><span class="tt"><b>${esc(t('impIA'))}</b><small>${esc(t('impIAs'))}</small></span><span class="chev">${IC.chev}</span></button>` : ''}`;
 if (C.albums.length && !q) h += auChips();
 const list = C.albums.filter(a => !q || fHas(a.t + ' ' + (a.a || '') + ' ' + tracksOf(a.id).map(x => x.t).join(' '), q));
 if (!C.albums.length) h += emptyHTML('noAlbums');
 else if (!list.length) h += `<div class="empty">${esc(t('noFound'))}</div>`;
 else if (!q) h += audioGroups();
 else h += '<div style="margin-top:12px"></div>' + alGrid(list);
 $('#aBody').innerHTML = h; hydrate($('#aBody'));
 $('#aBody').querySelectorAll('[data-al-l]').forEach(b => b.onclick = () => { auSel = b.dataset.alL; LS.set('auLang', auSel); rAudio(); });
 const im = $('#aBody').querySelector('[data-imp]'); if (im) im.onclick = () => iaImport();
}
/* audio as folders: teacher -> folders (albums) -> clips; each folder is Lao, Thai or English audio */
const AUK = { lo: 'auLo', th: 'auTh', en: 'auEn' };
const albLang = a => BLANG.includes(a.lang) ? a.lang : (langOf(a.a) || langOf(a.t) || 'lo');
let auSel = LS.get('auLang', 'lo'); if (!BLANG.includes(auSel)) auSel = 'lo';
function auChips() {
 const n = l => C.albums.filter(a => albLang(a) === l).length;
 return `<div class="chips" id="auC">${BLANG.filter(l => l !== 'en' || n('en')).map(l => `<button class="chip ${auSel === l ? 'on' : ''}" data-al-l="${l}">${esc(t(AUK[l]))}</button>`).join('')}</div>`;
}
const tName = a => (a.a || '').trim();
function teacherList() { const m = new Map(); for (const a of C.albums) { const k = tName(a); if (!k) continue; if (!m.has(k)) m.set(k, []); m.get(k).push(a); } return [...m.entries()]; }
const tchIt = n => ({ id: 't:' + n, t: n, cover: (C.teachers[n] || {}).cover });
/* favourites and downloads hold both talks and books; a book's favourite is kept as b:<id> */
const favBooks = () => C.books.filter(b => favs.has('b:' + b.id)), dlBooks = () => C.books.filter(b => b.file && DL.has(b.file));
const favCount = () => C.tracks.filter(x => favs.has(x.id)).length + favBooks().length, dlCount = () => C.tracks.filter(x => DL.has(tsrc(x))).length + dlBooks().length;
/* a teacher's set cover: their own picture, else the first album cover they have */
const tchCv = (n, als) => { const it = tchIt(n); return it.cover ? it : (als.find(a => a.cover) || it); };
/* one cover on the shelf for each teacher; tapping it opens the grid of their albums */
const auCnt = s => `<span class="cnt">${IC.hpi}${esc(s)}</span>`;
/* "45 เล่ม" when every folder of a set is a numbered volume, else "3 folders" */
const foldN = als => als.length + ' ' + (als.length && als.every(a => volOf(a.t)) ? t('vols') : pl(als.length, 'folders').replace(/^\S+ /, ''));
const tcCard = (n, als) => `<button class="bk au st" data-tc="${esc(n)}"><div class="cw">${coverHTML(tchCv(n, als))}</div><div class="t">${esc(n)}</div>${auCnt(foldN(als) + ' · ' + pl(als.reduce((s, a) => s + tracksOf(a.id).length, 0), 'clips'))}</button>`;
/* an audio album as a cover in the catalog grid, marked MP3 so it is not taken for a book */
const alCard = a => { const v = !a.cover && volOf(a.t); return `<button class="bk au" data-al="${esc(a.id)}"><div class="cw">${coverHTML(a)}</div><div class="t">${esc(v ? v.name : a.t)}</div>${auCnt(pl(tracksOf(a.id).length, 'clips'))}</button>`; };
const alGrid = als => `<div class="grid au">${als.map(alCard).join('')}</div>`;
/* a collection page: big covers, 2 to a row, full title and clip count under each */
const alBig = a => `<button class="bk au" data-al="${esc(a.id)}"><div class="cw">${coverHTML(a)}</div><div class="t">${esc(a.t)}</div><div class="cn2">${esc(pl(tracksOf(a.id).length.toLocaleString(), 'clips'))}</div></button>`;
const bigGrid = als => `<div class="grid au big">${als.map(alBig).join('')}</div>`;
const albRow = a => `<button class="alb" data-al="${esc(a.id)}">${coverHTML(a, 'sm')}<span class="tt"><b>${IC.folder}${esc(a.t)}</b><small>${esc(pl(tracksOf(a.id).length, 'clips'))}</small></span><span class="chev">${IC.chev}</span></button>`;
function audioGroups() {
 const tl = teacherList().map(([n, as]) => [n, as.filter(a => albLang(a) === auSel)]).filter(([, as]) => as.length), loose = C.albums.filter(a => !tName(a) && albLang(a) === auSel);
 let h = '';
 if (!tl.length && !loose.length) return `<div class="empty">${esc(t('noLangAu'))}</div>`;
 h += `<div class="grid au two" style="margin-top:12px">${tl.map(([n, als]) => tcCard(n, als)).join('')}${loose.map(alCard).join('')}</div>`;
 return h;
}
function openTeacher(n) {
 let pg = $('#tchPage');
 if (!pg) { pg = document.createElement('div'); pg.className = 'page'; pg.id = 'tchPage'; document.body.appendChild(pg); pushH({ pg: 1 }); stack.push({ close: () => pg.remove() }); }
 pg.dataset.n = n; rTeacher(); pg.scrollTop = 0;
}
function rTeacher() {
 const pg = $('#tchPage'); if (!pg) return;
 const n = pg.dataset.n, als = C.albums.filter(a => tName(a) === n);
 if (!als.length && !owner) { closeTop(); dropEntry(); return; }
 const nc = als.reduce((s, a) => s + tracksOf(a.id).length, 0);
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(n)}</h1></header>
  <div class="shead"><div class="sh-t"><h2>${esc(n)}</h2><p class="note">${esc(t('kAudio'))} · ${esc(foldN(als))} · ${esc(pl(nc.toLocaleString(), 'clips'))}</p></div>${nc ? `<button class="playbig" id="tP" aria-label="${esc(t('playAll'))}">${IC.play}</button>` : ''}</div>
  ${als[0] && als[0].cr && als.every(x => x.cr === als[0].cr) ? `<p class="note cr shcr">${esc(als[0].cr)}</p>` : ''}
  ${owner ? `<div class="tools"><button class="btn pri" id="tU">${IC.upl} ${esc(t('upAudio'))}</button><button class="btn" id="tF">${esc(t('newFolder'))}</button><button class="btn" id="tE">${IC.edit} ${esc(t('editTeacher'))}</button></div>` : ''}
  <div style="padding:4px 16px 0">${als.length ? bigGrid(als) : `<div class="empty">${esc(t('noAlbums'))}</div>`}</div>`;
 hydrate(pg);
 pg.querySelector('#pgX').onclick = () => history.back();
 pg.querySelectorAll('[data-al]').forEach(x => x.onclick = () => openAlbum(x.dataset.al, 'album'));
 const tP = pg.querySelector('#tP'); if (tP) tP.onclick = () => playQueue(als.flatMap(al => tracksOf(al.id)), 0);
 if (owner) {
  pg.querySelector('#tU').onclick = () => audioUpload(n);
  pg.querySelector('#tF').onclick = () => albumForm(null, n);
  pg.querySelector('#tE').onclick = () => teacherForm(n);
 }
}
function teacherForm(n) {
 const cur = C.teachers[n] || {};
 const s = sheet(`<h2>${esc(t('editTeacher'))}</h2>
  <div class="fld"><label>${esc(t('teacherN'))} *</label><input id="fT" value="${esc(n)}"></div>
  <div class="fld"><label>${esc(t('cvTeacher'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${cur.cover ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fVx" style="width:auto"> ${esc(t('noCover'))}</label>` : ''}</div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const nn = s.q('#fT').value.trim(); if (!nn) { alert(t('need') + ' ' + t('teacherN')); return; }
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const noCv = s.q('#fVx') && s.q('#fVx').checked;
  done(s);
  const ok = await save(c => {
   const files = []; const tm = c.teachers || (c.teachers = {});
   const m = Object.assign({}, tm[nn] || {}, tm[n] || {}); delete tm[n];
   c.albums.forEach(a => { if (tName(a) === n) a.a = nn; });
   if (cv) { if (m.cover) files.push({ path: m.cover, del: true }); m.cover = 'files/covers/t' + uid() + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: m.cover, blob: cv, name: 'cover' }); }
   else if (noCv && m.cover) { files.push({ path: m.cover, del: true }); delete m.cover; }
   if (m.cover) tm[nn] = m; else delete tm[nn];
   return files;
  }, 'edit teacher: ' + nn);
  const pg = $('#tchPage'); if (ok && pg) { pg.dataset.n = nn; rTeacher(); }
 };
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
 const b = $('#yBody'), va = vAlbums();
 if (!C.yt.length && !va.length) { b.innerHTML = emptyHTML('noYt'); return; }
 b.innerHTML = (va.length ? `<div class="grid au big" style="margin:12px 0">${va.map(vCard).join('')}</div>` : '') + C.yt.map(y => {
  const p = ytParse(y.url);
  const th = p.vid ? `<span class="th" style="background-image:url('https://i.ytimg.com/vi/${esc(p.vid)}/hqdefault.jpg')">${IC.yt}</span>` : `<span class="th ${p.kind === 'channel' ? 'ch' : ''}">${IC.yt}</span>`;
  const kind = p.kind === 'video' ? t('video') : p.kind === 'channel' ? t('channel') : p.kind === 'playlist' ? t('playlist') : 'YouTube';
  return `<div class="yt"><button style="display:flex;gap:12px;align-items:center;flex:1;min-width:0" data-y="${esc(y.id)}">${th}<span class="tt"><b>${esc(y.t || y.url)}</b><small>${esc(kind)}</small></span></button>${owner ? `<button class="ib" data-ym="${esc(y.id)}">${IC.more}</button>` : ''}</div>`;
 }).join('');
 hydrate(b);
}

/* ---------- video albums: the clips stay in Google Drive (shared by link) and play inside the app; the owner sets the name and cover ---------- */
const vAlbums = () => Array.isArray(C.valbums) ? C.valbums : [];
const vName = a => a.t || t('vAlbNew');
const vClipName = (v, i) => v.t || t('video') + ' ' + (i + 1);
const vIt = a => ({ id: a.id, t: vName(a), cover: a.cover });
const vCard = a => `<button class="bk au" data-va="${esc(a.id)}"><div class="cw">${coverHTML(vIt(a))}</div><div class="t">${esc(vName(a))}</div><div class="cn2">${esc(pl((a.videos || []).length, 'clips'))}</div></button>`;
function openVAlbum(id) {
 const a = vAlbums().find(x => x.id === id); if (!a) return;
 const vs = a.videos || [];
 const s = sheet(`<div class="vhead">${coverHTML(vIt(a), 'sm')}<h2>${esc(vName(a))}</h2></div>
  ${vs.map((v, i) => `<button class="vclip" data-vc="${i}"><span class="vth" style="background-image:url('https://drive.google.com/thumbnail?id=${encodeURIComponent(v.drive)}&amp;sz=w640')"><span class="vpl">${IC.play}</span></span><b>${esc(vClipName(v, i))}</b></button>`).join('')}
  ${owner ? `<button class="btn" id="vE">${IC.edit} ${esc(t('vAlbEdit'))}</button>` : ''}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 hydrate(s);
 s.addEventListener('click', e => { const x = e.target.closest('[data-vc]'); if (x) vPlay(vs[+x.dataset.vc], +x.dataset.vc); });
 s.q('#cC').onclick = () => done(s);
 if (owner) s.q('#vE').onclick = () => { done(s); vAlbumForm(id); };
}
function vPlay(v, i) {
 if (!navigator.onLine) { toast(t('vNet'), 4000); return; }
 if (!au.paused) au.pause();
 /* v84: a clip opens on a full black screen with a big back button; the Drive player is drawn wider and scaled down so its buttons fit a phone */
 const u = 'https://drive.google.com/file/d/' + encodeURIComponent(v.drive);
 const L = document.createElement('div'); L.className = 'vfs';
 L.innerHTML = `<div class="vfb"><button class="vfx">${IC.back}<span>${esc(t('vBack'))}</span></button><b>${esc(vClipName(v, i))}</b></div><div class="vfw"><iframe src="${u}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
 document.body.appendChild(L);
 const w = L.querySelector('.vfw'), f = L.querySelector('iframe');
 const fit = () => { const bw = w.clientWidth, bh = w.clientHeight, W = Math.max(bw, 520), k = bw / W; f.style.width = W + 'px'; f.style.height = (bh / k) + 'px'; f.style.transform = 'scale(' + k + ')'; };
 fit(); addEventListener('resize', fit);
 try { if (L.requestFullscreen && !document.fullscreenElement) L.requestFullscreen().catch(() => {}); } catch (e) {}
 L.close = () => { removeEventListener('resize', fit); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} L.remove(); };
 pushH({ vf: 1 }); stack.push(L);
 L.querySelector('.vfx').onclick = () => done(L);
}
function vAlbumForm(id) {
 if (!owner) return;
 const a = vAlbums().find(x => x.id === id); if (!a) return;
 const vs = a.videos || [];
 const s = sheet(`<h2>${esc(t('vAlbEdit'))}</h2>
  <div class="fld"><label>${esc(t('title'))}</label><input id="vN" value="${esc(a.t || '')}" placeholder="${esc(t('vAlbNew'))}"></div>
  <div class="fld"><label>${esc(t('cover'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${a.cover ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fVx" style="width:auto"> ${esc(t('noCover'))}</label>` : ''}</div>
  ${vs.map((v, i) => `<div class="fld"><label>${esc(t('video') + ' ' + (i + 1))}</label><input data-vt="${esc(v.id)}" value="${esc(v.t || '')}"></div>`).join('')}
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const name = s.q('#vN').value.trim(), clips = {};
  s.querySelectorAll('[data-vt]').forEach(x => clips[x.dataset.vt] = x.value.trim());
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const noCv = s.q('#fVx') && s.q('#fVx').checked;
  done(s);
  const ok = await save(c => {
   const files = [], x = (c.valbums || []).find(z => z.id === id); if (!x) return files;
   x.t = name;
   for (const v of x.videos || []) if (v.id in clips) v.t = clips[v.id];
   if (cv) { if (x.cover) files.push({ path: x.cover, del: true }); x.cover = 'files/covers/va-' + id + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: x.cover, blob: cv, name: 'cover' }); }
   else if (noCv && x.cover) { files.push({ path: x.cover, del: true }); delete x.cover; }
   return files;
  }, 'video album');
  if (ok) openVAlbum(id);
 };
}

/* ---------- books ---------- */
/* tap a book = open it to read; the small download mark on the card works like the one on audio clips:
   arrow = not on this phone (tap to download, the PDF file is saved to the phone too), gold check = kept (tap to remove) */
function openBookId(id) { const b = C.books.find(x => x.id === id); if (b) openBook(b); }
function bkDlHTML(b) { if (!b.file) return ''; const on = DL.has(b.file); return `<span class="dl bdl ${on ? 'on' : ''}" role="button" data-bdl="${esc(b.id)}" aria-label="${esc(t(on ? 'removeDl' : 'download'))}" title="${esc(t(on ? 'downloaded' : 'download'))}">${on ? IC.done : IC.dl}</span>`; }
function bkDlMarks(b) {
 const on = DL.has(b.file);
 document.querySelectorAll('[data-bdl]').forEach(x => { if (x.dataset.bdl !== b.id) return; x.classList.toggle('on', on); x.innerHTML = on ? IC.done : IC.dl; x.setAttribute('aria-label', t(on ? 'removeDl' : 'download')); x.title = t(on ? 'downloaded' : 'download'); });
}
async function bookDl(b) {
 if (!b || !b.file) return;
 const had = DL.has(b.file);
 await dlToggle(b.file, b.t);
 if (!had && DL.has(b.file)) {
  if (b.cover && !DL.has(b.cover)) await download(b.cover).catch(() => {});
  await savePdf(b);
 }
 bkDlMarks(b); render(); if ($('#setPage')) rSet();
 const ap = $('#albumPage'); if (ap && ap.dataset.kind !== 'album') rAlbumPage(ap.dataset.id, ap.dataset.kind);
}
// the book as a .pdf file on the phone: Android saves it to Download; iPhone opens its share menu (Save to Files)
async function savePdf(b) {
 let bl; try { bl = await blobOf(b.file); } catch (e) { alert(t('dlFail') + '\n' + e.message); return; }
 const name = ((b.t || 'book').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'book') + '.pdf';
 const f = new File([bl], name, { type: 'application/pdf' });
 const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
 const viaLink = () => { const u = URL.createObjectURL(f); const a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast(t('savedPhone'), 4000); };
 if (!(ios && navigator.share && navigator.canShare && navigator.canShare({ files: [f] }))) { viaLink(); return; }
 const go = async () => { try { await navigator.share({ files: [f], title: b.t }); return 'ok'; } catch (e) { return e && e.name === 'AbortError' ? 'ok' : e && e.name === 'NotAllowedError' ? 'tap' : 'err'; } };
 const r = await go(); if (r === 'ok') return; if (r === 'err') { viaLink(); return; }
 // iPhone wants a fresh tap before it opens the share menu
 const s = sheet(`<h3>${esc(b.t)}</h3><button class="btn pri" id="svp">${IC.dl} ${esc(t('savePhone'))}</button>`);
 s.q('#svp').onclick = async () => { const p = go(); done(s); if ((await p) === 'err') viaLink(); };
}
// heart pinned on the top corner of each book cover: tap = add to / take out of favourites
/* v81: heart sits under the cover, beside the download button, so it never covers the title */
const bkAct = b => `<div class="bact">${bkFavHTML(b)}${bkDlHTML(b)}</div>`;
function bkFavHTML(b) { const on = favs.has('b:' + b.id); return `<span class="bfv ${on ? 'on' : ''}" role="button" data-bfv="${esc(b.id)}" aria-label="${esc(t(on ? 'favRm' : 'favAdd'))}" title="${esc(t(on ? 'favRm' : 'favAdd'))}">${on ? IC.heart : IC.heartO}</span>`; }
function bkFav(id) {
 const k = 'b:' + id; favs.has(k) ? favs.delete(k) : favs.add(k); LS.set('favs', [...favs]); homeSoon();
 const on = favs.has(k); toast(t(on ? 'favAdd' : 'favRm'));
 document.querySelectorAll('[data-bfv]').forEach(x => { if (x.dataset.bfv !== id) return; x.classList.toggle('on', on); x.innerHTML = on ? IC.heart : IC.heartO; x.setAttribute('aria-label', t(on ? 'favRm' : 'favAdd')); x.title = t(on ? 'favRm' : 'favAdd'); });
 render(); if ($('#setPage')) rSet();
 const ap = $('#albumPage'); if (ap && ap.dataset.kind !== 'album') rAlbumPage(ap.dataset.id, ap.dataset.kind);
}
/* a tap on a shortened book title shows it in full (another tap folds it); the cover still opens the book */
document.addEventListener('click', e => {
 const tt = e.target && e.target.closest && e.target.closest('.bk:not(.au) .t'); if (!tt || document.body.classList.contains('reord')) return;
 if (!tt.classList.contains('open') && tt.scrollWidth <= tt.clientWidth) return;
 e.stopPropagation(); e.preventDefault(); tt.classList.toggle('open');
}, true);
document.addEventListener('click', e => {
 const fv = e.target && e.target.closest && e.target.closest('[data-bfv]');
 if (fv) { e.stopPropagation(); e.preventDefault(); if (!document.body.classList.contains('reord')) bkFav(fv.dataset.bfv); return; }
 const d = e.target && e.target.closest && e.target.closest('[data-bdl]'); if (!d) return;
 e.stopPropagation(); e.preventDefault();
 if (document.body.classList.contains('reord')) return;
 const b = C.books.find(x => x.id === d.dataset.bdl); if (b) bookDl(b);
}, true);
function bookSheet(id, inReader) {
 const b = C.books.find(x => x.id === id); if (!b) return;
 const isDl = b.file && DL.has(b.file);
 const kind = b.type === 'pdf' ? t('kPdf') : b.type === 'text' ? t('kText') : t('kLink');
 const s = sheet(`<div class="det">${coverHTML(b, 'book')}<div><h3>${esc(b.t)}</h3><p>${esc(b.a || '')}</p>${b.set ? `<p>${esc(b.set)}${b.vol ? ' · ' + esc(t('vol')) + ' ' + esc(String(b.vol)) : ''}</p>` : ''}<p>${esc(t(LANGK[bookLang(b)]))} · ${esc(kind)}${b.sz ? ' · ' + fmtMB(b.sz) : ''}</p></div></div>
  ${inReader ? '' : `<button class="btn pri" id="rd">${IC.book} ${esc(b.type === 'link' ? t('open') : (prog[b.id] && progPct(b.id) > 0 && progPct(b.id) < 100) ? t('cont') + (b.type === 'pdf' ? ' · ' + t('page') + ' ' + prog[b.id].p : ' · ' + progPct(b.id) + '%') : t('read'))}</button>`}
  ${b.file ? `<button class="btn" id="dlb">${isDl ? IC.done + ' ' + esc(t('downloaded')) + ' · ' + esc(t('removeDl')) : IC.dl + ' ' + esc(t('download'))}</button>` : ''}
  <button class="btn" id="shb">${IC.share} ${esc(t('shareIt'))}</button><button class="btn ${favs.has('b:' + b.id) ? 'fav' : ''}" id="fvb">${favs.has('b:' + b.id) ? IC.heart + ' ' + esc(t('favRm')) : IC.heartO + ' ' + esc(t('favAdd'))}</button>
  ${owner ? `<div class="btns"><button class="btn" id="ed">${IC.edit} ${esc(t('edit'))}</button><button class="btn red" id="dx">${IC.del} ${esc(t('del'))}</button></div>` : ''}`);
 hydrate(s);
 const rd = s.q('#rd'); if (rd) rd.onclick = () => { done(s); openBook(b); };
 s.q('#shb').onclick = () => shareItem('b', b.id, b.t);
 s.q('#fvb').onclick = () => { const k = 'b:' + b.id; favs.has(k) ? favs.delete(k) : favs.add(k); LS.set('favs', [...favs]); homeSoon(); toast(t(favs.has(k) ? 'favAdd' : 'favRm')); done(s); render(); const ap = $('#albumPage'); if (ap && ap.dataset.kind !== 'album') rAlbumPage(ap.dataset.id, ap.dataset.kind); };
 const dlb = s.q('#dlb');
 if (dlb) dlb.onclick = () => { done(s); bookDl(b); };
 if (owner) {
  s.q('#ed').onclick = () => { done(s); bookForm(b.id); };
  s.q('#dx').onclick = async () => {
   if (!confirmDel(b.t)) return; done(s);
   await save(c => { const x = c.books.find(y => y.id === b.id); c.books = c.books.filter(y => y.id !== b.id); return x ? [x.file, x.cover].filter(p => p && !/^https?:/i.test(p)).map(p => ({ path: p, del: true })) : []; }, 'delete book');
   if (b.file && /^https?:/i.test(b.file) && DL.has(b.file)) await undownload(b.file).catch(() => {});
  };
 }
}
async function bookForm(id) {
 const b = id ? C.books.find(x => x.id === id) : null;
 let type = b ? b.type : 'pdf';
 let langSet = !!(b && BLANG.includes(b.lang)); const bl0 = b ? bookLang(b) : catSel;
 const langOpts = BLANG.map(l => `<option value="${l}" ${bl0 === l ? 'selected' : ''}>${esc(t(LANGK[l]))}</option>`).join('');
 const s = sheet(`<h2>${esc(t(b ? 'editBook' : 'addBook'))}</h2>
  <div class="fld"><label>${esc(t('title'))} *</label><input id="fT" value="${esc(b ? b.t : '')}"></div>
  <div class="fld"><label>${esc(t('author'))}</label><input id="fA" value="${esc(b ? b.a || '' : '')}"></div>
  <div class="fld"><label>${esc(t('bkLang'))}</label><select id="fC">${langOpts}</select><div class="note">${esc(t('langAuto'))}</div></div>
  <div class="fld"><label>${esc(t('kind'))}</label><div class="seg" id="fK"><button data-k="pdf">${esc(t('kPdf'))}</button><button data-k="text">${esc(t('kText'))}</button><button data-k="link">${esc(t('kLink'))}</button></div></div>
  <div class="fld" id="kpdf">${fileBox('fP', t('pickPdf'), 'application/pdf,.pdf')}${b && b.type === 'pdf' ? `<div class="note">${esc(t('keepFile'))}</div>` : ''}</div>
  <div class="fld" id="ktext"><label>${esc(t('text'))}</label><textarea id="fX"></textarea><div class="note" id="fXn"></div></div>
  <div class="bighelp hide" id="bigH"></div>
  <div class="fld" id="klink"><label>${esc(t('url'))}</label><input id="fU" type="url" inputmode="url" value="${esc(b && b.type === 'link' ? b.url : '')}"></div>
  <div class="fld"><label>${esc(t('cover'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${b && b.cover ? `<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="fVx" style="width:auto"> ${esc(t('noCover'))}</label>` : ''}<div class="note" id="cvA">${esc(t('cvAuto'))}</div></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 const setK = k => { type = k; s.querySelectorAll('#fK button').forEach(x => x.classList.toggle('on', x.dataset.k === k)); ['pdf', 'text', 'link'].forEach(x => s.q('#k' + x).classList.toggle('hide', x !== k)); s.q('#cvA').classList.toggle('hide', k !== 'pdf'); if (k !== 'link') s.q('#bigH').classList.add('hide'); };
 s.querySelectorAll('#fK button').forEach(x => x.onclick = () => setK(x.dataset.k)); setK(type);
 s.q('#fP').onchange = e => { const f = e.target.files[0]; s.q('#fPL').innerHTML = f ? `<b>${esc(fixName(f.name))}</b> · ${fmtMB(f.size)}` : esc(t('pickPdf')); if (f && !s.q('#fT').value.trim()) s.q('#fT').value = fileTitle(f);
  const big = !!(f && f.size > MAXMB * 1048576), h = s.q('#bigH');
  h.innerHTML = big ? `<b>${esc(f.name)} · ${fmtMB(f.size)}</b><p>${esc(t('shrinkN'))}</p>` : '';
  h.classList.toggle('hide', !big); };
 const bigHelp = f => { const h = s.q('#bigH'); h.innerHTML = `<b>${esc(f.name)} · ${fmtMB(f.size)}</b><p>${esc(t('shrinkNo'))}. ${esc(t('bigT'))}</p><ol><li>${esc(t('bigS1'))}</li><li>${esc(t('bigS2'))}</li><li>${esc(t('bigS3'))}</li></ol>`; s.q('#fP').value = ''; s.q('#fPL').textContent = t('pickPdf'); setK('link'); h.classList.remove('hide'); s.q('#fU').focus(); };
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 const fx = s.q('#fX'); fx.oninput = () => s.q('#fXn').textContent = fx.value.length.toLocaleString() + ' ' + t('words');
 const autoL = () => { if (langSet) return; const l = langOf(s.q('#fT').value) || langOf(s.q('#fA').value); if (l) s.q('#fC').value = l; };
 s.q('#fT').addEventListener('input', autoL); s.q('#fA').addEventListener('input', autoL); s.q('#fP').addEventListener('change', autoL); s.q('#fC').onchange = () => { langSet = true; };
 if (b && b.type === 'text' && b.file) { fx.value = t('loading'); try { fx.value = await (await blobOf(b.file)).text(); } catch (e) { fx.value = ''; } fx.oninput(); }
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const title = s.q('#fT').value.trim(); if (!title) { alert(t('need') + ' ' + t('title')); return; }
  let pf = s.q('#fP').files[0]; const vf = s.q('#fV').files[0], url = s.q('#fU').value.trim(), txt = fx.value;
  if (type === 'pdf' && !pf && !(b && b.type === 'pdf' && b.file)) { alert(t('need') + ' ' + t('kPdf')); return; }
  if (type === 'pdf' && pf && !/\.pdf$/i.test(pf.name) && pf.type !== 'application/pdf') { alert(t('fileBadType') + ' PDF'); return; }
  if (type === 'link' && !/^https?:\/\//i.test(url)) { alert(t('need') + ' ' + t('url')); return; }
  if (type === 'text' && !txt.trim()) { alert(t('need') + ' ' + t('text')); return; }
  if (type === 'pdf' && pf && pf.size > MAXMB * 1048576) {
   const big = pf; let r = null;
   try { r = await shrinkPdf(big, MAXMB * 1048576, (i, n) => busy(t('shrinkP') + ' · ' + t('page') + ' ' + i + '/' + n)); } catch (e) { r = null; }
   busy(false);
   if (!r) { bigHelp(big); return; }
   pf = new File([r], big.name.replace(/\.pdf$/i, '') + '.pdf', { type: 'application/pdf' });
   toast(t('shrinkOk') + ': ' + fmtMB(big.size) + ' → ' + fmtMB(pf.size));
  }
  let cvBlob = null; if (vf) { try { cvBlob = await resizeImg(vf); } catch (e) { cvBlob = null; } }
  const noCv = s.q('#fVx') && s.q('#fVx').checked;
  let auto = null;
  const hadOwn = !!(b && b.cover && !b.autoCover);
  if (type === 'pdf' && !cvBlob && (pf ? (noCv || !hadOwn) : (b && b.type === 'pdf' && b.file && !/^https?:/i.test(b.file) && (noCv || !b.cover)))) {
   busy(t('mkCover'));
   try { auto = await pdfCover(pf || await blobOf(b.file)); } catch (e) { auto = null; }
   busy(false);
  }
  const fields = { t: title, a: s.q('#fA').value.trim() }, pick = s.q('#fC').value, guess = langOf(title) || langOf(fields.a) || 'lo';
  const langFix = BLANG.includes(pick) && pick !== guess ? pick : null;
  catSel = b && SHELF[b.shelf] ? b.shelf : BLANG.includes(pick) ? pick : guess; LS.set('bkLang', catSel); $('#bq').value = ''; // show the shelf the book lands on
  done(s);
  await save(c => {
   const files = [];
   let x = id ? c.books.find(y => y.id === id) : null;
   if (!x) { x = { id: id || uid(), added: Date.now() }; c.books.push(x); }
   Object.assign(x, fields); if (langFix) x.lang = langFix; else delete x.lang;
   const oldFile = x.file;
   if (type === 'pdf') {
    if (pf) { x.file = 'files/books/' + x.id + '-' + Date.now().toString(36) + '.pdf'; files.push({ path: x.file, blob: pf, name: pf.name }); }
    delete x.url;
   } else if (type === 'text') {
    x.file = 'files/books/' + x.id + '-' + Date.now().toString(36) + '.txt'; files.push({ path: x.file, blob: new Blob([txt], { type: 'text/plain;charset=utf-8' }), name: title }); delete x.url;
   } else { x.url = url; delete x.file; }
   x.type = type;
   if (oldFile && oldFile !== x.file && !/^https?:/i.test(oldFile)) files.push({ path: oldFile, del: true });
   const cvb = cvBlob || (auto && auto.blob);
   if (cvb) { if (x.cover) files.push({ path: x.cover, del: true }); x.cover = 'files/covers/' + x.id + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: x.cover, blob: cvb, name: 'cover' });
    if (cvBlob) { delete x.autoCover; delete x.cr; } else { x.autoCover = true; x.cr = auto.r; } }
   else if ((noCv || (x.autoCover && type !== 'pdf')) && x.cover) { files.push({ path: x.cover, del: true }); delete x.cover; delete x.autoCover; delete x.cr; }
   return files;
  }, (id ? 'edit book: ' : 'add book: ') + title);
 };
}

/* reader */
let pdfjs = null;
/* first page of a PDF as a JPEG cover, keeping the page's own shape */
async function pdfCover(blob, max = 800) {
 const lib = await getPdfjs();
 const doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), standardFontDataUrl: new URL('vendor/standard_fonts/', location.href).href }).promise;
 try {
  const pg = await doc.getPage(1), v1 = pg.getViewport({ scale: 1 });
  const vp = pg.getViewport({ scale: max / Math.max(v1.width, v1.height) });
  const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: x, viewport: vp }).promise;
  const b = await new Promise((res, rej) => c.toBlob(z => z ? res(z) : rej(new Error('img')), 'image/jpeg', .84));
  return { blob: b, r: Math.round(v1.width / v1.height * 10000) / 10000 };
 } finally { try { doc.destroy(); } catch (e) {} }
}
/* a PDF over the size limit: each page drawn again as a JPEG picture and put in a new, smaller PDF */
async function shrinkPdf(f, lim, prog) {
 const lib = await getPdfjs();
 const doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()), standardFontDataUrl: new URL('vendor/standard_fonts/', location.href).href }).promise;
 try {
  const n = doc.numPages, B = lim * 0.9 / n, out = [], c = document.createElement('canvas'), x = c.getContext('2d');
  let W = 1240, q = 0.72, tot = 0;
  for (let i = 1; i <= n; i++) {
   if (prog) prog(i, n);
   const pg = await doc.getPage(i), v1 = pg.getViewport({ scale: 1 });
   let jpg = null;
   for (let k = 0; k < 4; k++) {
    const vp = pg.getViewport({ scale: Math.min(W, Math.max(v1.width, 1) * 2.5) / v1.width });
    c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    await pg.render({ canvasContext: x, viewport: vp }).promise;
    const b = await new Promise((res, rej) => c.toBlob(z => z ? res(z) : rej(new Error('img')), 'image/jpeg', q));
    jpg = { w: v1.width, h: v1.height, iw: c.width, ih: c.height, jpg: new Uint8Array(await b.arrayBuffer()) };
    if (b.size <= B * 1.2 || k === 3) break;
    q = Math.max(0.35, q - 0.12); W = Math.max(560, Math.round(W * 0.85));
   }
   try { pg.cleanup(); } catch (e) {}
   out.push(jpg); tot += jpg.jpg.length;
   if (tot > lim) return null;
  }
  c.width = c.height = 1;
  const r = jpegsToPdf(out);
  return r.size <= lim ? r : null;
 } finally { try { doc.destroy(); } catch (e) {} }
}
function jpegsToPdf(pages) {
 const enc = new TextEncoder(), parts = [], offs = []; let pos = 0;
 const add = v => { const b = typeof v === 'string' ? enc.encode(v) : v; parts.push(b); pos += b.length; };
 const num = v => (Math.round(v * 100) / 100).toString();
 const obj = (id, body) => { offs[id] = pos; add(id + ' 0 obj\n'); body(); add('\nendobj\n'); };
 add(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
 const n = pages.length, N = 3 + 3 * n;
 obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>'));
 obj(2, () => add('<< /Type /Pages /Count ' + n + ' /Kids [' + pages.map((p, i) => (3 + 3 * i) + ' 0 R').join(' ') + '] >>'));
 pages.forEach((p, i) => {
  const a = 3 + 3 * i, cs = 'q ' + num(p.w) + ' 0 0 ' + num(p.h) + ' 0 0 cm /Im0 Do Q';
  obj(a, () => add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + num(p.w) + ' ' + num(p.h) + '] /Resources << /XObject << /Im0 ' + (a + 2) + ' 0 R >> >> /Contents ' + (a + 1) + ' 0 R >>'));
  obj(a + 1, () => { add('<< /Length ' + cs.length + ' >>\nstream\n'); add(cs); add('\nendstream'); });
  obj(a + 2, () => { add('<< /Type /XObject /Subtype /Image /Width ' + p.iw + ' /Height ' + p.ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.jpg.length + ' >>\nstream\n'); add(p.jpg); add('\nendstream'); });
 });
 const xr = pos; add('xref\n0 ' + N + '\n0000000000 65535 f \n');
 for (let id = 1; id < N; id++) add(String(offs[id]).padStart(10, '0') + ' 00000 n \n');
 add('trailer\n<< /Size ' + N + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF\n');
 return new Blob(parts, { type: 'application/pdf' });
}
let lameP = null;
function getLame() {
 if (!lameP) lameP = new Promise((res, rej) => {
  if (window.lamejs) { res(window.lamejs); return; }
  const sc = document.createElement('script'); sc.src = 'vendor/lame.min.js';
  sc.onload = () => window.lamejs ? res(window.lamejs) : rej(new Error('lame'));
  sc.onerror = () => { lameP = null; rej(new Error('lame')); };
  document.head.appendChild(sc);
 });
 return lameP;
}
/* Shrink one audio file to a speech-quality mono MP3 (22050 Hz) that fits under lim bytes.
   MP3 and WAV are decoded a slice at a time so long talks do not fill the phone's memory. */
async function shrinkAudio(f, lim, prog) {
 const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!AC) return null;
 const L = await getLame(), SR = 22050, ctx = new AC(1, 1, SR), SL = 8 * 1048576;
 const dec = ab => new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
 const head = new Uint8Array(await f.slice(0, Math.min(f.size, 65536)).arrayBuffer()), tag = String.fromCharCode(...head.subarray(0, 12));
 const isWav = tag.startsWith('RIFF') && tag.slice(8) === 'WAVE';
 const isMp3 = !isWav && (/\.mp3$/i.test(f.name) || /mpeg|mp3/i.test(f.type) || tag.startsWith('ID3') || (head[0] === 0xff && (head[1] & 0xe0) === 0xe0));
 let parts; // list of async () => AudioBuffer, plus how many bytes each covers
 let dur = 0;
 if (isWav) {
  const dv = new DataView(head.buffer); let o = 12, fmt = null, dOff = 0, dLen = 0;
  while (o + 8 <= head.length) { const id = String.fromCharCode(...head.subarray(o, o + 4)), sz = dv.getUint32(o + 4, true);
   if (id === 'fmt ') fmt = head.slice(o, o + 8 + sz); else if (id === 'data') { dOff = o + 8; dLen = Math.min(sz, f.size - dOff); break; }
   o += 8 + sz + (sz & 1); }
  if (!fmt || !dOff) return null;
  const fv = new DataView(fmt.buffer), rate = fv.getUint32(12, true), ba = fv.getUint16(20, true) || 1;
  dur = dLen / (rate * ba); const step = Math.max(ba, SL - SL % ba);
  parts = []; for (let p = 0; p < dLen; p += step) { const a = dOff + p, n = Math.min(step, dLen - p);
   parts.push({ n, get: async () => { const body = new Uint8Array(await f.slice(a, a + n).arrayBuffer()), out = new Uint8Array(12 + fmt.length + 8 + n), v = new DataView(out.buffer);
    out.set([82, 73, 70, 70]); v.setUint32(4, out.length - 8, true); out.set([87, 65, 86, 69], 8); out.set(fmt, 12); out.set([100, 97, 116, 97], 12 + fmt.length); v.setUint32(16 + fmt.length, n, true); out.set(body, 20 + fmt.length); return dec(out.buffer); } }); }
 } else if (isMp3) {
  parts = []; for (let p = 0; p < f.size; p += SL) { const a = p, n = Math.min(SL, f.size - p); parts.push({ n, get: async () => dec(await f.slice(a, a + n).arrayBuffer()) }); }
 } else {
  if (f.size > 200 * 1048576) return null;
  parts = [{ n: f.size, get: async () => dec(await f.arrayBuffer()) }];
 }
 let enc = null, tot = 0, done = 0, last = -1; const out = [];
 const tell = fr => { const pc = Math.min(99, Math.floor(fr * 100)); if (prog && pc !== last) { last = pc; prog(pc); } };
 for (const pt of parts) {
  const buf = await pt.get();
  if (!enc) {
   if (!dur) dur = parts.length > 1 ? buf.duration * f.size / pt.n * 1.03 : buf.duration;
   /* speech: 48 kbps mono is clear and keeps the upload small */
   const kb = [48, 40, 32, 24, 16].find(k => k * 125 * dur <= lim * 0.92); if (!kb) return null;
   enc = await mp3Enc(L, SR, kb);
  }
  const ch = buf.numberOfChannels, len = buf.length, cs = []; for (let c = 0; c < ch; c++) cs.push(buf.getChannelData(c));
  const B = enc.w ? SR * 10 : 11520;
  for (let i = 0; i < len; i += B) {
   const m = Math.min(B, len - i), pcm = new Int16Array(m);
   for (let j = 0; j < m; j++) { let x = 0; for (let c = 0; c < ch; c++) x += cs[c][i + j]; x /= ch; pcm[j] = x >= 1 ? 32767 : x <= -1 ? -32768 : Math.round(x * 32767); }
   const r = await enc.enc(pcm); if (r.length) { out.push(r); tot += r.length; }
   if (tot > lim) { enc.end(); return null; }
   tell((done + pt.n * (i + m) / len) / f.size);
   if (!enc.w && (i / B) % 20 === 19) await new Promise(z => setTimeout(z));
  }
  done += pt.n; tell(done / f.size);
  await new Promise(z => setTimeout(z));
 }
 if (!enc) return null;
 const r = await enc.flush(); enc.end(); if (r.length) { out.push(r); tot += r.length; }
 return tot <= lim ? new Blob(out, { type: 'audio/mpeg' }) : null;
}
/* MP3 encoder in a background worker when the phone allows it, else on the page itself. */
async function mp3Enc(L, sr, kb) {
 const main = () => { const e = new L.Mp3Encoder(1, sr, kb); return { w: false, enc: async p => new Uint8Array(e.encodeBuffer(p)), flush: async () => new Uint8Array(e.flush()), end() {} }; };
 if (typeof Worker === 'undefined' || window.__noWorker) return main();
 let w; try { w = new Worker('vendor/lame-worker.js'); } catch (e) { return main(); }
 let wait = null; const q = [];
 w.onmessage = e => { const d = e.data; if (d.t === 'ready') return; const r = q.shift(); if (!r) return; d.t === 'err' ? r[1](new Error(d.m)) : r[0](d.t === 'out' ? new Uint8Array(d.buf) : true); };
 w.onerror = e => { e.preventDefault && e.preventDefault(); while (q.length) q.shift()[1](new Error('worker')); };
 const ask = (msg, tr) => new Promise((res, rej) => { q.push([res, rej]); w.postMessage(msg, tr || []); });
 try {
  await Promise.race([ask({ t: 'init', sr, kb }), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 8000))]);
 } catch (e) { w.terminate(); return main(); }
 return { w: true, enc: p => ask({ t: 'pcm', buf: p.buffer }, [p.buffer]), flush: () => ask({ t: 'flush' }), end: () => w.terminate() };
}
/* Shrink every audio file over the limit; null if one cannot fit (the caller keeps the form open). */
async function shrinkAudios(files) {
 const lim = MAXMB * 1048576, big = files.filter(f => f.size > lim); if (!big.length) return files;
 const res = []; let k = 0;
 for (const f of files) {
  if (f.size <= lim) { res.push(f); continue; }
  k++; let r = null;
  try { r = await (window.__SA || shrinkAudio)(f, lim, p => busy(t('shrinkP') + (big.length > 1 ? ' ' + k + '/' + big.length : '') + ' · ' + p + '%\n' + fixName(f.name) + '\n' + t('shrinkW'))); } catch (e) { r = null; }
  busy(false);
  if (!r) { alert(t('shrinkNo') + '\n' + f.name + ' (' + fmtMB(f.size) + ')\n' + t('tooBig')); return null; }
  const nf = new File([r], f.name.replace(/\.[a-z0-9]{1,5}$/i, '') + '.mp3', { type: 'audio/mpeg' });
  toast(t('shrinkOk') + ': ' + fmtMB(f.size) + ' → ' + fmtMB(nf.size)); res.push(nf);
 }
 return res;
}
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
/* a book that cannot be read straight from the internet (big files): say so plainly and offer one button that downloads it, then opens it */
function dlFirst(body, path, isAlive) {
 return new Promise(res => {
  const ask = msg => {
   body.innerHTML = `<div id="rload">${esc(t('dlFirst'))}${msg ? `<br><small>${esc(msg)}</small>` : ''}<br><button class="btn pri" id="rDl" style="width:auto;margin-top:16px;padding:12px 22px">${IC.dl} ${esc(t('dlRead'))}</button></div>`;
   body.querySelector('#rDl').onclick = async () => {
    const el = body.querySelector('#rload'); el.textContent = t('loading');
    try { await download(path, p => { if (isAlive()) el.textContent = t('loading') + ' ' + Math.round(p * 100) + '%'; }); const bl = await fget(path); if (!bl) throw new Error(''); res(bl); }
    catch (e) { if (isAlive()) ask(t('dlFail') + (e.message ? ' · ' + e.message : '')); }
   };
  };
  ask('');
 });
}
async function openBook(b) {
 if (b.type === 'link') { window.open(b.url, '_blank', 'noopener'); return; }
 const r = document.createElement('div'); r.id = 'reader';
 const isPdf = b.type === 'pdf';
 r.innerHTML = `<div class="rbar"><button class="ib" id="rX">${IC.back}</button><b>${esc(b.t)}</b><small id="rP"></small>
  ${isPdf ? `<button class="ib" id="rO" title="mode"></button>` : ''}<button class="ib zb" id="rM">−</button><button class="ib zb" id="rL">+</button><button class="ib" id="rMo" aria-label="${esc(t('more'))}">${IC.more}</button></div>
  <div id="rbody"><div id="rload">${esc(t('loading'))}</div></div>
  ${isPdf ? `<button class="pgnav l hide" id="rPrev">${IC.up}</button><button class="pgnav r hide" id="rNext">${IC.up}</button>` : ''}`;
 document.body.appendChild(r);
 let alive = true, doc = null;
 const shut = () => { if (!alive) return; alive = false; r.remove(); if (doc) doc.destroy(); window.removeEventListener('resize', onRs); };
 let onRs = () => {};
 pushH({ rd: 1 }); stack.push({ close: shut });
 r.querySelector('#rX').onclick = () => history.back();
 r.querySelector('#rMo').onclick = () => bookSheet(b.id, true);
 const body = r.querySelector('#rbody'), key = 'b:' + b.id;
 const remote = isPdf && /^https?:/i.test(b.file || '') && !DL.has(b.file);
 let blob = null;
 if (!remote) { try { blob = await blobOf(b.file, p => { const el = body.querySelector('#rload'); if (el && alive) el.textContent = t('loading') + ' ' + Math.round(p * 100) + '%'; }); } catch (e) { blob = await dlFirst(body, b.file, () => alive); } if (!alive || !blob) return; }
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
  const sfu = new URL('vendor/standard_fonts/', location.href).href;
  const task = lib.getDocument(remote ? { url: b.file, disableAutoFetch: true, standardFontDataUrl: sfu } : { data: new Uint8Array(await blob.arrayBuffer()), standardFontDataUrl: sfu });
  if (remote) task.onProgress = p => { const el = body.querySelector('#rload'); if (el && p && p.total) el.textContent = t('loading') + ' ' + Math.min(100, Math.round(p.loaded / p.total * 100)) + '%'; };
  doc = await task.promise;
 } catch (e) { console.error(e); body.innerHTML = `<div id="rload">${esc(t('openErr'))}<br><small>${esc(e.message || '')}</small></div>`; return; }
 if (!alive) return;
 const n = doc.numPages, p1 = await doc.getPage(1), vp1 = p1.getViewport({ scale: 1 }), ratio = vp1.height / vp1.width;
 const ZMIN = 1, ZMAX = 3, clampZ = z => Math.max(ZMIN, Math.min(ZMAX, +(+z || 1).toFixed(2)));
 let zoom = 1, mode = LS.get('rmode', 'v'); LS.set('zoom', zoom);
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
  s.q('#cl').innerHTML = C.cats.map((c, i) => `<div class="trk"><span class="tt"><b>${esc(nm(c.name))}</b><small>${esc(pl(C.books.filter(b => b.cat === c.id).length, 'bookN'))}</small></span>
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
function subPage(id, kind) {
 const pg = $('#albumPage'); if (!pg) return openAlbum(id, kind);
 const prev = { id: pg.dataset.id, kind: pg.dataset.kind, y: pg.scrollTop };
 pushH({ pg: 1 }); stack.push({ close: () => { if (!pg.isConnected) return; pg.dataset.id = prev.id; pg.dataset.kind = prev.kind; rAlbumPage(prev.id, prev.kind); pg.scrollTop = prev.y; } });
 pg.dataset.id = id || ''; pg.dataset.kind = kind; rAlbumPage(id, kind); pg.scrollTop = 0;
}
/* Favourites and Downloads sort themselves, like Spotify: Lao books, Thai books, Lao audio, Thai audio
   (and English if any). Nothing to set up; each shelf holds only what this reader liked or downloaded. */
const trLang = x => { const al = albumOf(x.al); return al ? albLang(al) : (langOf(x.t) || 'lo'); };
const byT = (p, q) => String(p).localeCompare(String(q), 'th', { numeric: true });
function shelfGroups(fav) {
 const g = [], bs = (fav ? favBooks() : dlBooks()).slice().sort((p, q) => byT(p.t, q.t));
 const ts = C.tracks.filter(x => fav ? favs.has(x.id) : DL.has(tsrc(x))).sort((p, q) => byT((albumOf(p.al) || {}).t || '', (albumOf(q.al) || {}).t || '') || ((p.n || 0) - (q.n || 0)) || byT(p.t, q.t));
 for (const l of BLANG) { const it = bs.filter(b => bookLang(b) === l); if (it.length) g.push({ k: 'b:' + l, side: 'b', lab: t(LANGK[l]), it }); }
 for (const l of BLANG) { const it = ts.filter(x => trLang(x) === l); if (it.length) g.push({ k: 'a:' + l, side: 'a', lab: t(AUK[l]), it }); }
 return g;
}
function rShelf(pg, id, kind) {
 const fav = kind === 'favs' || kind === 'fvf', top = kind === 'favs' || kind === 'dls';
 const re = () => rAlbumPage(pg.dataset.id, pg.dataset.kind), gs = shelfGroups(fav);
 let title = t(fav ? 'favs' : 'downloads'), body = '', list = [];
 if (top) {
  body = gs.length ? `<div class="dlhub">${gs.map(g => `<button class="dlbig" data-fg="${g.k}"><span class="ti">${g.side === 'b' ? IC.bkb : IC.hp}</span><span class="tt"><b>${esc(g.lab)}</b><small>${g.it.length} ${esc(t(g.side === 'b' ? 'items' : 'clips'))}</small></span><span class="chev">${IC.chev}</span></button>`).join('')}</div>`
   : `<div class="empty">${esc(t(fav ? 'favEmpty' : 'dlNone'))}</div>`;
 } else {
  const g = gs.find(x => x.k === id); if (!g) { closeTop(); dropEntry(); return; }
  title = g.lab; list = g.it; const cur = Q[qi];
  if (g.side === 'b') body = `<div class="grid dlg">${list.map(b => `<button class="bk" data-b="${esc(b.id)}">${pdfCov(b)}<div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`).join('')}</div>`;
  else {
   let last = null;
   body = `<div class="abar dlbar"><span class="note">${esc(pl(list.length, 'clips'))}</span><span class="sp"></span>${list.length > 1 ? `<button class="ib" id="hA" aria-label="shuffle">${IC.shuf}</button>` : ''}<button class="playbig" id="pA" aria-label="${esc(t('playAll'))}">${IC.play}</button></div>` +
    list.map((x, i) => { const al = albumOf(x.al), hd = x.al !== last ? `<div class="secT agh">${esc(al ? al.t : '')}</div>` : ''; last = x.al;
     return hd + `<div class="trk ${cur && cur.id === x.id ? 'on' : ''}"><span class="n">${cur && cur.id === x.id ? IC.bars + `<em>${i + 1}</em>` : i + 1}</span><button class="tt" data-pl="${i}"><b>${esc(x.t)}</b></button>${fav ? `<button class="ib fav" data-fv="${esc(x.id)}">${IC.heart}</button>` : ''}${tsrc(x) ? dlBtnHTML(x) : ''}</div>`; }).join('');
  }
 }
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(title)}</h1></header><div class="dlwrap">${body}</div>`;
 hydrate(pg);
 pg.querySelector('#pgX').onclick = () => history.back();
 pg.querySelectorAll('[data-fg]').forEach(x => x.onclick = () => subPage(x.dataset.fg, fav ? 'fvf' : 'dlf'));
 pg.querySelectorAll('[data-b]').forEach(x => x.onclick = () => openBookId(x.dataset.b));
 pg.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => playQueue(list, +x.dataset.pl));
 pg.querySelectorAll('[data-fv]').forEach(x => x.onclick = () => { favs.delete(x.dataset.fv); LS.set('favs', [...favs]); homeSoon(); toast(t('favRm')); re(); });
 pg.querySelectorAll('[data-dl]').forEach(x => x.onclick = async () => { const tr = C.tracks.find(y => y.id === x.dataset.dl); if (!tr) return; await dlToggle(tsrc(tr), tr.t); re(); });
 const pA = pg.querySelector('#pA'); if (pA) pA.onclick = () => playQueue(list, 0);
 const hA = pg.querySelector('#hA'); if (hA) hA.onclick = () => playQueue(shuffled(list), 0);
}
// the same download mark for talks and books: arrow = not on this phone, gold check = kept on this phone
function dlBtnHTML(x) { const on = DL.has(tsrc(x)); return `<button class="ib dlb ${on ? 'on' : ''}" data-dl="${esc(x.id)}" aria-label="${esc(t(on ? 'removeDl' : 'download'))}" title="${esc(t(on ? 'downloaded' : 'download'))}">${on ? IC.done : IC.dl}</button>`; }
async function dlToggle(path, name) {
 if (!path) return;
 if (DL.has(path)) { if (!confirm(t('rmDlQ') + (name ? '\n' + name : ''))) return; await undownload(path); toast(t('removeDl')); return; }
 busy(t('loading'));
 try { await download(path, p => busy(t('loading') + ' ' + Math.round(p * 100) + '%')); toast(t('dlOk')); } catch (e) { alert(t('dlFail') + '\n' + e.message); }
 busy(false);
}
function rAlbumPage(id, kind) {
 const pg = $('#albumPage'); if (!pg) return;
 if (kind === 'favs' || kind === 'fvf' || kind === 'dls' || kind === 'dlf') return rShelf(pg, id, kind);
 let list, head = '', title;
 let bks = [];
 if (kind === 'favs') { title = t('favs'); list = C.tracks.filter(x => favs.has(x.id)); bks = favBooks(); }
 else if (kind === 'dls') { title = t('downloads'); list = C.tracks.filter(x => DL.has(tsrc(x))); bks = dlBooks(); }
 else {
  const a = albumOf(id); if (!a) { closeTop(); dropEntry(); return; }
  title = a.t; list = tracksOf(id);
  head = `<div class="ahero"${a.cover ? '' : ` style="--h:${a.h != null ? a.h : COVH[hue(a.id) % COVH.length]}"`}>${coverHTML(a)}<h2>${esc(a.t)}</h2>${a.a ? `<p>${esc(a.a)}</p>` : ''}<p class="note">${esc(pl(list.length, 'clips'))}</p></div>
   <div class="abar">${list.some(x => tsrc(x) && !DL.has(tsrc(x))) ? `<button class="ib" id="dA" aria-label="${esc(t('download'))}" title="${esc(t('download'))}">${IC.dl}</button>` : ''}<button class="ib" id="sA" aria-label="${esc(t('shareIt'))}" title="${esc(t('shareIt'))}">${IC.share}</button><span class="sp"></span>
   ${list.length > 1 ? `<button class="ib" id="hA" aria-label="shuffle" title="shuffle">${IC.shuf}</button>` : ''}${list.length ? `<button class="playbig" id="pA" aria-label="${esc(t('playAll'))}">${IC.play}</button>` : ''}</div>
   ${a.cr ? `<p class="note cr shcr">${esc(a.cr)}</p>` : ''}
   <div class="tools">${owner ? `<button class="btn" id="tA">＋ ${esc(t('addTracks'))}</button><button class="btn" id="eA">${IC.edit} ${esc(t('edit'))} / ${esc(t('changeCover'))}</button><button class="btn red" id="xA">${IC.del} ${esc(t('del'))}</button>` : ''}</div>`;
 }
 const cur = Q[qi];
 const mixed = kind === 'favs' || kind === 'dls';
 if (mixed) head = bks.length ? `<div style="padding:0 16px"><div class="secT">${esc(t('kBooks'))} · ${bks.length}</div><div class="grid dlg">${bks.map(b => `<button class="bk" data-b="${esc(b.id)}"><div class="cw">${pdfCov(b)}<span class="mp3">${IC.bkb}</span></div><div class="t">${esc(b.t)}</div>${bkAct(b)}</button>`).join('')}</div></div>` + (list.length ? `<div style="padding:0 16px"><div class="secT">${esc(t('kMp3'))} · ${list.length}</div></div>` : '') : (list.length ? `<div style="padding:0 16px"><div class="secT">${esc(t('kMp3'))} · ${list.length}</div></div>` : '');
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(title)}</h1></header>${head}<div style="padding:0 16px">` +
  (mixed && !list.length && bks.length ? '' : list.length ? list.map((x, i) => `<div class="trk ${cur && cur.id === x.id ? 'on' : ''}"><span class="n">${cur && cur.id === x.id ? IC.bars + `<em>${i + 1}</em>` : i + 1}</span><button class="tt" data-pl="${i}"><b>${esc(x.t)}</b><small>${esc([kind !== 'album' && albumOf(x.al) ? albumOf(x.al).t : '', pos[x.id] > 5 ? fmtT(pos[x.id]) : '', x.url && !DL.has(x.url) ? t('kLink') : ''].filter(Boolean).join(' · '))}</small></button>
   <button class="ib ${favs.has(x.id) ? 'fav' : ''}" data-fv="${esc(x.id)}">${favs.has(x.id) ? IC.heart : IC.heartO}</button>
   ${tsrc(x) ? dlBtnHTML(x) : ''}
   ${owner && kind === 'album' ? `<button class="ib" data-tm="${esc(x.id)}">${IC.more}</button>` : ''}</div>`).join('')
   : `<div class="empty">${esc(t(kind === 'favs' ? 'favEmpty' : 'noTracks'))}${owner && kind === 'album' ? `<div class="note">${esc(t('addTracks'))}</div>` : ''}</div>`) + '</div>';
 hydrate(pg);
 pg.querySelector('#pgX').onclick = () => history.back();
 pg.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => playQueue(list, +x.dataset.pl));
 pg.querySelectorAll('[data-b]').forEach(x => x.onclick = () => openBookId(x.dataset.b));
 const sA = pg.querySelector('#sA'); if (sA) sA.onclick = () => { const al = albumOf(id); if (al) shareItem('al', al.id, al.t); };
 pg.querySelectorAll('[data-fv]').forEach(x => x.onclick = () => { const k = x.dataset.fv; favs.has(k) ? favs.delete(k) : favs.add(k); LS.set('favs', [...favs]); homeSoon(); rAlbumPage(id, kind); });
 pg.querySelectorAll('[data-dl]').forEach(x => x.onclick = async () => {
  const tr = C.tracks.find(y => y.id === x.dataset.dl); if (!tr) return;
  await dlToggle(tsrc(tr), tr.t); rAlbumPage(id, kind);
 });
 pg.querySelectorAll('[data-tm]').forEach(x => x.onclick = () => trackMenu(x.dataset.tm));
 const pA = pg.querySelector('#pA'); if (pA) pA.onclick = () => playQueue(list, 0);
 const hA = pg.querySelector('#hA'); if (hA) hA.onclick = () => playQueue(shuffled(list), 0);
 const dA = pg.querySelector('#dA'); if (dA) dA.onclick = async () => {
  const need = list.filter(x => tsrc(x) && !DL.has(tsrc(x))); if (!need.length) return;
  const mb = need.reduce((a, x) => a + (x.sz || 0), 0);
  if (need.length > 1 && !confirm(t('dlAllQ').replace('{n}', need.length).replace('{mb}', mb ? fmtMB(mb) : '?'))) return;
  let i = 0, bad = 0, msg = '';
  for (const x of need) { i++; const head = t('loading') + ' ' + i + '/' + need.length; busy(head);
   try { await download(tsrc(x), p => busy(head + ' · ' + Math.round(p * 100) + '%')); } catch (e) { bad++; msg = e.message; if (msg === t('dlCors')) break; } }
  busy(false); if (bad) alert(t('dlFail') + ' (' + bad + ')\n' + msg); else toast(t('dlOk')); rAlbumPage(id, kind);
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
function albumForm(id, tch) {
 const a = id ? albumOf(id) : null;
 const tdl = `<datalist id="tchL">${teacherList().map(([n]) => `<option value="${esc(n)}">`).join('')}</datalist>`;
 const s = sheet(`<h2>${esc(t(a ? 'editAlbum' : 'addAlbum'))}</h2>
  <div class="fld"><label>${esc(t('folderN'))} *</label><input id="fT" value="${esc(a ? a.t : '')}"></div>
  <div class="fld"><label>${esc(t('teacherN'))}</label><input id="fA" list="tchL" value="${esc(a ? a.a || '' : tch || '')}">${tdl}</div>
  <div class="fld"><label>${esc(t('auLang'))}</label><select id="fL">${BLANG.map(l => `<option value="${l}" ${(a ? albLang(a) : (langOf(tch) || auSel)) === l ? 'selected' : ''}>${esc(t(AUK[l]))}</option>`).join('')}</select></div>
  <div class="fld"><label>${esc(t('cvAlbum'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div>${a && a.cover ? `<div class="note">${esc(t('cvKeep'))}</div>` : ''}</div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const title = s.q('#fT').value.trim(); if (!title) { alert(t('need') + ' ' + t('title')); return; }
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const teacher = s.q('#fA').value.trim(), alang = s.q('#fL').value, aguess = langOf(teacher) || langOf(title) || 'lo'; const nid = id || uid(); done(s);
  const ok = await save(c => {
   const files = []; let x = c.albums.find(y => y.id === nid);
   if (!x) { x = { id: nid, added: Date.now() }; c.albums.push(x); }
   x.t = title; x.a = teacher; if (BLANG.includes(alang) && alang !== aguess) x.lang = alang; else delete x.lang;
   if (cv) { if (x.cover) files.push({ path: x.cover, del: true }); x.cover = 'files/covers/' + nid + '-' + Date.now().toString(36) + '.jpg'; files.push({ path: x.cover, blob: cv, name: 'cover' }); }
   return files;
  }, (id ? 'edit album: ' : 'add album: ') + title);
  if (ok) { auSel = BLANG.includes(alang) ? alang : aguess; LS.set('auLang', auSel); if (tab === 'audio') rAudio(); }
  if (ok && !id) openAlbum(nid, 'album');
 };
}
/* owner: add a whole archive.org item as albums; the talks play straight from archive.org (nothing is uploaded to GitHub) */
const iaId = v => { v = String(v || '').trim(); const m = /archive\.org\/(?:details|download|metadata)\/([^/?#\s]+)/.exec(v); return (m ? decodeURIComponent(m[1]) : v).replace(/[^A-Za-z0-9._-]/g, ''); };
const iaNum = n => { const m = /^(\d+)/.exec(n); return m ? +m[1] : NaN; };
async function iaGet(url) { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r; }
// read an archive.org item: its MP3s, and which zip (category) each one sits in when the item has zips
async function iaRead(id) {
 const j = await (await iaGet('https://archive.org/metadata/' + encodeURIComponent(id))).json();
 const fs = (j.files || []).filter(f => /\.mp3$/i.test(f.name || ''));
 let mp3 = fs.filter(f => f.source === 'original'); if (!mp3.length) mp3 = fs;
 mp3.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
 const base = 'https://archive.org/download/' + encodeURIComponent(id) + '/';
 const tracks = mp3.map(f => ({ name: f.name, t: fixName((f.title || f.name.split('/').pop()).replace(/\.+mp3$/i, '').replace(/^\d+[.\s_-]+/, '').trim()) || f.name, url: base + f.name.split('/').map(encodeURIComponent).join('/'), sz: +f.size || 0, d: Math.round(+f.length || 0), alb: (f.album || '').trim(), dir: f.name.includes('/') ? f.name.split('/').slice(0, -1).join('/') : '' }));
 const groups = new Map(), put = (k, x) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); };
 const dirs = new Set(tracks.map(x => x.dir)), albs = new Set(tracks.map(x => x.alb));
 const zips = (j.files || []).filter(f => /\.zip$/i.test(f.name || '')).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
 let byZip = null;
 if (zips.length > 1 && dirs.size <= 1) {
  byZip = new Map();
  for (const z of zips) {
   try { const h = await (await iaGet(base + z.name.split('/').map(encodeURIComponent).join('/') + '/')).text();
    const nm = z.name.replace(/\.zip$/i, '').trim();
    for (const m of h.matchAll(/>([^<>]+?\.mp3)</gi)) { const leaf = m[1].split('/').pop().trim(); if (!byZip.has(leaf)) byZip.set(leaf, nm); }
   } catch (e) { byZip = null; break; }
  }
  if (byZip && tracks.filter(x => byZip.has(x.name.split('/').pop())).length < tracks.length / 2) byZip = null; // the zip listing did not match the files: group another way
 }
 if (dirs.size > 1) tracks.forEach(x => put(x.dir || t('impMore'), x));
 else if (byZip) tracks.forEach(x => put(byZip.get(x.name.split('/').pop()) || t('impMore'), x));
 else if (albs.size > 1) tracks.forEach(x => put(x.alb || t('impMore'), x));
 else { const per = 50; tracks.forEach((x, i) => { const a = tracks[Math.floor(i / per) * per], b = tracks[Math.min(tracks.length, Math.floor(i / per) * per + per) - 1]; const na = iaNum(a.name), nb = iaNum(b.name); put(isNaN(na) ? String(Math.floor(i / per) + 1) : String(na).padStart(3, '0') + '–' + String(nb).padStart(3, '0'), x); }); }
 return { title: (j.metadata && [].concat(j.metadata.title)[0]) || id, groups };
}
function iaImport() {
 if (!owner) return;
 const s = sheet(`<h2>${esc(t('impIA'))}</h2>
  <div class="fld"><label>${esc(t('impId'))} *</label><input id="iI" inputmode="url" value="PraSB2564"></div>
  <div class="fld"><label>${esc(t('teacherN'))} *</label><input id="iT" value="พระอาจารย์สมบัติ นันทิโก"></div>
  <div class="fld"><label>${esc(t('auLang'))}</label><select id="iL">${BLANG.map(l => `<option value="${l}" ${l === 'th' ? 'selected' : ''}>${esc(t(AUK[l]))}</option>`).join('')}</select></div>
  <div class="note">${esc(t('impNote'))}</div><div id="iP"></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('impLoad'))}</button></div>`, { sticky: true });
 let got = null;
 s.q('#cx').onclick = () => done(s);
 s.q('#iI').oninput = () => { got = null; s.q('#ok').textContent = t('impLoad'); s.q('#iP').innerHTML = ''; };
 s.q('#ok').onclick = async () => {
  const id = iaId(s.q('#iI').value), teacher = s.q('#iT').value.trim(), al = s.q('#iL').value;
  if (!id || !teacher) { alert(t('need') + ' ' + (id ? t('teacherN') : t('impId'))); return; }
  if (!got) {
   busy(t('loading')); try { got = await iaRead(id); } catch (e) { busy(false); alert(t('impErr') + '\n' + e.message); return; } busy(false);
   const have = new Set(C.tracks.map(x => x.url).filter(Boolean)); let n = 0, skip = 0;
   for (const [, xs] of got.groups) for (const x of xs) { if (have.has(x.url)) skip++; else n++; }
   if (!n && !skip) { got = null; s.q('#iP').innerHTML = `<div class="note">${esc(t('impNone'))}</div>`; return; }
   s.q('#iP').innerHTML = `<div class="secT">${esc(got.title)}</div><div class="note">${esc(t('impSum').replace('{n}', n).replace('{a}', got.groups.size))}${skip ? ' · ' + esc(t('impSkip').replace('{n}', skip)) : ''}</div>` +
    [...got.groups].map(([k, xs]) => `<div class="fi"><span>${esc(k)}</span><small>${esc(pl(xs.length, 'clips'))}</small></div>`).join('');
   s.q('#ok').textContent = t('impSave'); return;
  }
  const groups = got; done(s);
  const ok = await save(c => {
   const have = new Set(c.tracks.map(x => x.url).filter(Boolean)); let k = 0;
   for (const [name, xs] of groups.groups) {
    const fresh = xs.filter(x => !have.has(x.url)); if (!fresh.length) continue;
    let a = c.albums.find(y => (y.a || '').trim() === teacher && y.t === name);
    if (!a) { a = { id: uid() + (k++), t: name, a: teacher, added: Date.now(), src: 'archive.org/' + id }; if (al !== (langOf(teacher) || langOf(name) || 'lo')) a.lang = al; c.albums.push(a); }
    let n = c.tracks.filter(y => y.al === a.id).length;
    for (const x of fresh) { const tr = { id: uid() + (k++), al: a.id, t: x.t, url: x.url, n: n++, added: Date.now() }; if (x.sz) tr.sz = x.sz; if (x.d) tr.d = x.d; c.tracks.push(tr); have.add(x.url); }
   }
   return [];
  }, 'import archive.org: ' + id);
  if (ok) { auSel = al; LS.set('auLang', al); if (tab === 'audio') rAudio(); openTeacher(teacher); }
 };
}
/* owner: add the PDFs of an archive.org item as one book set; the books open straight from archive.org */
const TIPI = [[8, 'พระวินัยปิฎก'], [33, 'พระสุตตันตปิฎก'], [45, 'พระอภิธรรมปิฎก']];
async function iaBookRead(id) {
 const j = await (await iaGet('https://archive.org/metadata/' + encodeURIComponent(id))).json();
 const all = (j.files || []).filter(f => /\.pdf$/i.test(f.name || '') && !/_text\.pdf$/i.test(f.name || ''));
 let fs = all.filter(f => f.source === 'original'); if (!fs.length) fs = all;
 const seenN = new Set(); fs = fs.filter(f => !seenN.has(f.name) && seenN.add(f.name));
 fs.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
 const base = 'https://archive.org/download/' + encodeURIComponent(id) + '/';
 let vols = fs.map((f, i) => {
  const leaf = f.name.split('/').pop(), m = /^[A-Za-z]*\d*_(\d+)/.exec(leaf) || /^(\d+)/.exec(leaf);
  const tt = fixName(leaf).replace(/\.pdf$/i, '').replace(/^[A-Za-z]*\d*_\d+\s*/, '').replace(/^\d+[.\s_-]+/, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  return { name: f.name, vol: m ? +m[1] : i + 1, t: tt || leaf, url: base + f.name.split('/').map(encodeURIComponent).join('/'), sz: +f.size || 0, dir: f.name.includes('/') ? f.name.split('/').slice(0, -1).join('/') : '' };
 });
 vols.sort((a, b) => a.vol - b.vol || a.name.localeCompare(b.name));
 const vs = new Set(vols.map(x => x.vol)), tipi = vs.size === 45 && Math.max(...vs) === 45 && Math.min(...vs) === 1;
 if (tipi) { const seenV = new Set(); vols = vols.filter(x => !seenV.has(x.vol) && seenV.add(x.vol)); }
 const groups = new Map(), put = (k, x) => { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); };
 const dirs = new Set(vols.map(x => x.dir));
 for (const x of vols) put(tipi ? TIPI.find(([hi]) => x.vol <= hi)[1] : dirs.size > 1 ? x.dir : '', x);
 return { title: (j.metadata && [].concat(j.metadata.title)[0]) || id, groups, n: vols.length };
}
function iaBooks() {
 if (!owner) return;
 const s = sheet(`<h2>${esc(t('impBk'))}</h2>
  <div class="fld"><label>${esc(t('impId'))} *</label><input id="iI" inputmode="url" value="Tri4501"></div>
  <div class="fld"><label>${esc(t('setN'))} *</label><input id="iT" value="พระไตรปิฎก ฉบับหลวง"></div>
  <div class="fld"><label>${esc(t('bkLang'))}</label><select id="iL">${BLANG.map(l => `<option value="${l}" ${l === 'th' ? 'selected' : ''}>${esc(t(LANGK[l]))}</option>`).join('')}</select></div>
  <div class="note">${esc(t('impBkNote'))}</div><div id="iP"></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('impLoad'))}</button></div>`, { sticky: true });
 let got = null;
 s.q('#cx').onclick = () => done(s);
 s.q('#iI').oninput = () => { got = null; s.q('#ok').textContent = t('impLoad'); s.q('#iP').innerHTML = ''; };
 s.q('#ok').onclick = async () => {
  const id = iaId(s.q('#iI').value), name = s.q('#iT').value.trim(), bl = s.q('#iL').value;
  if (!id || !name) { alert(t('need') + ' ' + (id ? t('setN') : t('impId'))); return; }
  if (!got) {
   busy(t('loading')); try { got = await iaBookRead(id); } catch (e) { busy(false); alert(t('impErr') + '\n' + e.message); return; } busy(false);
   const have = new Set(C.books.map(x => x.file).filter(Boolean)); let n = 0, skip = 0;
   for (const [, xs] of got.groups) for (const x of xs) { if (have.has(x.url)) skip++; else n++; }
   if (!n && !skip) { got = null; s.q('#iP').innerHTML = `<div class="note">${esc(t('impBkNone'))}</div>`; return; }
   s.q('#iP').innerHTML = `<div class="secT">${esc(got.title)}</div><div class="note">${esc(t('impBkSum').replace('{n}', n).replace('{a}', got.groups.size))}${skip ? ' · ' + esc(t('impBkSkip').replace('{n}', skip)) : ''}</div>` +
    [...got.groups].map(([k, xs]) => `<div class="fi"><span>${esc(k || name)}</span><small>${esc(pl(xs.length, 'vols'))}</small></div>`).join('');
   s.q('#ok').textContent = t('impSave'); return;
  }
  const g = got; done(s);
  const ok = await save(c => {
   const have = new Set(c.books.map(x => x.file).filter(Boolean)); let k = 0;
   for (const [part, xs] of g.groups) for (const x of xs) {
    if (have.has(x.url)) continue;
    const b = { id: uid() + (k++), t: x.t, type: 'pdf', file: x.url, lang: bl, set: name, vol: x.vol, added: Date.now(), src: 'archive.org/' + id };
    if (part) b.part = part; if (x.sz) b.sz = x.sz;
    c.books.push(b); have.add(x.url);
   }
   return [];
  }, 'import books archive.org: ' + id);
  if (ok) { catSel = bl; LS.set('bkLang', bl); $('#bq').value = ''; if (tab === 'books') rBooks(); openSet(name); }
 };
}
/* one form: audio files + album (existing or new) + optional cover, one save */
function audioUpload(tch) {
 const al = C.albums, tl = teacherList(), loose = al.filter(a => !tName(a));
 const opts = tl.map(([n, as]) => `<optgroup label="${esc(n)}">${as.map(a => `<option value="${esc(a.id)}">${esc(a.t)}</option>`).join('')}</optgroup>`).join('') + (loose.length ? `<optgroup label="${esc(t('otherFolders'))}">${loose.map(a => `<option value="${esc(a.id)}">${esc(a.t)}</option>`).join('')}</optgroup>` : '');
 const s = sheet(`<h2>${esc(t('upAudio'))}</h2>
  ${fileBox('fF', t('pickAudio'), 'audio/*,.mp3,.m4a,.aac,.ogg,.oga,.opus,.wav,.flac,.webm', true)}
  <div class="flist" id="fl"></div>
  <div class="note">${MAXMB} MB / ${esc(t('clips'))}</div>
  <div class="fld"><label>${esc(t('albumN2'))}</label><select id="fAl"><option value="">${esc(t('newAlbum'))}</option>${opts}</select></div>
  <div id="nA"><div class="fld"><label>${esc(t('teacherN'))}</label><input id="fA" list="tchL" value="${esc(tch || '')}"><datalist id="tchL">${tl.map(([n]) => `<option value="${esc(n)}">`).join('')}</datalist></div>
  <div class="fld"><label>${esc(t('newAlbumN'))} *</label><input id="fT"></div></div>
  <div class="fld"><label>${esc(t('cvAlbum'))}</label>${fileBox('fV', t('pickImg'), 'image/*')}<div id="fVp" style="margin-top:8px"></div><div class="note" id="cvK">${esc(t('cvKeep'))}</div></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 let files = [];
 const sel = s.q('#fAl');
 const pg = $('#albumPage');
 if (pg && pg.dataset.kind === 'album' && pg.dataset.id) sel.value = pg.dataset.id;
 else { const f = tch ? al.find(a => tName(a) === tch) : al[al.length - 1]; sel.value = f ? f.id : ''; }
 const syncA = () => { const nw = !sel.value; s.q('#nA').classList.toggle('hide', !nw); s.q('#cvK').classList.toggle('hide', nw || !(albumOf(sel.value) || {}).cover); };
 sel.onchange = syncA; syncA();
 s.q('#fF').onchange = e => {
  files = [...e.target.files].sort((x, y) => x.name.localeCompare(y.name, undefined, { numeric: true }));
  s.q('#fFL').textContent = files.length ? pl(files.length, 'clips') : t('pickAudio');
  s.q('#fl').innerHTML = files.map((f, i) => `<div class="fi"><input data-i="${i}" value="${esc(fileTitle(f))}"><small style="color:${f.size > MAXMB * 1048576 ? 'var(--red)' : ''}">${fmtMB(f.size)}</small></div>`).join('') + (files.some(f => f.size > MAXMB * 1048576) ? `<div class="note">${esc(t('shrinkA'))}</div>` : '');
 };
 s.q('#fV').onchange = e => { const f = e.target.files[0]; s.q('#fVp').innerHTML = f ? `<img src="${URL.createObjectURL(f)}" style="width:90px;border-radius:8px">` : ''; s.q('#fVL').textContent = f ? f.name : t('pickImg'); };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const isNew = !sel.value, title = isNew ? s.q('#fT').value.trim() : '';
  if (!files.length && !isNew) { alert(t('need') + ' ' + t('pickAudio')); return; }
  if (isNew && !title) { alert(t('need') + ' ' + t('newAlbumN')); s.q('#fT').focus(); return; }
  { const sh = await shrinkAudios(files); if (!sh) return; files = sh; }
  const names = [...s.querySelectorAll('#fl input')].map(x => x.value.trim());
  const vf = s.q('#fV').files[0]; let cv = null; if (vf) { try { cv = await resizeImg(vf); } catch (e) {} }
  const alId = sel.value || uid(), teacher = isNew ? s.q('#fA').value.trim() : '';
  done(s);
  const ok = await save(c => {
   const out = []; let a = c.albums.find(y => y.id === alId);
   if (!a) { a = { id: alId, t: title || t('upAudio'), a: teacher, added: Date.now() }; c.albums.push(a); }
   if (cv) { if (a.cover) out.push({ path: a.cover, del: true }); a.cover = 'files/covers/' + alId + '-' + Date.now().toString(36) + '.jpg'; out.push({ path: a.cover, blob: cv, name: 'cover' }); }
   let n = c.tracks.filter(y => y.al === alId).length;
   files.forEach((f, i) => { const tid = uid() + i; const ext = extOf(f.name) || 'mp3'; const p = 'files/audio/' + alId + '/' + tid + '.' + ext; c.tracks.push({ id: tid, al: alId, t: names[i] || fileTitle(f), file: p, n: n++, added: Date.now() }); out.push({ path: p, blob: f, name: f.name }); });
   return out;
  }, 'add audio: ' + (title || (albumOf(alId) || {}).t || ''));
  if (ok && !($('#albumPage') && $('#albumPage').dataset.id === alId)) openAlbum(alId, 'album');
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
  s.q('#fFL').textContent = files.length ? pl(files.length, 'clips') : t('pickAudio');
  s.q('#fl').innerHTML = files.map((f, i) => `<div class="fi"><input data-i="${i}" value="${esc(fileTitle(f))}"><small style="color:${f.size > MAXMB * 1048576 ? 'var(--red)' : ''}">${fmtMB(f.size)}</small></div>`).join('') + (files.some(f => f.size > MAXMB * 1048576) ? `<div class="note">${esc(t('shrinkA'))}</div>` : '');
 };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const lu = s.q('#lU').value.trim(), lt = s.q('#lT').value.trim();
  if (!files.length && !lu) { alert(t('need') + ' ' + t('pickAudio')); return; }
  if (lu && !/^https?:\/\//i.test(lu)) { alert(t('need') + ' ' + t('url')); return; }
  { const sh = await shrinkAudios(files); if (!sh) return; files = sh; }
  const names = [...s.querySelectorAll('#fl input')].map(x => x.value.trim());
  done(s);
  await save(c => {
   const out = []; let n = c.tracks.filter(y => y.al === alId).length;
   files.forEach((f, i) => { const tid = uid() + i; const ext = extOf(f.name) || 'mp3'; const p = 'files/audio/' + alId + '/' + tid + '.' + ext; c.tracks.push({ id: tid, al: alId, t: names[i] || fileTitle(f), file: p, n: n++, added: Date.now() }); out.push({ path: p, blob: f, name: f.name }); });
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
/* v48: two players take turns. The next talk loads in the second one before this one ends, so the
   talk after it starts at once, also with the screen locked (no gap where the phone thinks nothing plays). */
let au = new Audio(); au.preload = 'metadata';
let pre = null, preId = '', preTry = 0, showResume = false;
const auH = [];
function auOn(ty, fn) { auH.push([ty, fn]); au.addEventListener(ty, e => { if (e.target === au) fn(e); }); }
function auWire(a) { auH.forEach(([ty, fn]) => a.addEventListener(ty, e => { if (e.target === au) fn(e); })); }
function preDrop() { if (pre && preId) { preId = ''; pre.muted = false; pre.removeAttribute('src'); try { pre.load(); } catch (e) {} } }
/* when an album ends, go on with the teacher's next album (same order as the teacher's page) */
function albumAfter() {
 const tr = Q[qi]; if (!tr || radio || !Q.every(x => x.al === tr.al)) return [];
 const a = albumOf(tr.al); if (!a || !tName(a)) return [];
 const als = C.albums.filter(x => tName(x) === tName(a)), i = als.findIndex(x => x.id === a.id);
 for (let j = i + 1; j < als.length; j++) { const l = tracksOf(als[j].id).filter(x => tsrc(x) && (navigator.onLine || DL.has(tsrc(x)))); if (l.length) return l; }
 return [];
}
/* v49: with the screen off for a long time, the phone cuts the internet now and then, so a streamed talk stutters.
   While the screen is off, the app keeps the whole talk (and the next one) in the phone's memory for a while,
   then hands over to that copy without a break. Nothing is added to Downloads; it is let go when the talk changes. */
const HELD = new Map(); let holdBusy = '';
const heldSrc = async tr => HELD.get(tr.id) || await srcOf(tsrc(tr));
function trimHeld() {
 const keep = new Set([Q[qi] && Q[qi].id, (upNext() || {}).id]);
 for (const [id, u] of HELD) if (!keep.has(id)) { HELD.delete(id); setTimeout(() => URL.revokeObjectURL(u), 5000); }
}
async function holdAhead() {
 if (!document.hidden || !want || holdBusy || !Q[qi]) return;
 trimHeld();
 const tr = [Q[qi], upNext()].find(x => x && /^https?:/.test(tsrc(x)) && !DL.has(tsrc(x)) && !HELD.has(x.id) && !((x.sz || 0) > 200e6));
 if (!tr) { handOver(); return; }
 holdBusy = tr.id;
 try { const r = await fetch(tsrc(tr)); if (!r.ok) throw new Error(r.status); const b = await r.blob(); if (b.size) HELD.set(tr.id, URL.createObjectURL(b)); }
 catch (e) {} finally { holdBusy = ''; }
 trimHeld(); handOver();
 if (HELD.has(tr.id)) holdAhead();
}
/* switch the talk now playing over to the copy in memory, at the same spot: the copy starts silent, lines up, then takes over */
function handOver() {
 const tr = Q[qi], u = tr && HELD.get(tr.id);
 if (!u || !want || au.paused || au.src === u || preId) return;
 if (!isFinite(au.duration) || au.duration - au.currentTime < 120) return;
 if (!pre) { pre = new Audio(); auWire(pre); }
 const p = pre, ok = () => preId === '#hold' && Q[qi] === tr && want && !au.paused;
 preId = '#hold'; p.preload = 'auto'; p.muted = true; p.src = u;
 p.addEventListener('canplay', () => {
  if (!ok()) { if (preId === '#hold') { p.muted = false; preDrop(); } return; }
  p.playbackRate = rate; p.currentTime = au.currentTime + 0.3;
  p.play().then(() => {
   if (!ok()) { p.pause(); p.muted = false; if (preId === '#hold') preDrop(); return; }
   p.addEventListener('seeked', () => {
    if (!ok()) { p.pause(); p.muted = false; if (preId === '#hold') preDrop(); return; }
    const old = au; au = p; pre = old; preId = '';
    ++ldTok; rcN = 0; rcAt = 0; clearTimeout(rcT); rcT = 0; rcWait = false;
    au.muted = false; old.removeAttribute('src'); try { old.load(); } catch (e) {}
    updPlayer();
   }, { once: true });
   p.currentTime = au.currentTime + 0.05;
  }).catch(() => { p.muted = false; if (preId === '#hold') preDrop(); });
 }, { once: true });
}
function upNext() { if (qi < Q.length - 1) return Q[qi + 1]; const l = albumAfter(); return l[0] || null; }
async function preloadNext() {
 const nx = upNext(); if (!nx || preId === nx.id || preTry > 2) return;
 const id = nx.id; preId = id; preTry++;
 const src = await heldSrc(nx); if (!src || preId !== id) return;
 if (!pre) { pre = new Audio(); auWire(pre); }
 pre.preload = 'auto'; pre.src = src; try { pre.load(); } catch (e) {}
}
function meta(tr) {
 if (!('mediaSession' in navigator)) return;
 const a = albumOf(tr.al);
 const art = [{ src: new URL('icons/app-512.png', location.href).href, sizes: '512x512', type: 'image/png' }];
 try { navigator.mediaSession.metadata = new MediaMetadata({ title: tr.t, artist: a ? (epOnly(tr) ? a.t : (a.a || a.t)) : '', album: a ? a.t : '', artwork: art }); } catch (e) {}
}
function msState(st) { try { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = st; } catch (e) {} }
function playErr(e, tr) { if (e && e.name === 'AbortError') return; if (e && e.name === 'NotAllowedError') { showResume = true; return; } if (!navigator.onLine && !DL.has(tsrc(tr))) toast(t('openErr'), 4000); }
/* the next talk is already loaded in the second player: switch to it and play straight away */
function swapPre() {
 const tr = Q[qi]; if (!tr || !pre || preId !== tr.id || pre.error || pre.readyState < 2) return false;
 const old = au; au = pre; pre = old; preId = ''; preTry = 0;
 ++ldTok; rcN = 0; rcAt = 0; clearTimeout(rcT); rcT = 0; rcWait = false;
 au.preload = 'metadata'; au.playbackRate = rate;
 const p = pos[tr.id]; if (p && au.duration && p < au.duration - 5) au.currentTime = p;
 want = true; au.play().catch(e => playErr(e, tr));
 old.removeAttribute('src'); try { old.load(); } catch (e) {}
 LS.set('lastT', { id: tr.id, ts: Date.now() }); meta(tr);
 updPlayer(); const pg = $('#albumPage'); if (pg) rAlbumPage(pg.dataset.id, pg.dataset.kind);
 return true;
}
let Q = [], qi = -1, rate = LS.get('rate', 1), sleepAt = 0, sleepEnd = false, plSheet = null;
async function playQueue(list, i, isRadio) { radio = !!isRadio; Q = list.slice(); qi = i; await loadTrack(true); }
async function loadTrack(play) {
 const tr = Q[qi]; if (!tr) return;
 const src = await heldSrc(tr);
 const tok = ++ldTok; rcN = 0; rcAt = 0; clearTimeout(rcT); rcT = 0; rcWait = false;
 preDrop(); preTry = 0;
 au.src = src; au.playbackRate = rate;
 LS.set('lastT', { id: tr.id, ts: Date.now() });
 const p = pos[tr.id];
 au.addEventListener('loadedmetadata', () => { if (tok !== ldTok) return; au.playbackRate = rate; if (p && p < au.duration - 5) au.currentTime = p; }, { once: true });
 if (play) { want = true; au.play().catch(e => playErr(e, tr)); }
 meta(tr);
 updPlayer(); const pg = $('#albumPage'); if (pg) rAlbumPage(pg.dataset.id, pg.dataset.kind);
}
function nextT(d) { if (qi + d >= 0 && qi + d < Q.length) { qi += d; if (!(d === 1 && swapPre())) loadTrack(true); } }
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
auOn('timeupdate', () => {
 const tr = Q[qi]; if (tr && Date.now() - lastSave > 4000) { lastSave = Date.now(); pos[tr.id] = au.currentTime; LS.set('pos', pos);
  try { if ('mediaSession' in navigator && navigator.mediaSession.setPositionState && isFinite(au.duration) && au.duration > 0) navigator.mediaSession.setPositionState({ duration: au.duration, playbackRate: au.playbackRate || 1, position: Math.min(au.currentTime, au.duration) }); } catch (e) {} }
 if (tr && want && !sleepEnd && isFinite(au.duration) && au.duration - au.currentTime < 90) preloadNext();
 if (sleepAt && Date.now() > sleepAt) { au.pause(); sleepAt = 0; }
 updTime();
});
auOn('ended', () => { const tr = Q[qi]; if (tr) { pos[tr.id] = 0; LS.set('pos', pos); } if (sleepEnd) { sleepEnd = false; msState('paused'); updPlayer(); return; } if (qi >= Q.length - 1 && !radio) { const more = albumAfter(); if (more.length) Q = Q.concat(more); } if (qi < Q.length - 1) nextT(1); else if (radio) { const l = shuffled(playable()); if (l.length > 1 && l[0].id === tr.id) l.push(l.shift()); if (l.length) { Q = l; qi = 0; loadTrack(true); } else updPlayer(); } else updPlayer(); });
auOn('play', () => { au.playbackRate = rate; want = true; showResume = false; msState('playing'); updPlayer(); holdAhead(); });
auOn('pause', () => { if (!rcBusy) { want = false; rcWait = false; } if (!au.ended) msState('paused'); updPlayer(); });
auOn('error', () => {
 const tr = Q[qi]; if (!tr) return;
 const e = au.error, started = au.currentTime > 0 || rcAt > 0 || (pos[tr.id] || 0) > 0;
 // a dropped connection: load it again from the same spot instead of stopping
 if (want && /^https?:/.test(tsrc(tr)) && !DL.has(tsrc(tr)) && (started || (e && e.code === 2) || rcN < 2)) { recover(); return; }
 want = false; toast(t('openErr'), 4000);
});
/* weak signal: the talks stream from far away (archive.org), so a stall or a dropped connection
   used to stop the talk for good. Now the player waits a little, then loads the same talk again
   from the same spot and goes on, a few times, before it gives up. */
let want = false, rcN = 0, rcAt = 0, rcT = 0, rcBusy = false, rcWait = false, ldTok = 0, wdLast = -1, wdSince = 0;
function recover(now) {
 const tr = Q[qi]; if (!tr || !want) return;
 if (rcT && !now) return;
 if (!navigator.onLine) { rcWait = true; return; } // goes on by itself when the internet is back ('online')
 rcWait = false;
 if (rcN >= 8) { want = false; toast(t('openErr'), 4000); updPlayer(); return; }
 const at = Math.max(au.currentTime || 0, rcAt, 0) || pos[tr.id] || 0;
 rcAt = at; rcN++;
 toast(t('reconn'), 3000);
 clearTimeout(rcT);
 rcT = setTimeout(() => {
  rcT = 0; if (!want || Q[qi] !== tr) return;
  const tok = ++ldTok; wdLast = -1; wdSince = Date.now();
  au.addEventListener('loadedmetadata', () => { if (tok !== ldTok) return; au.playbackRate = rate; if (at && at < au.duration - 1) au.currentTime = at; }, { once: true });
  rcBusy = true; au.src = tsrc(tr); au.play().catch(() => {}); rcBusy = false;
 }, now ? 300 : Math.min(1500 * rcN, 8000));
}
// every 3 s while a talk should be playing: if the time has not moved for a while, reconnect
setInterval(() => {
 holdAhead();
 const tr = Q[qi];
 if (!tr || !want || rcWait || au.ended || au.paused || !/^https?:/.test(tsrc(tr)) || DL.has(tsrc(tr))) { wdLast = -1; return; }
 const c = au.currentTime || 0;
 if (c !== wdLast) { if (wdLast >= 0 && c > rcAt + 20) rcN = 0; wdLast = c; wdSince = Date.now(); return; }
 if (Date.now() - wdSince > (c > 0 ? 15000 : 25000)) { wdSince = Date.now(); recover(); }
}, 3000);
window.addEventListener('online', () => { holdAhead(); if (want && Q[qi] && (rcWait || au.error || au.readyState < 3)) { rcN = 0; recover(true); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) holdAhead(); if (!document.hidden && want && Q[qi] && (au.error || rcWait)) recover(true); else if (!document.hidden && showResume && Q[qi] && au.paused) { showResume = false; au.play().catch(() => {}); } });
function updTime() {
 const d = au.duration || 0, c = au.currentTime || 0;
 $('#miniBar').style.width = d ? (c / d * 100) + '%' : '0';
 if (plSheet) { const r = plSheet.q('#sk'); if (r && !r._drag) { r.max = d || 0; r.value = c; } plSheet.q('#tc').textContent = fmtT(c); plSheet.q('#td').textContent = fmtT(d); }
}
function updPlayer() {
 const tr = Q[qi], m = $('#mini');
 if (!tr) { m.classList.add('hide'); document.documentElement.style.setProperty('--mini', '0px'); updRadio(); return; }
 m.classList.remove('hide'); document.documentElement.style.setProperty('--mini', '76px');
 const a = albumOf(tr.al), mt = $('#miniT');
 if (m.dataset.id !== tr.id) {
  m.dataset.id = tr.id;
  $('#miniCv').innerHTML = coverHTML(a || { id: tr.al, t: tr.t }, 'sm'); hydrate($('#miniCv'));
  mt.classList.remove('mq'); mt.innerHTML = `<span>${esc(tr.t)}</span>`;
  $('#miniA').textContent = a ? (epOnly(tr) ? a.t : (a.a || a.t)) : '';
  /* a title too long for the bar scrolls slowly, like a music app */
  requestAnimationFrame(() => { const sp = mt.firstChild; if (sp && sp.scrollWidth > mt.clientWidth + 4) { mt.innerHTML = `<span>${esc(tr.t)}\u2003\u2003${esc(tr.t)}\u2003\u2003</span>`; mt.style.setProperty('--mqd', Math.max(8, tr.t.length / 3) + 's'); mt.classList.add('mq'); } });
 }
 $('#miniPlay').innerHTML = au.paused ? IC.play : IC.pause; document.body.classList.toggle('auPaused', au.paused);
 $('#miniPrev').disabled = qi <= 0 && !(au.currentTime > 5); $('#miniNext').disabled = qi >= Q.length - 1;
 updRadio();
 if (plSheet) drawPlayer();
 updTime();
}
/* v81: a track named only by its part number (ตอนที่ 25) shows which volume it is from */
const epOnly = tr => /^\s*(ตอนที่|ຕອນທີ|Part|Episode)\s*[\d๐-๙໐-໙]+\s*$/i.test(tr.t || '');
function drawPlayer() {
 const tr = Q[qi], s = plSheet; if (!tr || !s) return;
 const a = albumOf(tr.al) || { id: tr.al, t: '' };
 const left = sleepAt ? Math.max(1, Math.ceil((sleepAt - Date.now()) / 60000)) : 0, slOn = !!(left || sleepEnd);
 /* the main view keeps only cover, title, progress and the five controls; speed, timer, queue and share are small icons that open their own pop-ups */
 s.q('.pl').innerHTML = `<button class="ib plx" id="cC" aria-label="${esc(t('close'))}">${IC.down}</button><div class="cvwrap">${coverHTML(a)}</div><h3>${esc(tr.t)}</h3><p class="al">${esc(a.t)}${a.a ? ' · ' + esc(a.a) : ''}</p>
  <input type="range" id="sk" min="0" step="1" value="0"><div class="tm"><span id="tc">0:00</span><span id="td">0:00</span></div>
  <div class="ctl"><button class="ib" id="cP">${IC.prev}</button><button class="ib" id="cR">${IC.rew}</button><button class="ib big" id="cT">${au.paused ? IC.play : IC.pause}</button><button class="ib" id="cF">${IC.fwd}</button><button class="ib" id="cN">${IC.next}</button></div>
  <div class="ptools"><button id="cS" class="${rate !== 1 ? 'on' : ''}">${IC.gauge}<small>${rate}×</small></button><button id="cZ" class="${slOn ? 'on' : ''}">${IC.moon}<small>${left ? left + ' ' + esc(t('min')) : sleepEnd ? esc(t('endClip')) : esc(t('sleep'))}</small></button><button id="cQ">${IC.queue}<small>${esc(t('qList'))}</small></button><button id="cSh">${IC.share}<small>${esc(t('shareIt'))}</small></button></div>`;
 hydrate(s);
 s.q('#cSh').onclick = () => shareItem('tr', tr.id, tr.t);
 s.q('#cQ').onclick = queueSheet;
 s.q('#cS').onclick = speedSheet;
 s.q('#cZ').onclick = sleepSheet;
 const sk = s.q('#sk');
 sk.oninput = () => { sk._drag = true; s.q('#tc').textContent = fmtT(+sk.value); };
 sk.onchange = () => { au.currentTime = +sk.value; sk._drag = false; };
 s.q('#cT').onclick = () => au.paused ? au.play() : au.pause();
 s.q('#cP').onclick = () => au.currentTime > 5 ? (au.currentTime = 0) : nextT(-1);
 s.q('#cN').onclick = () => nextT(1);
 s.q('#cR').onclick = () => au.currentTime = Math.max(0, au.currentTime - 15);
 s.q('#cF').onclick = () => au.currentTime = Math.min(au.duration || 0, au.currentTime + 15);
 s.q('#cC').onclick = () => done(s);
 updTime();
}
/* a small pop-up list with one choice ticked */
function pickSheet(title, items, cur, onPick) {
 const s = sheet(`<h3 class="pkH">${esc(title)}</h3><div class="pick">${items.map(([v, l]) => `<button data-v="${esc(String(v))}" class="${String(v) === String(cur) ? 'on' : ''}"><span>${esc(l)}</span>${String(v) === String(cur) ? IC.done : ''}</button>`).join('')}</div>`);
 s.querySelectorAll('[data-v]').forEach(x => x.onclick = () => { done(s); onPick(x.dataset.v); });
}
function speedSheet() {
 pickSheet(t('speed'), [0.75, 1, 1.25, 1.5, 1.75, 2].map(r => [r, r + '×']), rate, v => { rate = +v; au.playbackRate = rate; LS.set('rate', rate); drawPlayer(); });
}
function sleepSheet() {
 const cur = sleepEnd ? 'end' : sleepAt ? 'set' : '0';
 pickSheet(t('sleep'), [['0', t('off')], ...[15, 30, 45, 60].map(m => [m, m + ' ' + t('min')]), ['end', t('endClip')]], cur, v => { sleepEnd = v === 'end'; sleepAt = (v === 'end' || v === '0') ? 0 : Date.now() + v * 60000; drawPlayer(); });
}
/* the queue: what plays next; tap a talk to play it */
function queueSheet() {
 if (!Q.length) return;
 const s = sheet(`<h3>${esc(t('qList'))}</h3><div class="qlist">${Q.map((x, i) => `<button class="trk ${i === qi ? 'on' : ''}" data-q="${i}"><span class="n">${i + 1}</span><span class="tt"><b>${esc(x.t)}</b><small>${esc((albumOf(x.al) || {}).t || '')}${pos[x.id] > 5 ? ' · ' + fmtT(pos[x.id]) : ''}</small></span>${i === qi ? `<span class="ic">${IC.play}</span>` : ''}</button>`).join('')}</div>`);
 s.querySelectorAll('[data-q]').forEach(x => x.onclick = () => { const i = +x.dataset.q; done(s); if (i === qi) { if (au.paused) au.play(); } else { qi = i; loadTrack(true); } });
 const on = s.querySelector('.trk.on'); if (on) setTimeout(() => on.scrollIntoView && on.scrollIntoView({ block: 'center' }), 60);
}
/* on opening the app, the last talk waits in the bar, paused, where it stopped */
function restoreLast() {
 if (Q.length) return;
 const l = LS.get('lastT', null), tr = l && C.tracks.find(x => x.id === l.id); if (!tr) return;
 const list = tracksOf(tr.al); Q = list.length ? list : [tr]; qi = Math.max(0, Q.findIndex(x => x.id === tr.id));
 loadTrack(false);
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
/* v83: contact links show as big buttons with the site's name (Facebook) instead of a bare address */
const LKN = [[/facebook\.com|fb\.(com|me)/i, 'Facebook'], [/wa\.me|whatsapp/i, 'WhatsApp'], [/line\.me/i, 'LINE'], [/youtube\.com|youtu\.be/i, 'YouTube'], [/tiktok\.com/i, 'TikTok'], [/t\.me|telegram/i, 'Telegram']];
function ctcHTML(c) {
 const urls = c.match(/https?:\/\/[^\s<]+/g) || [], rest = c.replace(/https?:\/\/[^\s<]+/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
 const nm = u => { const f = LKN.find(([r]) => r.test(u)); return f ? f[1] : hostOf(u); };
 return (rest ? `<div class="ctc">${linkify(rest)}</div>` : '') + urls.map(u => `<a class="btn pri ctb" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(nm(u))}</a>`).join('');
}
function linkify(x) { return esc(x).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`); }
function menuDrawer() {
 const m = C.menu, nw = [...m.news].sort((a, b) => (b.at || 0) - (a.at || 0))[0], up = calUpcoming(1)[0];
 const show = k => owner || k === 'news' || (k === 'contact' ? !!m.contact.trim() : m[k].length > 0);
 const it = (id, ic, k, sub) => `<button class="dr-it" data-m="${id}">${ic}<span><b>${esc(t(k))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`;
 const nsub = up && (!nw || (nw.at || 0) < Date.now() - 3 * DAYMS) ? evName(up) + ' · ' + relTxt(up.date) : nw ? nw.t : '';
 const items = [show('news') && it('news', IC.news, 'mNews', nsub), show('contact') && it('contact', IC.phone, 'mContactOnly'), show('groups') && it('groups', IC.chat, 'mGroupOnly'), owner && window.DW_API && it('stats', '<svg viewBox="0 0 24 24"><path d="M4 20h16v1.6H4zM5 11h3v7H5zM10.5 4h3v14h-3zM16 8h3v10h-3z"/></svg>', 'mStats'), it('set', IC.gear, 'settings', t('language') + ' · ' + t('fontSize') + ' · ' + t('mUpd'))].filter(Boolean);
 const ln = (LANGS.find(x => x[0] === lang) || LANGS[0])[1], td = dOf(todayISO());
 const s = sheet(`<div class="dr-hd"><div class="dr-logo"><img src="icons/logo.png" alt=""></div><b>${esc(appNm())}</b><div class="orn"><i></i>${IC.lotus}<i></i></div><small lang="${lang}" class="dtag">${TAGLINE[lang].map(x => `<span>${esc(x)}</span>`).join('')}</small>${owner ? `<span class="badge">${esc(t('owner'))}</span>` : ''}</div>
  ${items.join('')}<div class="dr-sep"></div>
  <div class="dcal" id="dCal">${calCardHTML(td.getFullYear(), td.getMonth())}</div>
  <div class="dr-ver">${esc(t('version'))} ${VER}</div>`, { drawer: true });
 s.onclick = e => {
  const c = e.target.closest('[data-day],[data-cn],[data-cy],[data-cmo]');
  if (c) { const d = c.dataset;
   if (d.day) return daySheet(d.day);
   if (d.cn) { const [y, mm] = d.cn.split('-').map(Number); s.q('#dCal').innerHTML = calCardHTML(y, mm); return; }
   if (d.cy) { done(s); return openCal('year', +d.cy); }
   if (d.cmo) { const [y, mm] = d.cmo.split('-').map(Number); done(s); return openCal('month', y, mm); }
  }
  const b = e.target.closest('[data-m]'); if (!b) return; const k = b.dataset.m;
  if (k === 'stats') { location.href = 'stats.html'; return; } /* v87: leave before closing the menu: its step back in history cancelled the page load */
  done(s);
  if (k === 'news') newsSheet(); else if (k === 'chat') openChat(); else if (k === 'groups' || k === 'contact') linksSheet(k); else if (k === 'set') settingsSheet(); else if (k === 'lang') langSheet(); else checkUpd();
 };
}

/* chat room: viewers write to the owner, the owner replies (Google Apps Script web app in the owner's account) */
const chatUrl = () => (C.chat && C.chat.url) || '';
const CHATRE = /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]{20,}\/exec$/;
function rndHex(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => x.toString(16).padStart(2, '0')).join(''); }
function chatCid() { let c = LS.get('cid', ''); if (!/^[a-z0-9]{16,40}$/.test(c)) { c = rndHex(12); LS.set('cid', c); } return c; }
async function chatCall(body, url = chatUrl()) {
 const r = await fetch(url, { method: 'POST', cache: 'no-store', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
 if (!r.ok) throw new Error('http ' + r.status); return r.json();
}
const chatK = () => LS.get('chatK', '');
function chatTime(ts) { const d = new Date(ts), n = new Date(); return (d.toDateString() === n.toDateString() ? '' : d.toLocaleDateString(LOC(), { day: 'numeric', month: 'short' }) + ' ') + d.toLocaleTimeString(LOC(), { hour: '2-digit', minute: '2-digit' }); }
function chatMsgs(list, mine) {
 if (!list.length) return `<div class="empty" style="padding-top:30px">${esc(t('chatEmpty'))}</div>`;
 return list.map(m => `<div class="msg ${m.f === mine ? 'me' : 'them'}">${m.f === 'o' && mine !== 'o' ? `<i>${esc(t('ownerName'))}</i>` : ''}${esc(m.x)}<small>${esc(chatTime(m.t))}</small></div>`).join('');
}
function chatShell(title, extra = '') {
 const pg = document.createElement('div'); pg.className = 'page chatpg'; document.body.appendChild(pg); pushH({ pg: 1 });
 const it = { close: () => { clearInterval(pg._t); pg.remove(); } }; stack.push(it);
 pg.innerHTML = `<header><button class="ib" data-x="1">${IC.back}</button><h1>${esc(title)}</h1>${extra}</header><div class="cb"></div>`;
 pg.querySelector('[data-x]').onclick = () => history.back();
 return pg;
}
function chatComposer(pg, onSend, withName) {
 const c = document.createElement('form'); c.className = 'ccomp';
 c.innerHTML = `${withName ? `<input class="cname" maxlength="40" placeholder="${esc(t('yourName'))}" value="${esc(LS.get('cname', ''))}">` : ''}<input class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="crow"><textarea rows="1" maxlength="600" placeholder="${esc(t('chatPh'))}"></textarea><button class="csend" aria-label="${esc(t('send'))}">${IC.send}</button></div>`;
 pg.appendChild(c);
 const ta = c.querySelector('textarea'); ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; };
 c.onsubmit = async e => {
  e.preventDefault(); const x = ta.value.trim(); if (!x || c._busy) return;
  const nmI = c.querySelector('.cname'); if (nmI) LS.set('cname', nmI.value.trim());
  c._busy = true; c.classList.add('busy');
  try { const r = await onSend(x, nmI ? nmI.value.trim() : '', c.querySelector('.hp').value); if (r && r.ok) { ta.value = ''; ta.oninput(); } else toast(t(r && r.err === 'slow' ? 'chatSlow' : 'chatErr'), 3500); }
  catch (er) { toast(t('chatErr'), 3500); }
  c._busy = false; c.classList.remove('busy');
 };
 ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) c.requestSubmit ? c.requestSubmit() : c.onsubmit(new Event('submit')); };
 return c;
}
function chatThread(cid, title, asOwner) {
 const pg = chatShell(title, asOwner ? `<button class="ib" data-del="1" aria-label="${esc(t('delThread'))}">${IC.del}</button>` : '');
 const cb = pg.querySelector('.cb'); let n = -1;
 if (!asOwner) cb.insertAdjacentHTML('beforebegin', `<div class="cpriv">${esc(t('chatPriv'))}</div>`);
 const load = async () => {
  try {
   const r = await chatCall({ a: 'list', cid, k: asOwner ? chatK() : undefined });
   if (!r.ok) throw new Error(r.err);
   const msgs = r.msgs || [];
   if (msgs.length !== n) { const atEnd = cb.scrollTop + cb.clientHeight >= cb.scrollHeight - 40 || n < 0; n = msgs.length; cb.innerHTML = chatMsgs(msgs, asOwner ? 'o' : 'v'); if (atEnd) cb.scrollTop = cb.scrollHeight; }
   const last = msgs[msgs.length - 1]; if (last) { if (asOwner) { const rd = LS.get('chatRead', {}); rd[cid] = last.t; LS.set('chatRead', rd); } else LS.set('chatSeen', last.t); }
  } catch (e) { if (n < 0) cb.innerHTML = `<div class="empty">${esc(t('chatLoadErr'))}</div>`; }
 };
 chatComposer(pg, async (x, name, hp) => { const r = await chatCall({ a: 'send', cid, text: x, name, hp, k: asOwner ? chatK() : undefined }); if (r.ok) await load(); return r; }, !asOwner);
 const dl = pg.querySelector('[data-del]');
 if (dl) dl.onclick = async () => { if (!confirmDel(title)) return; busy(t('loading')); try { await chatCall({ a: 'del', cid, k: chatK() }); } catch (e) {} busy(false); history.back(); const ib = $('#chatInbox'); if (ib) ib._load(); };
 load(); pg._t = setInterval(() => { if (!document.hidden) load(); }, 8000);
 return pg;
}
function chatInbox() {
 const pg = chatShell(t('inbox'), `<button class="ib" data-set="1" aria-label="${esc(t('chatSet'))}">${IC.edit}</button>`); pg.id = 'chatInbox';
 const cb = pg.querySelector('.cb');
 pg.querySelector('[data-set]').onclick = () => chatSettings();
 pg._load = async () => {
  if (!chatK()) { cb.innerHTML = `<div class="empty">${esc(t('chatNoKey'))}</div>`; return; }
  try {
   const r = await chatCall({ a: 'inbox', k: chatK() });
   if (!r.ok) { cb.innerHTML = `<div class="empty">${esc(t(r.err === 'key' ? 'chatNoKey' : 'chatLoadErr'))}</div>`; return; }
   const rd = LS.get('chatRead', {});
   cb.innerHTML = r.threads.length ? r.threads.map(h => { const nmx = h.name || t('guest') + ' ' + h.cid.slice(0, 4).toUpperCase(), un = h.last.f === 'v' && h.last.t > (rd[h.cid] || 0);
    return `<button class="row cth" data-c="${esc(h.cid)}" data-n="${esc(nmx)}"><span class="ic">${IC.msg}</span><span class="tt"><b>${esc(nmx)}</b><small>${h.last.f === 'o' ? '↩ ' : ''}${esc(h.last.x)}</small></span><span class="ctm">${esc(chatTime(h.last.t))}${un ? '<i class="cdot"></i>' : ''}</span></button>`; }).join('')
    : `<div class="empty" style="padding-top:30px">${esc(t('noThreads'))}</div>`;
  } catch (e) { cb.innerHTML = `<div class="empty">${esc(t('chatLoadErr'))}</div>`; }
 };
 cb.onclick = e => { const b = e.target.closest('[data-c]'); if (b) chatThread(b.dataset.c, b.dataset.n, true); };
 pg._load(); pg._t = setInterval(() => { if (!document.hidden && !$('.chatpg:not(#chatInbox)')) pg._load(); }, 15000);
}
function openChat() {
 if (owner) { if (!chatUrl() || !chatK()) return chatSettings(); return chatInbox(); }
 if (!chatUrl()) return toast(t('chatOff'), 3000);
 chatThread(chatCid(), t('mChat'), false);
}
function chatSettings() {
 const s = sheet(`<h2>${esc(t('chatSet'))}</h2>
  <div class="note" style="margin-bottom:6px"><b>${esc(t('chatHow'))}</b></div>
  <ol class="csteps"><li>${esc(t('chatS1'))}</li><li>${esc(t('chatS2'))}</li><li>${esc(t('chatS3'))}</li><li>${esc(t('chatS4'))}</li></ol>
  <button class="btn" id="cpC">${esc(t('copyCode'))}</button>
  <textarea id="cCode" readonly rows="3" style="margin-top:8px;font-size:12px;font-family:monospace"></textarea>
  <div class="fld"><label>${esc(t('chatUrl'))}</label><input id="cU" type="url" inputmode="url" value="${esc(chatUrl())}"></div>
  <div class="fld"><label>${esc(t('chatKey'))}</label><input id="cK" autocomplete="off" value="${esc(chatK())}"><div class="note">${esc(t('chatKeyNote'))}</div></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 let code = '';
 fetch('tools/chat-backend.gs', { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(x => { code = x; s.q('#cCode').value = x; }).catch(() => {});
 s.q('#cpC').onclick = async () => { const ta = s.q('#cCode'); try { await navigator.clipboard.writeText(code || ta.value); toast(t('copied')); } catch (e) { ta.focus(); ta.select(); try { document.execCommand('copy'); toast(t('copied')); } catch (e2) {} } };
 s.q('#cx').onclick = () => done(s);
 s.q('#ok').onclick = async () => {
  const url = s.q('#cU').value.trim(); let key = s.q('#cK').value.trim();
  if (!CHATRE.test(url)) { alert(t('chatBadUrl')); return; }
  busy(t('loading'));
  try {
   const pg = await chatCall({ a: 'ping' }, url);
   if (!pg || !pg.ok) throw new Error('ping');
   if (!pg.claimed && key.length < 32) key = rndHex(24);
   const cl = await chatCall({ a: 'claim', k: key }, url);
   busy(false);
   if (!cl.ok) { alert(t('chatTaken')); return; }
  } catch (e) { busy(false); alert(t('chatNoReach')); return; }
  LS.set('chatK', key); done(s);
  if (url !== chatUrl()) await save(c => { c.chat = Object.assign({}, c.chat, { url }); }, 'chat room link');
  toast(t('chatOn'), 3000);
  const ib = $('#chatInbox'); if (ib) ib._load(); else chatInbox();
 };
}
function addBtn(k) { return owner ? `<button class="btn pri" id="mAdd">${IC.add} ${esc(t(k))}</button>` : ''; }
function moreBtn(kind, id) { return owner ? `<button class="ib" data-mm="${kind}:${id}" aria-label="more">${IC.more}</button>` : ''; }
function wireList(s, kind) {
 s.q('#cC').onclick = () => done(s);
 const a = s.q('#mAdd'); if (a) a.onclick = () => { done(s); itemForm(kind); };
 s.addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (!b) return; e.preventDefault(); const [k, id] = b.dataset.mm.split(':'); done(s); itemMenu(k, id); });
}
/* daily reminder (holy days, special days, new news). Android with the app on the home screen: the phone wakes the app about once a day.
   Elsewhere: the reminder shows when the app is opened that day. A true push to every phone at a set hour needs a push server. */
const DAILY = 'dw-daily';
const dailyOn = () => LS.get('daily', 0) === 1 && 'Notification' in window && Notification.permission === 'granted';
function dayLine(iso) {
 const a = dayItems(iso), b = dayItems(isoN(dnum(iso) + 1)), p = [];
 if (a.length) p.push(t('today') + ': ' + a.map(evName).join(' · '));
 if (b.length) p.push(t('tomorrow') + ': ' + b.map(evName).join(' · '));
 return p.join('\n');
}
async function dailySync(off) {
 if (!('caches' in window)) return;
 const c = await caches.open(DAILY); let old = {}; try { const r = await c.match('daily.json'); if (r) old = await r.json(); } catch (e) {}
 const days = {}, s0 = dnum(todayISO()); for (let i = 0; i < 40; i++) { const iso = isoN(s0 + i), l = dayLine(iso); if (l) days[iso] = l; }
 const seen = Math.max(old.seen || 0, ...C.menu.news.map(n => n.at || 0));
 await c.put('daily.json', new Response(JSON.stringify({ off: !!off, title: appNm(), newsW: t('newsNew'), days, seen, last: old.last || '' }), { headers: { 'content-type': 'application/json' } }));
}
async function dailyToggle() {
 if (dailyOn()) {
  LS.set('daily', 0); try { await dailySync(true); const reg = await navigator.serviceWorker.ready; if (reg.periodicSync) await reg.periodicSync.unregister(DAILY); } catch (e) {}
  return;
 }
 if (!('Notification' in window) || !('serviceWorker' in navigator)) { alert(t('dailyNo')); return; }
 let p = Notification.permission; if (p === 'default') { try { p = await Notification.requestPermission(); } catch (e) {} }
 if (p !== 'granted') { alert(t('dailyDen')); return; }
 LS.set('daily', 1); let bg = false;
 try {
  await dailySync(false); const reg = await navigator.serviceWorker.ready;
  if (reg.periodicSync) { let ok = true; try { const st = await navigator.permissions.query({ name: 'periodic-background-sync' }); ok = st.state === 'granted'; } catch (e) {} if (ok) { await reg.periodicSync.register(DAILY, { minInterval: 12 * 3600 * 1000 }); bg = true; } }
  await reg.showNotification(appNm(), { body: dayLine(todayISO()) || t('dailyTest'), tag: DAILY, icon: 'icons/app-192.png', badge: 'icons/app-favicon-64.png', data: { u: './#news' } });
 } catch (e) { console.warn(e); }
 toast(t(bg ? 'dailyBg' : 'dailyFg'), 5000);
}
function newsSheet() {
 const ns = [...C.menu.news].sort((a, b) => (b.at || 0) - (a.at || 0)), np = nextPhra();
 const ce = [...calUpcoming(4), ...(np ? [{ key: 'phra-' + np, type: 'phra', date: np }] : [])].sort((a, b) => a.date.localeCompare(b.date));
 const s = sheet(`<h2>${esc(t('mNews'))}</h2>
  ${dailyNewsHTML(todayISO(), true)}
  <button class="row" id="nD"><span class="ic">${IC.bell}</span><span class="tt"><b>${esc(t('dailyT'))}</b><small>${esc(t('dailyS'))}</small></span><span class="badge ${dailyOn() ? '' : 'off'}">${esc(t(dailyOn() ? 'dailyOn' : 'dailyOff'))}</span></button>
  ${ce.length ? `<div class="secT">${esc(t('fromCal'))}</div><div class="cevs">${ce.map(evRow).join('')}</div><button class="btn" id="nOC">${IC.cal} ${esc(t('openCal'))}</button>` : ''}
  ${ns.length || owner ? `<div class="secT">${esc(t('mNews'))}</div>` : ''}
  ${ns.map(n => `<div class="nw"><div class="nwh"><div class="tt"><b>${esc(n.t)}</b><small>${esc(fmtD(new Date(n.at || Date.now()).toISOString().slice(0, 10)))}</small></div>${moreBtn('news', n.id)}</div>${n.b ? `<p>${linkify(n.b)}</p>` : ''}</div>`).join('')}
  ${addBtn('addNews')}
  <div class="secT">${esc(t('dnEarlier'))}</div>${[1, 2].map(k => dailyNewsHTML(isoN(dnum(todayISO()) - k), false)).join('')}
  <button class="btn" id="cC">${esc(t('close'))}</button>`);
 wireList(s, 'news');
 s.addEventListener('click', e => { const d = e.target.closest('[data-day]'); if (d) daySheet(d.dataset.day); });
 const oc = s.q('#nOC'); if (oc) oc.onclick = () => { done(s); openCal('month'); };
 s.q('#nD').onclick = async () => { await dailyToggle(); const b = s.q('#nD .badge'); b.textContent = t(dailyOn() ? 'dailyOn' : 'dailyOff'); b.classList.toggle('off', !dailyOn()); };
}
// contact and groups are two separate pages
function linksSheet(kind) {
 if (kind === 'contact') {
  const c = C.menu.contact.trim();
  const s = sheet(`<h2>${esc(t('mContactOnly'))}</h2>${c ? `${ctcHTML(c)}` : `<div class="note">${esc(t('noContact'))}</div>`}
   ${owner ? `<button class="btn" id="cE">${IC.edit} ${esc(t('editContact'))}</button>` : ''}<button class="btn" id="cC">${esc(t('close'))}</button>`);
  s.q('#cC').onclick = () => done(s);
  const e = s.q('#cE'); if (e) e.onclick = () => { done(s); contactEdit(); };
  return;
 }
 kind = 'groups';
 const ls = C.menu[kind].filter(x => okUrl(x.u)), ic = IC.chat;
 const s = sheet(`<h2>${esc(t('mGroupOnly'))}</h2>
  ${!ls.length ? `<div class="note">${esc(t('noLinks'))}</div>` : ''}
  ${ls.map(x => `<div class="lkr"><a class="row" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer"><span class="ic">${ic}</span><span class="tt"><b>${esc(x.t)}</b><small>${esc(hostOf(x.u))}</small></span><span class="chev">${IC.chev}</span></a>${moreBtn(kind, x.id)}</div>`).join('')}
  ${addBtn('addLink')}<button class="btn" id="cC">${esc(t('close'))}</button>`);
 wireList(s, kind);
}
function contactSheet() { linksSheet('contact'); }
function contactEdit() {
 if (!owner) return;
 {
  const f = sheet(`<h2>${esc(t('editContact'))}</h2><div class="fld"><textarea id="cT" placeholder="${esc(t('contactHint'))}">${esc(C.menu.contact)}</textarea></div>
   <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
  f.q('#cx').onclick = () => done(f);
  f.q('#ok').onclick = async () => { const v = f.q('#cT').value.trim(); done(f); const ok = await save(c => { c.menu.contact = v; }, 'contact info'); if (ok) linksSheet('contact'); };
 }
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
async function settingsSheet(showKey) {
 if (showKey !== true) showKey = false;
 let used = 0; try { for (const k of DL) { const b = await fget(k); if (b) used += b.size; } } catch (e) {}
 const steps = KEYSTEPS[lang].map(x => '<li>' + x.replace('REPO', esc(R.r)) + '</li>').join('');
 const s = sheet(`<h2>${esc(t('settings'))}</h2>
  <div class="fld"><label>${esc(t('language'))}</label><div class="seg" id="sL">${LANGS.map(([k, n]) => `<button data-l="${k}">${n}</button>`).join('')}</div></div>
  <div class="fld"><label>${esc(t('fontSize'))}</label><div class="seg tzs" id="sZ">${[0, 1, 2].map(z => `<button data-z="${z}" class="z${z}">${esc(t('tz' + z))}</button>`).join('')}</div></div>
  <button class="btn" id="sU">${IC.sync} ${esc(t('mUpd'))}</button>
  <div class="fld"><label>${esc(t('storage'))}</label><div>${esc(pl(dlCount(), 'items'))} · ${fmtMB(used)}</div>${DL.size ? `<button class="btn red" id="sC">${esc(t('clearDl'))}</button>` : ''}</div>
  ${navigator.share ? `<button class="btn" id="sS">${IC.share} ${esc(t('share'))}</button>` : ''}
  ${owner || showKey ? `<div class="secT">${esc(t('ownerMode'))}</div>` : ''}
  ${owner ? `<div class="fld"><label>${esc(t('appName'))}</label><input id="aL" placeholder="${esc(t('nameLo'))}" value="${esc(C.app.name.lo || '')}" style="margin-bottom:8px"><input id="aT" placeholder="${esc(t('nameTh'))}" value="${esc(C.app.name.th || '')}"><button class="btn" id="aS">${esc(t('save'))}</button></div>
     <button class="btn red" id="oOff">${esc(t('ownerOff'))}</button>`
   : `<div class="fld"><label>${esc(t('ownerKey'))}</label><input id="oK" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_..."><button class="btn pri" id="oIn">${esc(t('ownerIn'))}</button><div class="note">${esc(t('keyNote'))}</div></div>
     <details><summary style="color:var(--tx2)">${esc(t('keySteps'))}</summary><ol class="steps">${steps}</ol></details>`.repeat(showKey ? 1 : 0)}
  <div class="note" style="margin-top:18px">${esc(t('version'))} ${VER}</div>
  <button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.querySelectorAll('#sL button').forEach(b => { b.classList.toggle('on', b.dataset.l === lang); b.onclick = () => { lang = b.dataset.l; LS.set('lang', lang); done(s); render(); settingsSheet(showKey); }; });
 s.querySelectorAll('#sZ button').forEach(b => { b.classList.toggle('on', +b.dataset.z === LS.get('tsz', 0)); b.onclick = () => { setTsz(+b.dataset.z); s.querySelectorAll('#sZ button').forEach(x => x.classList.toggle('on', x === b)); }; });
 s.q('#sU').onclick = () => { done(s); checkUpd(); };
 const sC = s.q('#sC'); if (sC) sC.onclick = async () => { if (!confirmDel(t('clearDl'))) return; for (const k of [...DL]) await undownload(k); done(s); render(); };
 const sS = s.q('#sS'); if (sS) sS.onclick = () => navigator.share({ title: appNm(), url: location.href.split('#')[0] }).catch(() => {});
 s.q('#cC').onclick = () => done(s);
 if (owner) {
  s.q('#aS').onclick = async () => { const lo = s.q('#aL').value.trim(), th = s.q('#aT').value.trim(); if (!lo && !th) return; done(s); await save(c => { c.app.name = { lo: lo || th, th: th || lo }; }, 'app name'); };
  s.q('#oOff').onclick = () => { tok = ''; owner = false; LS.del('tok'); done(s); render(); };
 } else if (showKey) {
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
qa('nav button').forEach(b => b.onclick = () => goTab(b.dataset.tab));
$('#hBody').onclick = homeClick;
$('#hq').oninput = rHome;
const hGo = () => { const i = $('#hq'); if (!i.value.trim()) { i.focus(); return; } rHome(); i.blur(); window.scrollTo(0, 0); };
$('#hGo').onclick = hGo; $('#hq').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); hGo(); } };
$('#donTop').innerHTML = IC.donbox + `<span id="donTopLbl" lang="${lang}">${esc(DANA[lang])}</span>`; $('#donTop').onclick = () => donIntent(); if (PLAY) { $('#donTop').classList.add('play'); $('#donTop').setAttribute('aria-hidden', 'true'); $('#donTop').tabIndex = -1; }
/* the owner holds the logo for 2 seconds to see the owner-key box; everyone else never sees it */
{ const br = $('#hd .brand'); let lt = 0; const stop = () => { clearTimeout(lt); lt = 0; };
  if (br) { br.addEventListener('contextmenu', e => e.preventDefault());
   br.addEventListener('pointerdown', () => { stop(); lt = setTimeout(() => { lt = 0; try { navigator.vibrate && navigator.vibrate(40); } catch (e) {} settingsSheet(true); }, 2000); });
   ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => br.addEventListener(k, stop)); } }
$('#donBtn').innerHTML = IC.donbox + `<span id="donLbl" lang="${lang}">${esc(DANA[lang])}</span>`; $('#donBtn').onclick = () => donIntent();
$('#menuBtn').onclick = menuDrawer;
addEventListener('storage', e => { if (e.key !== 'dw.lang') return; const v = LS.get('lang', lang); if (BLANG.includes(v) && v !== lang) { lang = v; render(); const f = $('#smFrame'); if (f && !f.classList.contains('hide')) qa('nav button').forEach(b => b.classList.remove('on')); } });
function langSheet() {
 const s = sheet(`<h2>${esc(t('chooseLang'))}</h2><div class="langs">${LANGS.map(([k, n]) => `<button class="lrow ${k === lang ? 'on' : ''}" data-l="${k}"><span>${n}</span><span class="tick">${k === lang ? '✓' : ''}</span></button>`).join('')}</div>`);
 s.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { lang = b.dataset.l; LS.set('lang', lang); done(s); render(); });
}
/* ---------- Buddhist calendar (Lao lunar calendar) ----------
   Lunar months come from the traditional Lao/Thai lunisolar rules (computed with pythaidate), checked against
   official Lao dates for 2026–2027. Important days follow Lao practice (Khao Phansa on the 8th full moon).
   The owner can move, edit, hide or add any important day; text and sutta apply to every year. */
const LUNAR = { base: '2024-12-01', m: [1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,88,9,10,11,12,1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,88,9,10,11,12,1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,88,9,10,11,12,1], n: '9090900090909090909009090909090909090909090909090909090900909090909000909090909090090909' };
const DAYMS = 864e5;
const isoOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dOf = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dnum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAYMS); };
const isoN = n => new Date(n * DAYMS).toISOString().slice(0, 10);
const todayISO = () => isoOf(new Date());
const LM = (() => { let s = dnum(LUNAR.base); return LUNAR.m.map((m, i) => { const len = LUNAR.n[i] === '9' ? 29 : 30, r = { m, s, len }; s += len; return r; }); })();
const LMIN = LM[0].s, LMAX = LM[LM.length - 1].s + LM[LM.length - 1].len;
const CAL_Y0 = 2025, CAL_Y1 = 2031;
function lunarOf(iso) {
 const n = dnum(iso); if (n < LMIN || n >= LMAX) return null;
 let lo = 0, hi = LM.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (LM[mid].s <= n) lo = mid; else hi = mid - 1; }
 const x = LM[lo], day = n - x.s + 1, wax = day <= 15;
 return { m: x.m, day, wax, k: wax ? day : day - 15, len: x.len, phra: day === 8 || day === 15 || day === 23 || day === x.len };
}
const GM = {
 lo: ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'],
 th: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
 en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
const WD = { lo: ['ວັນອາທິດ', 'ວັນຈັນ', 'ວັນອັງຄານ', 'ວັນພຸດ', 'ວັນພະຫັດ', 'ວັນສຸກ', 'ວັນເສົາ'], th: ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const WS = { lo: ['ຈັນ', 'ອັງຄານ', 'ພຸດ', 'ພະຫັດ', 'ສຸກ', 'ເສົາ', 'ທິດ'], th: ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };
const ANIMAL = { lo: ['ຊວດ', 'ສະຫຼູ', 'ຂານ', 'ເຖາະ', 'ມະໂລງ', 'ມະເສງ', 'ມະເມຍ', 'ມະແມ', 'ວອກ', 'ລະກາ', 'ຈໍ', 'ກຸນ'], th: ['ชวด', 'ฉลู', 'ขาล', 'เถาะ', 'มะโรง', 'มะเส็ง', 'มะเมีย', 'มะแม', 'วอก', 'ระกา', 'จอ', 'กุน'], en: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'] };
// the animal year turns at Lao New Year (14 April)
function animalOf(iso) { const [y, m, d] = iso.split('-').map(Number); const yy = (m < 4 || (m === 4 && d < 14)) ? y - 1 : y; return ANIMAL[lang][((yy - 2020) % 12 + 12) % 12]; }
const yearTxt = iso => lang === 'en' ? 'Year of the ' + animalOf(iso) : (lang === 'th' ? 'ปี' : 'ປີ') + animalOf(iso);
function lunarParts(l, iso) {
 if (!l) return ['', ''];
 const mo = l.m === 88 ? (lang === 'th' ? '8 หลัง' : lang === 'en' ? '8 (second)' : '8 ຫຼັງ') : String(l.m);
 if (lang === 'th') return [(l.wax ? 'ขึ้น ' : 'แรม ') + l.k + ' ค่ำ', 'เดือน ' + mo + (iso ? ' ' + yearTxt(iso) : '')];
 if (lang === 'en') return [(l.wax ? 'Waxing moon, day ' : 'Waning moon, day ') + l.k, 'Lunar month ' + mo + (iso ? ' · ' + yearTxt(iso) : '')];
 return [(l.wax ? 'ຂຶ້ນ ' : 'ແຮມ ') + l.k + ' ຄ່ຳ', 'ເດືອນ ' + mo + (iso ? ' ' + yearTxt(iso) : '')];
}
const lunarTxt = (l, iso) => lunarParts(l, iso).filter(Boolean).join(' ');
const monthTitle = (Y, M) => `${GM[lang][M]} ${Y} | ${Y + 543}`;
function relTxt(iso) {
 const n = dnum(iso) - dnum(todayISO());
 if (n === 0) return t('today'); if (n === 1) return t('tomorrow'); if (n === -1) return t('yesterday');
 return (n > 0 ? t('inDays') : t('daysAgo')).replace('{n}', Math.abs(n));
}
/* the days themselves: default text (owner can change it), the lunar rule, and the related sutta */
const L3 = (lo, th, en) => ({ lo, th, en });
const W_BUCHA = L3('ເຊົ້າ: ຕັກບາດ ຟັງທັມ · ແລງ: ວຽນທຽນ 3 ຮອບ', 'เช้า: ตักบาตร ฟังธรรม · ค่ำ: เวียนเทียน 3 รอบ', 'Morning: alms and a Dhamma talk · Evening: candle procession three times around the temple');
const CT = {
 phra: { name: L3('ວັນພຣະ', 'วันพระ', 'Uposatha day'),
  info: L3('ວັນສິນ ມີເດືອນລະ 4 ເທື່ອ: ຂຶ້ນ 8 ຄ່ຳ, ຂຶ້ນ 15 ຄ່ຳ, ແຮມ 8 ຄ່ຳ ແລະ ແຮມ 14 ຫຼື 15 ຄ່ຳ (ທ້າຍເດືອນ). ຊາວພຸດໄປວັດ ຕັກບາດ ຮັກສາສິນ 5 ຫຼື ສິນ 8 ຟັງທັມ ແລະ ພາວະນາ.',
   'วันพระมีเดือนละ 4 ครั้ง คือ ขึ้น 8 ค่ำ ขึ้น 15 ค่ำ แรม 8 ค่ำ และแรม 14 หรือ 15 ค่ำ (สิ้นเดือน) ชาวพุทธไปวัด ตักบาตร รักษาศีล 5 หรือศีล 8 ฟังธรรม และเจริญภาวนา',
   'The Uposatha comes four times each lunar month: the 8th and 15th days of the waxing moon, the 8th day of the waning moon and the last day of the month. Buddhists go to the temple, give alms, keep the five or eight precepts, listen to the Dhamma and meditate.'),
  when: L3('ເຊົ້າ: ຕັກບາດ ຮັບສິນ · ກາງເວັນ: ຟັງທັມ · ແລງ: ສູດມົນ ພາວະນາ', 'เช้า: ตักบาตร รับศีล · กลางวัน: ฟังธรรม · เย็น: สวดมนต์ เจริญภาวนา', 'Morning: alms and precepts · Day: Dhamma talk · Evening: chanting and meditation'),
  sn: L3('ອຸໂປສະຖະສູດ', 'อุโปสถสูตร', 'Uposatha Sutta'), ref: 'AN 3.70' },
 newyear: { name: L3('ບຸນປີໃໝ່ລາວ', 'ปีใหม่ลาว (สงกรานต์)', 'Lao New Year (Pi Mai)'),
  info: L3('ບຸນປີໃໝ່ລາວ ຫຼື ບຸນສົງການ ປົກກະຕິວັນທີ 14–16 ເມສາ (ລັດຖະບານປະກາດວັນພັກແຕ່ລະປີ). ສົງນ້ຳພຣະພຸດທະຮູບ ແລະ ພຣະສົງ, ຢາດນ້ຳຂໍພອນຜູ້ໃຫຍ່, ກໍ່ພຣະທາດຊາຍ ແລະ ປ່ອຍສັດ ເພື່ອຄວາມເປັນສິລິມົງຄຸນ.',
   'ปีใหม่ลาวหรือบุญสงกรานต์ ปกติวันที่ 14–16 เมษายน (รัฐบาลลาวประกาศวันหยุดแต่ละปี) สรงน้ำพระพุทธรูปและพระสงฆ์ รดน้ำขอพรผู้ใหญ่ ก่อเจดีย์ทราย และปล่อยสัตว์เพื่อความเป็นสิริมงคล',
   'Lao New Year (Boun Songkan), usually 14–16 April (the government announces the holidays each year). People bathe Buddha images and monks, pour water to ask elders\' blessings, build sand stupas and release animals for good fortune.'),
  when: L3('14–16 ເມສາ · ເຊົ້າ: ຕັກບາດ ສົງນ້ຳພຣະ', '14–16 เมษายน · เช้า: ตักบาตร สรงน้ำพระ', '14–16 April · Morning: alms, bathing Buddha images'),
  sn: L3('ມົງຄະລະສູດ', 'มงคลสูตร', 'Maṅgala Sutta'), ref: 'Khp 5; Snp 2.4' },
 makha: { name: L3('ວັນມາຂະບູຊາ', 'วันมาฆบูชา', 'Makha Bucha'),
  info: L3('ວັນເພັງເດືອນ 3 (ປີທີ່ມີເດືອນ 8 ສອງຫົນ ເລື່ອນເປັນເດືອນ 4). ລະນຶກເຖິງວັນທີ່ພຣະອໍລະຫັນ 1.250 ອົງ ມາປະຊຸມກັນເອງໂດຍບໍ່ໄດ້ນັດໝາຍ ແລະ ພຣະພຸດທະເຈົ້າສະແດງໂອວາດປາຕິໂມກ ເຊິ່ງເປັນຫົວໃຈຂອງພຣະພຸດທະສາສະໜາ: ບໍ່ເຮັດບາບທັງປວງ, ເຮັດກຸສົນໃຫ້ພ້ອມ, ຊຳລະຈິດໃຈໃຫ້ຜ່ອງໃສ.',
   'วันเพ็ญเดือน 3 (ปีที่มีเดือน 8 สองหน เลื่อนเป็นเดือน 4) ระลึกถึงวันที่พระอรหันต์ 1,250 รูปมาประชุมกันโดยมิได้นัดหมาย และพระพุทธเจ้าทรงแสดงโอวาทปาติโมกข์ หัวใจของพระพุทธศาสนา คือ ไม่ทำบาปทั้งปวง ทำกุศลให้ถึงพร้อม ทำใจให้ผ่องใส',
   'Full moon of the 3rd lunar month (the 4th in years with a second 8th month). It recalls the day 1,250 arahants gathered without being called and the Buddha gave the Ovāda Pātimokkha, the heart of the teaching: avoid all evil, cultivate good, purify the mind.'),
  when: W_BUCHA, sn: L3('ໂອວາດປາຕິໂມກ (ມະຫາປະທານະສູດ)', 'โอวาทปาติโมกข์ (มหาปทานสูตร)', 'Ovāda Pātimokkha (Mahāpadāna Sutta)'), ref: 'DN 14; Dhp 183–185' },
 visakha: { name: L3('ວັນວິສາຂະບູຊາ', 'วันวิสาขบูชา', 'Visakha Bucha (Vesak)'),
  info: L3('ວັນເພັງເດືອນ 6 (ປີທີ່ມີເດືອນ 8 ສອງຫົນ ເລື່ອນເປັນເດືອນ 7). ລະນຶກເຖິງ 3 ເຫດການທີ່ເກີດໃນວັນດຽວກັນ: ພຣະພຸດທະເຈົ້າປະສູດ, ຕັດສະຣູ້ ແລະ ເຂົ້າປະຣິນິບພານ. ອົງການສະຫະປະຊາຊາດ ຮັບຮອງເປັນວັນສຳຄັນສາກົນ.',
   'วันเพ็ญเดือน 6 (ปีที่มีเดือน 8 สองหน เลื่อนเป็นเดือน 7) ระลึกถึง 3 เหตุการณ์ที่ตรงกันในวันเดียว คือ พระพุทธเจ้าประสูติ ตรัสรู้ และปรินิพพาน องค์การสหประชาชาติรับรองเป็นวันสำคัญสากล',
   'Full moon of the 6th lunar month (the 7th in years with a second 8th month). It marks three events on the same day: the Buddha\'s birth, enlightenment and passing into parinibbāna. The United Nations recognises it as an international day.'),
  when: W_BUCHA, sn: L3('ມະຫາປະຣິນິບພານະສູດ', 'มหาปรินิพพานสูตร', 'Mahāparinibbāna Sutta'), ref: 'DN 16' },
 atthami: { name: L3('ວັນອັດຖະມີບູຊາ', 'วันอัฏฐมีบูชา', 'Atthami Bucha'),
  info: L3('ແຮມ 8 ຄ່ຳ, 8 ມື້ຫຼັງວັນວິສາຂະບູຊາ. ລະນຶກເຖິງວັນຖວາຍພຣະເພີງພຣະສະລີຣະຂອງພຣະພຸດທະເຈົ້າ ທີ່ເມືອງກຸສິນາຣາ.',
   'แรม 8 ค่ำ หลังวันวิสาขบูชา 8 วัน ระลึกถึงวันถวายพระเพลิงพระพุทธสรีระ ที่เมืองกุสินารา',
   'The 8th day of the waning moon, eight days after Visakha Bucha. It recalls the cremation of the Buddha\'s body at Kusinārā.'),
  when: L3('ແລງ: ສູດມົນ ວຽນທຽນ', 'ค่ำ: สวดมนต์ เวียนเทียน', 'Evening: chanting and candle procession'),
  sn: L3('ມະຫາປະຣິນິບພານະສູດ (ຕອນຖວາຍພຣະເພີງ)', 'มหาปรินิพพานสูตร (ตอนถวายพระเพลิง)', 'Mahāparinibbāna Sutta (the cremation)'), ref: 'DN 16' },
 asalha: { name: L3('ວັນອາສາລະຫະບູຊາ', 'วันอาสาฬหบูชา', 'Asalha Bucha'),
  info: L3('ວັນເພັງເດືອນ 8 (ປີທີ່ມີເດືອນ 8 ສອງຫົນ ແມ່ນເດືອນ 8 ຫຼັງ). ລະນຶກເຖິງວັນທີ່ພຣະພຸດທະເຈົ້າສະແດງປະຖົມເທດສະໜາ ແກ່ປັນຈະວັກຄີ ທີ່ປ່າອິສິປະຕະນະມິຄະທາຍະວັນ. ພຣະອັນຍາໂກນທັນຍະ ໄດ້ບວດເປັນພຣະສົງອົງທຳອິດ ພຣະຣັດຕະນະໄຕຈຶ່ງຄົບ.',
   'วันเพ็ญเดือน 8 (ปีที่มีเดือน 8 สองหน เป็นเดือน 8 หลัง) ระลึกถึงวันที่พระพุทธเจ้าทรงแสดงปฐมเทศนาแก่ปัญจวัคคีย์ ณ ป่าอิสิปตนมฤคทายวัน พระอัญญาโกณฑัญญะบวชเป็นพระสงฆ์รูปแรก พระรัตนตรัยจึงครบ',
   'Full moon of the 8th lunar month (the second 8th month in leap years). It recalls the Buddha\'s first sermon to the five ascetics in the Deer Park at Isipatana. Aññā Koṇḍañña became the first monk, completing the Triple Gem.'),
  when: W_BUCHA, sn: L3('ທັມມະຈັກກັປປະວັດຕະນະສູດ', 'ธัมมจักกัปปวัตตนสูตร', 'Dhammacakkappavattana Sutta'), ref: 'SN 56.11' },
 khaophansa: { name: L3('ວັນເຂົ້າພັນສາ', 'วันเข้าพรรษา', 'Khao Phansa (Rains Retreat begins)'),
  info: L3('ພຣະສົງເລີ່ມຈຳພັນສາ ຢູ່ວັດໃດວັດໜຶ່ງຕະຫຼອດ 3 ເດືອນລະດູຝົນ ຈົນຮອດວັນອອກພັນສາ. ຢູ່ລາວແມ່ນວັນດຽວກັບວັນອາສາລະຫະບູຊາ. ຊາວພຸດຖວາຍທຽນພັນສາ ແລະ ເຄື່ອງໃຊ້ແກ່ພຣະສົງ, ຫຼາຍຄົນຕັ້ງໃຈຮັກສາສິນ ແລະ ເລີກອົບາຍມຸກຕະຫຼອດພັນສາ.',
   'พระสงฆ์เริ่มจำพรรษาอยู่ประจำวัดตลอด 3 เดือนฤดูฝน จนถึงวันออกพรรษา ในลาวตรงกับวันอาสาฬหบูชา (ในไทยเป็นวันถัดไป) ชาวพุทธถวายเทียนพรรษาและเครื่องใช้แด่พระสงฆ์ หลายคนตั้งใจรักษาศีลและเลิกอบายมุขตลอดพรรษา',
   'Monks begin the three-month Rains Retreat, staying at one temple until Ok Phansa. In Laos it falls on the same day as Asalha Bucha (in Thailand, the day after). People offer Lent candles and requisites to the monks, and many keep precepts or give up a vice for the whole retreat.'),
  when: L3('ເຊົ້າ: ຕັກບາດ ຖວາຍທຽນພັນສາ · ແລງ: ວຽນທຽນ', 'เช้า: ตักบาตร ถวายเทียนพรรษา · ค่ำ: เวียนเทียน', 'Morning: alms and Lent candles · Evening: candle procession'),
  sn: L3('ວັສສູປະນາຍິກະຂັນທະກະ (ພຣະວິໄນ ມະຫາວັກ)', 'วัสสูปนายิกขันธกะ (พระวินัย มหาวรรค)', 'Vassūpanāyika-khandhaka (Vinaya, Mahāvagga)'), ref: 'Vin Mv III' },
 padapdin: { name: L3('ບຸນຫໍ່ເຂົ້າປະດັບດິນ', 'บุญข้าวประดับดิน', 'Boun Haw Khao Padap Din'),
  info: L3('ແຮມ 14 ຄ່ຳ ເດືອນ 9. ຊາວບ້ານຫໍ່ເຂົ້າ ອາຫານ ເຂົ້າໜົມ ແລະ ໝາກໄມ້ ດ້ວຍໃບຕອງ ໄປວາງໄວ້ຕາມພື້ນດິນ ແລະ ອ້ອມວັດ ເພື່ອອຸທິດສ່ວນບຸນໃຫ້ຍາດພີ່ນ້ອງທີ່ລ່ວງລັບ ແລະ ຜູ້ບໍ່ມີຍາດ, ແລ້ວທຳບຸນຕັກບາດຢູ່ວັດ.',
   'แรม 14 ค่ำ เดือน 9 ชาวบ้านห่อข้าว อาหาร ขนม และผลไม้ด้วยใบตอง ไปวางไว้ตามพื้นดินและรอบวัด เพื่ออุทิศส่วนกุศลแก่ญาติผู้ล่วงลับและผู้ไม่มีญาติ แล้วทำบุญตักบาตรที่วัด',
   '14th day of the waning moon of the 9th lunar month. Families wrap rice, food, sweets and fruit in banana leaves and lay them on the ground around the temple, dedicating merit to departed relatives and to spirits with no one to remember them, then make offerings at the temple.'),
  when: L3('ເຊົ້າມືດ (ປະມານ 4–5 ໂມງ): ວາງຫໍ່ເຂົ້າ · ເຊົ້າ: ທຳບຸນທີ່ວັດ', 'เช้ามืด (ราวตี 4–5): วางห่อข้าว · เช้า: ทำบุญที่วัด', 'Before dawn (about 4–5 am): lay out the parcels · Morning: offerings at the temple'),
  sn: L3('ຕິໂຣກຸດດະສູດ', 'ติโรกุฑฑสูตร', 'Tirokuḍḍa Sutta'), ref: 'Khp 7; Pv 1.5' },
 salak: { name: L3('ບຸນຫໍ່ເຂົ້າສະຫຼາກ', 'บุญข้าวสาก (สลากภัต)', 'Boun Haw Khao Salak'),
  info: L3('ວັນເພັງເດືອນ 10. ຊາວພຸດຖວາຍທານແບບຈັບສະຫຼາກ: ຂຽນຊື່ໃສ່ສະຫຼາກ ແລ້ວພຣະສົງຈັບໄດ້ຂອງຜູ້ໃດກໍຮັບຂອງຜູ້ນັ້ນ ເປັນທານທີ່ບໍ່ເລືອກໜ້າ, ແລະ ອຸທິດສ່ວນບຸນໃຫ້ຜູ້ລ່ວງລັບ.',
   'วันเพ็ญเดือน 10 ชาวพุทธถวายสลากภัต เขียนชื่อลงในสลาก พระสงฆ์จับได้ของผู้ใดก็รับของผู้นั้น เป็นทานที่ไม่เจาะจงผู้รับ และอุทิศส่วนกุศลแก่ผู้ล่วงลับ',
   'Full moon of the 10th lunar month. Offerings are given by lot: donors write their names on slips and each monk receives the offering whose slip he draws, a gift given without choosing the receiver, with merit dedicated to the departed.'),
  when: L3('ເຊົ້າ: ຖວາຍທານສະຫຼາກ ແລະ ຕັກບາດ', 'เช้า: ถวายสลากภัตและตักบาตร', 'Morning: lot offerings and alms'),
  sn: L3('ທັກຂິນາວິພັງຄະສູດ', 'ทักขิณาวิภังคสูตร', 'Dakkhiṇāvibhaṅga Sutta'), ref: 'MN 142' },
 okphansa: { name: L3('ວັນອອກພັນສາ', 'วันออกพรรษา', 'Ok Phansa (Rains Retreat ends)'),
  info: L3('ວັນເພັງເດືອນ 11. ພຣະສົງອອກພັນສາ ແລະ ເຮັດພິທີປະວາຣະນາ ຄືເປີດໂອກາດໃຫ້ກັນວ່າກ່າວຕັກເຕືອນໄດ້. ຄ່ຳຄືນມີບຸນໄຫຼເຮືອໄຟ ແລະ ມື້ຕໍ່ມາມີບຸນຊ່ວງເຮືອໃນຫຼາຍແຂວງ. ແຕ່ມື້ຕໍ່ມາຮອດວັນເພັງເດືອນ 12 ແມ່ນລະດູບຸນກະຖິນ.',
   'วันเพ็ญเดือน 11 พระสงฆ์ออกพรรษาและทำพิธีปวารณา คือเปิดโอกาสให้ว่ากล่าวตักเตือนกันได้ ค่ำคืนมีบุญไหลเรือไฟ และวันรุ่งขึ้นมีงานแข่งเรือในหลายแขวง ตั้งแต่วันรุ่งขึ้นถึงวันเพ็ญเดือน 12 เป็นช่วงทอดกฐิน',
   'Full moon of the 11th lunar month. Monks end the Rains Retreat with the Pavāraṇā, inviting one another to point out faults. That night there are illuminated boat festivals (Lai Heua Fai), and boat races follow in many provinces. From the next day until the 12th full moon is the Kathina season.'),
  when: L3('ເຊົ້າ: ຕັກບາດ · ແລງ: ວຽນທຽນ ໄຫຼເຮືອໄຟ', 'เช้า: ตักบาตร · ค่ำ: เวียนเทียน ไหลเรือไฟ', 'Morning: alms · Evening: candle procession and illuminated boats'),
  sn: L3('ປະວາຣະນາສູດ', 'ปวารณาสูตร', 'Pavāraṇā Sutta'), ref: 'SN 8.7' },
 thatluang: { name: L3('ບຸນທາດຫຼວງ', 'บุญพระธาตุหลวง', 'That Luang Festival'),
  info: L3('ວັນເພັງເດືອນ 12, ວັນບຸນໃຫຍ່ຂອງງານບຸນທາດຫຼວງ ນະຄອນຫຼວງວຽງຈັນ. ມີການແຫ່ຜາສາດເຜິ້ງ, ຕັກບາດພຣະສົງຈຳນວນຫຼາຍທີ່ລານທາດຫຼວງ ແລະ ວຽນທຽນ. ພຣະທາດຫຼວງເປັນສັນຍາລັກຂອງຊາດລາວ ແລະ ພຣະພຸດທະສາສະໜາ.',
   'วันเพ็ญเดือน 12 วันสำคัญของงานบุญพระธาตุหลวง นครหลวงเวียงจันทน์ มีขบวนแห่ปราสาทผึ้ง ตักบาตรพระสงฆ์จำนวนมากที่ลานพระธาตุหลวง และเวียนเทียน พระธาตุหลวงเป็นสัญลักษณ์ของชาติลาวและพระพุทธศาสนา',
   'Full moon of the 12th lunar month, the main day of the That Luang Festival in Vientiane, with wax-castle processions, mass alms-giving to monks at the stupa grounds and candlelit processions. Pha That Luang is a symbol of the Lao nation and of Buddhism.'),
  when: L3('ເຊົ້າ: ຕັກບາດທີ່ລານທາດຫຼວງ · ແລງ: ວຽນທຽນ', 'เช้า: ตักบาตรที่ลานพระธาตุหลวง · ค่ำ: เวียนเทียน', 'Morning: alms at the That Luang grounds · Evening: candle procession'),
  sn: L3('ມະຫາປະຣິນິບພານະສູດ (ຕອນແບ່ງພຣະທາດ)', 'มหาปรินิพพานสูตร (ตอนแบ่งพระธาตุ)', 'Mahāparinibbāna Sutta (sharing the relics)'), ref: 'DN 16' }
};
const CORDER = ['newyear', 'makha', 'visakha', 'atthami', 'asalha', 'khaophansa', 'padapdin', 'salak', 'okphansa', 'thatluang'];
const fmYear = r => new Date((r.s + 14) * DAYMS).getUTCFullYear();
const leapY = Y => LM.some(r => r.m === 88 && fmYear(r) === Y);
function lday(Y, m, day) { const x = LM.find(r => r.m === m && fmYear(r) === Y); return x ? isoN(x.s + Math.min(day, x.len) - 1) : ''; }
const CRULE = {
 newyear: Y => Y + '-04-14',
 makha: Y => lday(Y, leapY(Y) ? 4 : 3, 15),
 visakha: Y => lday(Y, leapY(Y) ? 7 : 6, 15),
 atthami: Y => lday(Y, leapY(Y) ? 7 : 6, 23),
 asalha: Y => lday(Y, leapY(Y) ? 88 : 8, 15),
 khaophansa: Y => lday(Y, leapY(Y) ? 88 : 8, 15), // Laos: same day as Asalha Bucha
 padapdin: Y => lday(Y, 9, 29),
 salak: Y => lday(Y, 10, 15),
 okphansa: Y => lday(Y, 11, 15),
 thatluang: Y => lday(Y, 12, 15)
};
/* daily news: each day the news page shows the date, the lunar day, any holy day on top, and one short teaching.
   Teachings are the app's own plain wording of well-known verses from the Pali canon (public domain), with their source. */
const DQ_REF = { dhp: L3('ທັມມະບົດ ຂໍ້ ', 'ธรรมบท ข้อ ', 'Dhammapada, verse ') };
const DQ = [
 ['dhp', 183, L3('ບໍ່ເຮັດຄວາມຊົ່ວທັງປວງ ເຮັດແຕ່ຄວາມດີ ແລະ ເຮັດໃຈໃຫ້ຜ່ອງໃສ ນີ້ຄືຄຳສອນຂອງພຣະພຸດທະເຈົ້າທັງຫຼາຍ', 'ไม่ทำความชั่วทั้งปวง ทำแต่ความดี และทำใจให้ผ่องใส นี่คือคำสอนของพระพุทธเจ้าทั้งหลาย', 'Not doing any evil, doing good, and purifying the mind: this is the teaching of the Buddhas.')],
 ['dhp', 21, L3('ຄວາມບໍ່ປະມາດ ເປັນທາງບໍ່ຕາຍ ຄວາມປະມາດ ເປັນທາງແຫ່ງຄວາມຕາຍ', 'ความไม่ประมาทเป็นทางไม่ตาย ความประมาทเป็นทางแห่งความตาย', 'Heedfulness is the path to the deathless; heedlessness is the path to death.')],
 ['dhp', 5, L3('ເວນບໍ່ເຄີຍລະງັບດ້ວຍການຈອງເວນ ແຕ່ລະງັບໄດ້ດ້ວຍການບໍ່ຈອງເວນ ນີ້ແມ່ນທັມອັນເກົ່າແກ່', 'เวรไม่เคยระงับด้วยการจองเวร แต่ระงับได้ด้วยการไม่จองเวร นี่เป็นธรรมเก่าแก่', 'Hatred is never ended by hatred, but by non-hatred. This is an ancient law.')],
 ['dhp', 160, L3('ຕົນແລ ເປັນທີ່ເພິ່ງແຫ່ງຕົນ', 'ตนแลเป็นที่พึ่งแห่งตน', 'One is indeed one\'s own refuge.')],
 ['dhp', 204, L3('ຄວາມບໍ່ມີພະຍາດ ເປັນລາບອັນປະເສີດ ຄວາມພໍໃຈໃນສິ່ງທີ່ມີ ເປັນຊັບອັນປະເສີດ', 'ความไม่มีโรคเป็นลาภอันประเสริฐ ความสันโดษเป็นทรัพย์อันประเสริฐ', 'Health is the greatest gain; contentment is the greatest wealth.')],
 ['dhp', 202, L3('ຄວາມສຸກອື່ນ ທີ່ຍິ່ງກວ່າຄວາມສະຫງົບ ບໍ່ມີ', 'สุขอื่นยิ่งกว่าความสงบไม่มี', 'There is no happiness higher than peace.')],
 ['dhp', 35, L3('ຈິດທີ່ຝຶກດີແລ້ວ ນຳຄວາມສຸກມາໃຫ້', 'จิตที่ฝึกดีแล้ว นำความสุขมาให้', 'A well-trained mind brings happiness.')],
 ['dhp', 277, L3('ສັງຂານທັງປວງບໍ່ທ່ຽງ ເມື່ອເຫັນດ້ວຍປັນຍາ ຍ່ອມເບື່ອໜ່າຍໃນທຸກ ນີ້ຄືທາງແຫ່ງຄວາມບໍລິສຸດ', 'สังขารทั้งปวงไม่เที่ยง เมื่อเห็นด้วยปัญญา ย่อมเบื่อหน่ายในทุกข์ นี่คือทางแห่งความบริสุทธิ์', 'All conditioned things are impermanent. Seeing this with wisdom, one turns away from suffering: this is the path to purity.')],
 ['dhp', 223, L3('ພຶງຊະນະຄວາມໂກດ ດ້ວຍຄວາມບໍ່ໂກດ ພຶງຊະນະຄວາມບໍ່ດີ ດ້ວຍຄວາມດີ', 'พึงชนะความโกรธด้วยความไม่โกรธ พึงชนะความไม่ดีด้วยความดี', 'Conquer anger with non-anger; conquer the bad with good.')],
 ['dhp', 354, L3('ການໃຫ້ທັມມະເປັນທານ ຊະນະການໃຫ້ທັງປວງ', 'การให้ธรรมะเป็นทาน ชนะการให้ทั้งปวง', 'The gift of the Dhamma surpasses all gifts.')],
 ['dhp', 2, L3('ໃຈເປັນຫົວໜ້າ ໃຈເປັນໃຫຍ່ ຖ້າໃຈດີແລ້ວ ຈະເວົ້າ ຫຼື ເຮັດ ຄວາມສຸກຍ່ອມຕາມມາ ຄືເງົາທີ່ບໍ່ຫ່າງຈາກຕົວ', 'ใจเป็นหัวหน้า ใจเป็นใหญ่ ถ้าใจดีแล้ว จะพูดหรือทำ ความสุขย่อมตามมา เหมือนเงาที่ไม่ห่างจากตัว', 'The mind leads all things. Speak or act with a clear mind, and happiness follows like a shadow that never leaves.')],
 ['dhp', 129, L3('ທຸກຊີວິດຢ້ານການລົງໂທດ ທຸກຊີວິດຢ້ານຄວາມຕາຍ ເອົາໃຈເຂົາມາໃສ່ໃຈເຮົາ ບໍ່ພຶງຂ້າ ບໍ່ພຶງໃຫ້ຜູ້ອື່ນຂ້າ', 'ทุกชีวิตกลัวอาชญา ทุกชีวิตกลัวความตาย เอาใจเขามาใส่ใจเรา ไม่พึงฆ่า ไม่พึงให้ผู้อื่นฆ่า', 'All tremble at violence; all fear death. Putting yourself in another\'s place, do not kill or cause to kill.')],
 [L3('ເຖຣະຄາຖາ', 'เถรคาถา', 'Theragatha'), 303, L3('ທັມຍ່ອມຮັກສາຜູ້ປະພຶດທັມ', 'ธรรมย่อมรักษาผู้ประพฤติธรรม', 'The Dhamma protects the one who lives by the Dhamma.')],
 [L3('ມະຫາປະຣິນິບພານສູດ (ປັດສິມະວາຈາ)', 'มหาปรินิพพานสูตร (ปัจฉิมวาจา)', 'The Buddha\'s last words, Digha Nikaya 16'), '', L3('ສັງຂານທັງຫຼາຍ ມີຄວາມເສື່ອມໄປເປັນທຳມະດາ ຈົ່ງຍັງຄວາມບໍ່ປະມາດໃຫ້ເຖິງພ້ອມເຖີດ', 'สังขารทั้งหลายมีความเสื่อมไปเป็นธรรมดา จงยังความไม่ประมาทให้ถึงพร้อมเถิด', 'All conditioned things are subject to decay. Strive on with heedfulness.')],
 ['dhp', 184, L3('ຄວາມອົດທົນ ອົດກັ້ນ ເປັນຕະບະອັນຍິ່ງ', 'ความอดทน อดกลั้น เป็นตบะอย่างยิ่ง', 'Patient endurance is the highest practice.')],
 [L3('ກະຣະນີຍະເມດຕະສູດ', 'กรณียเมตตสูตร', 'Karaniya Metta Sutta'), '', L3('ພຶງເຈລິນເມດຕາ ໄປໃນໂລກທັງປວງ ໃຫ້ບໍ່ມີປະມານ', 'พึงเจริญเมตตาไปในโลกทั้งปวง อย่างไม่มีประมาณ', 'Let one cultivate boundless loving-kindness toward the whole world.')],
 [L3('ມົງຄົນສູດ', 'มงคลสูตร', 'Mangala Sutta'), '', L3('ການບຳລຸງພໍ່ແມ່ ເປັນມົງຄົນອັນສູງສຸດ', 'การบำรุงบิดามารดา เป็นมงคลอันสูงสุด', 'Caring for mother and father is a supreme blessing.')],
 [L3('ມົງຄົນສູດ', 'มงคลสูตร', 'Mangala Sutta'), '', L3('ຄວາມເຄົາລົບ ຄວາມຖ່ອມຕົນ ຄວາມພໍໃຈໃນສິ່ງທີ່ມີ ແລະ ຄວາມກະຕັນຍູ ເປັນມົງຄົນອັນສູງສຸດ', 'ความเคารพ ความถ่อมตน ความสันโดษ และความกตัญญู เป็นมงคลอันสูงสุด', 'Respect, humility, contentment and gratitude are a supreme blessing.')],
 ['dhp', 118, L3('ການສັ່ງສົມບຸນ ນຳຄວາມສຸກມາໃຫ້', 'การสั่งสมบุญนำความสุขมาให้', 'The gathering of merit brings happiness.')],
 ['dhp', 79, L3('ຜູ້ອີ່ມໃນທັມ ມີໃຈຜ່ອງໃສ ຍ່ອມຢູ່ເປັນສຸກ', 'ผู้อิ่มในธรรม มีใจผ่องใส ย่อมอยู่เป็นสุข', 'One who drinks of the Dhamma lives happily with a clear mind.')],
 ['dhp', 333, L3('ສີນເປັນຄວາມດີ ຈົນເຖິງເວລາເຖົ້າແກ່', 'ศีลเป็นความดีจนถึงวัยชรา', 'Virtue is good even into old age.')],
 [L3('ສຸພາສິຕະສູດ', 'สุภาสิตสูตร', 'Subhasita Sutta'), '', L3('ຄຳສັດ ເປັນວາຈາທີ່ບໍ່ຕາຍ', 'คำสัตย์แลเป็นวาจาไม่ตาย', 'Truth indeed is the deathless word.')],
 [L3('ອາລະວະກະສູດ', 'อาฬวกสูตร', 'Alavaka Sutta'), '', L3('ຄົນຂ້າມຫ້ວງນ້ຳໄດ້ດ້ວຍສັດທາ ຂ້າມທະເລໄດ້ດ້ວຍຄວາມບໍ່ປະມາດ ພົ້ນທຸກໄດ້ດ້ວຍຄວາມພຽນ ບໍລິສຸດໄດ້ດ້ວຍປັນຍາ', 'บุคคลข้ามโอฆะได้ด้วยศรัทธา ข้ามทะเลได้ด้วยความไม่ประมาท ล่วงทุกข์ได้ด้วยความเพียร บริสุทธิ์ได้ด้วยปัญญา', 'By faith one crosses the flood, by heedfulness the sea; by effort one passes beyond suffering, by wisdom one is purified.')],
 ['dhp', 50, L3('ບໍ່ພຶງເບິ່ງຄວາມຜິດຂອງຄົນອື່ນ ພຶງເບິ່ງການກະທຳຂອງຕົນເອງ ວ່າເຮັດແລ້ວ ຫຼື ຍັງບໍ່ໄດ້ເຮັດ', 'ไม่พึงมองความผิดของผู้อื่น พึงดูการกระทำของตนว่า ทำแล้วหรือยังไม่ได้ทำ', 'Do not look at the faults of others; look at what you yourself have done and left undone.')],
 ['dhp', 103, L3('ຜູ້ຊະນະຕົນເອງໄດ້ ປະເສີດກວ່າຜູ້ຊະນະຄົນເປັນລ້ານໃນສົງຄາມ', 'ผู้ชนะตนเองได้ ประเสริฐกว่าผู้ชนะคนนับล้านในสงคราม', 'Better than conquering a million in battle is to conquer oneself.')],
 ['dhp', 122, L3('ຢ່າດູໝິ່ນບຸນວ່ານ້ອຍໆ ນ້ຳຢອດເທື່ອລະຢອດ ກໍຍັງເຕັມໝໍ້ໄດ້ ຜູ້ມີປັນຍາ ສັ່ງສົມບຸນເທື່ອລະໜ້ອຍ ກໍເຕັມດ້ວຍບຸນ', 'อย่าดูหมิ่นบุญว่าเล็กน้อย น้ำหยดทีละหยดยังเต็มหม้อได้ ผู้มีปัญญาสั่งสมบุญทีละน้อยก็เต็มด้วยบุญ', 'Do not think lightly of good. Drop by drop the water pot fills; little by little the wise fill themselves with merit.')],
 ['dhp', 81, L3('ພູເຂົາຫີນແທ່ງດຽວ ບໍ່ຫວັ່ນໄຫວເພາະລົມ ສັນໃດ ຜູ້ມີປັນຍາ ກໍບໍ່ຫວັ່ນໄຫວເພາະຄຳຕິ ແລະ ຄຳຊົມ ສັນນັ້ນ', 'ภูเขาหินแท่งทึบไม่หวั่นไหวเพราะลม ฉันใด ผู้มีปัญญาย่อมไม่หวั่นไหวเพราะคำติและคำชม ฉันนั้น', 'As a solid rock is not shaken by the wind, the wise are not moved by blame or praise.')],
 ['dhp', 197, L3('ເຮົາບໍ່ມີເວນ ຢູ່ເປັນສຸກແທ້ ໃນໝູ່ຄົນທີ່ມີເວນ', 'เราไม่มีเวร อยู่เป็นสุขแท้ ในหมู่คนที่มีเวร', 'Happily indeed we live, free of hatred among those who hate.')],
 ['dhp', 25, L3('ຜູ້ມີປັນຍາ ພຶງເຮັດທີ່ເພິ່ງຂອງຕົນ ດ້ວຍຄວາມພຽນ ຄວາມບໍ່ປະມາດ ຄວາມສຳຫຼວມ ແລະ ການຝຶກຕົນ ຄືເກາະທີ່ນ້ຳຖ້ວມບໍ່ເຖິງ', 'ผู้มีปัญญาพึงทำที่พึ่งของตน ด้วยความเพียร ความไม่ประมาท ความสำรวม และการฝึกตน เหมือนเกาะที่น้ำท่วมไม่ถึง', 'By effort, heedfulness, restraint and self-control, the wise make an island no flood can overwhelm.')],
 ['dhp', 116, L3('ພຶງຮີບເຮັດຄວາມດີ ພຶງຫ້າມໃຈຈາກຄວາມຊົ່ວ', 'พึงรีบทำความดี พึงห้ามใจจากความชั่ว', 'Hurry to do good; hold your mind back from evil.')]
];
const dqOf = iso => DQ[((dnum(iso) % DQ.length) + DQ.length) % DQ.length];
const dqRef = q => (q[0] === 'dhp' ? pickL(DQ_REF.dhp) + q[1] : pickL(q[0]) + (q[1] ? ' ' + q[1] : ''));
function dailyNewsHTML(iso, big) {
 const d = dOf(iso), l = lunarOf(iso), [a, b] = lunarParts(l, iso), its = dayItems(iso), q = dqOf(iso);
 const sp = its.map(e => { const info = evF(e, 'info'), when = evF(e, 'when');
  return `<div class="dnsp">${big ? `<div class="dnsl">${esc(t('dnSpecial'))}</div>` : ''}<div class="dev-h">${IC.buddha}<b>${esc(evName(e))}</b></div>${big && info ? `<p>${esc(info)}</p>` : ''}${big && when ? `<div class="dwhen">${IC.clock}<span><b>${esc(t('timeL'))}</b> ${esc(when)}</span></div>` : ''}</div>`; }).join('');
 return `<div class="dnw${big ? ' big' : ''}">${sp}
  <div class="dnh"><div class="ch-n">${d.getDate()}</div><div class="ch-t"><b>${esc(WD[lang][d.getDay()])}</b><span>${esc(GM[lang][d.getMonth()])} ${d.getFullYear()} · ${esc(t('be'))} ${d.getFullYear() + 543}</span>${a ? `<span>${esc(a)} ${esc(b)}</span>` : ''}</div></div>
  <div class="dnq"><div class="dnql">${IC.lotus}<span>${esc(t('dnDhamma'))}</span></div><p>${esc(pickL(q[2]))}</p><small>${esc(dqRef(q))}</small></div>
  ${big && its.length ? `<button class="btn" data-day="${iso}">${IC.cal} ${esc(t('dnMore'))}</button>` : ''}</div>`;
}
function calNorm(c) {
 if (!c.cal || typeof c.cal !== 'object' || Array.isArray(c.cal)) c.cal = {};
 const k = c.cal;
 if (!k.info || typeof k.info !== 'object') k.info = {};
 if (!k.dates || typeof k.dates !== 'object') k.dates = {};
 if (!Array.isArray(k.extra)) k.extra = [];
 return k;
}
let calCache = {};
function calYear(Y) {
 if (calCache[Y]) return calCache[Y];
 const k = calNorm(C), ev = [];
 if (Y >= CAL_Y0 && Y <= CAL_Y1) for (const ty of CORDER) {
  const key = ty + '-' + Y, def = CRULE[ty](Y), ov = k.dates[key], date = typeof ov === 'string' ? ov : def;
  ev.push({ key, type: ty, date, def, hidden: !date });
 }
 for (const x of k.extra) if (x && x.d && +x.d.slice(0, 4) === Y) ev.push({ key: 'x-' + x.id, type: 'x', date: x.d, x });
 ev.sort((a, b) => (a.date || a.def || '9').localeCompare(b.date || b.def || '9'));
 return (calCache[Y] = ev);
}
const eventsOn = iso => calYear(+iso.slice(0, 4)).filter(e => !e.hidden && e.date === iso);
function dayItems(iso) { const l = lunarOf(iso), a = eventsOn(iso); return l && l.phra ? [...a, { key: 'phra-' + iso, type: 'phra', date: iso }] : a; }
const pickL = o => !o ? '' : typeof o === 'string' ? o : (o[lang] || '');
function evF(e, f) {
 const ov = e.x ? e.x[f] : (calNorm(C).info[e.type] || {})[f], def = e.x ? null : CT[e.type][f];
 if (f === 'ref') return String(ov || def || '');
 return pickL(ov) || pickL(def) || nm(ov) || nm(def) || '';
}
const evName = e => evF(e, 'name');
function calUpcoming(n) { const td = todayISO(), Y = +td.slice(0, 4); return [...calYear(Y), ...calYear(Y + 1)].filter(e => !e.hidden && e.date >= td).slice(0, n); }
function nextPhra(from) { const s = dnum(from || todayISO()); for (let i = 0; i < 40; i++) { const iso = isoN(s + i), l = lunarOf(iso); if (l && l.phra) return iso; } return ''; }

/* ---------- calendar views ---------- */
function heroHTML(iso) {
 const d = dOf(iso), l = lunarOf(iso), its = dayItems(iso), [a, b] = lunarParts(l, iso);
 return `<div class="ch" data-day="${iso}"><div class="ch-n">${d.getDate()}</div><div class="ch-t"><b>${esc(WD[lang][d.getDay()])}</b>${a ? `<span>${esc(a)}</span><span>${esc(b)}</span>` : `<span>${esc(yearTxt(iso))}</span>`}${its.length ? `<em>${IC.buddha}${esc(its.map(evName).join(' · '))}</em>` : ''}</div></div>`;
}
const dNotes = () => LS.get('dnotes', {});
function monthGrid(Y, M, mini) {
 const nts = mini ? {} : dNotes();
 const off = (new Date(Y, M, 1).getDay() + 6) % 7, days = new Date(Y, M + 1, 0).getDate(), weeks = Math.ceil((off + days) / 7), td = todayISO();
 let h = `<div class="cg-w">${WS[lang].map((w, i) => `<span${i > 4 ? ' class="we"' : ''}>${esc(w)}</span>`).join('')}</div><div class="cg-d">`;
 for (let i = 0; i < weeks * 7; i++) {
  const d = new Date(Y, M, 1 - off + i), iso = isoOf(d), l = lunarOf(iso), ev = eventsOn(iso).length > 0, ph = !!(l && l.phra);
  const cls = `cd${d.getMonth() !== M ? ' ot' : ''}${iso === td ? ' td' : ''}${ev ? ' ev' : ''}${ph ? ' ph' : ''}${nts[iso] ? ' nt' : ''}`;
  h += mini ? `<span class="${cls}"><b>${d.getDate()}</b></span>` : `<button class="${cls}" data-day="${iso}" aria-label="${iso}"><b>${d.getDate()}</b>${ph ? IC.buddha : ''}</button>`;
 }
 return h + '</div>';
}
const inRange = (Y, M) => (Y > CAL_Y0 || (Y === CAL_Y0 && M >= 0)) && Y <= CAL_Y1;
function navBtns(Y, M, html) {
 const p = new Date(Y, M - 1, 1), n = new Date(Y, M + 1, 1);
 return `<div class="cm"><button data-cn="${p.getFullYear()}-${p.getMonth()}" ${inRange(p.getFullYear(), p.getMonth()) ? '' : 'disabled'} aria-label="prev">‹</button><b>${html}</b><button data-cn="${n.getFullYear()}-${n.getMonth()}" ${inRange(n.getFullYear(), n.getMonth()) ? '' : 'disabled'} aria-label="next">›</button></div>`;
}
function calCardHTML(Y, M) {
 return `${heroHTML(todayISO())}${navBtns(Y, M, esc(monthTitle(Y, M)))}<div class="cg">${monthGrid(Y, M)}</div>
  <div class="cbtn"><button class="btn" data-cy="${Y}">${esc(t('calOf'))} ${Y}</button><button class="btn" data-cmo="${Y}-${M}">${esc(t('otherMonths'))}</button></div>`;
}
function evRow(e) {
 const d = dOf(e.date || e.def), l = lunarOf(e.date || e.def);
 return `<button class="cev${e.hidden ? ' hid' : ''}" ${e.hidden ? `data-rs="${esc(e.key)}"` : `data-day="${e.date}"`}><span class="cdb"><b>${d.getDate()}</b><small>${esc(GM[lang][d.getMonth()])}</small></span><span class="tt"><b>${e.type === 'phra' ? IC.buddha : ''}${esc(evName(e))}</b><small>${esc(WD[lang][d.getDay()])}${l ? ' · ' + esc(lunarTxt(l)) : ''}${e.hidden ? ' · ' + esc(t('hiddenDay')) + ' — ' + esc(t('restore')) : ' · ' + esc(relTxt(e.date))}</small></span>${IC.chev}</button>`;
}
function openCal(mode, Y, M) {
 let pg = $('#calPage');
 if (!pg) { pg = document.createElement('div'); pg.className = 'page calpg'; pg.id = 'calPage'; document.body.appendChild(pg); pushH({ pg: 1 }); stack.push({ close: () => pg.remove() }); wireCal(pg); }
 const td = dOf(todayISO());
 pg.dataset.mode = mode || 'month'; pg.dataset.y = Y || td.getFullYear(); pg.dataset.m = M != null ? M : td.getMonth();
 rCal(); pg.scrollTop = 0;
}
function rCal() {
 const pg = $('#calPage'); if (!pg) return;
 const mode = pg.dataset.mode, Y = +pg.dataset.y, M = +pg.dataset.m;
 let body;
 if (mode === 'year') {
  const ev = calYear(Y).filter(e => owner || !e.hidden);
  body = `<div class="cm yr"><button data-yn="${Y - 1}" ${Y - 1 < CAL_Y0 ? 'disabled' : ''}>‹</button><b>${Y} | ${Y + 543}</b><button data-yn="${Y + 1}" ${Y + 1 > CAL_Y1 ? 'disabled' : ''}>›</button></div>
   <div class="yg">${GM[lang].map((mn, m) => `<div class="ym" role="button" tabindex="0" data-ym="${m}"><h4>${esc(mn)}</h4><div class="cg">${monthGrid(Y, m, true)}</div></div>`).join('')}</div>
   <div class="secT">${esc(t('importantDays'))} ${Y}</div><div class="cevs">${ev.map(evRow).join('') || `<div class="note">${esc(t('calRange'))}</div>`}</div>
   <button class="btn pri allph" data-icsall="1">${IC.bell}<span><b>${esc(t('icsAll'))}</b><small>${esc(t('icsAllSub').replace('{y}', CAL_Y1))}</small></span></button><div class="note">${esc(t('icsAllNote'))}</div>
   <button class="btn" data-ics="${Y}">${IC.cal} ${esc(t('icsYear').replace('{y}', Y))}</button>
   <button class="btn" data-icsp="${Y}">${IC.cal} ${esc(t('icsYearPhra').replace('{y}', Y))}</button>
   <div class="note">${esc(t('icsNote'))}</div>`;
 } else {
  const days = new Date(Y, M + 1, 0).getDate(), list = [];
  for (let d = 1; d <= days; d++) { const iso = isoOf(new Date(Y, M, d)); for (const e of dayItems(iso)) list.push(e); }
  body = `<div class="dcal big">${heroHTML(todayISO())}${navBtns(Y, M, esc(monthTitle(Y, M)))}<div class="cg">${monthGrid(Y, M)}</div>
   <div class="lgd"><span>${IC.buddha} ${esc(t('phraShort'))}</span><span><i class="dot"></i> ${esc(t('importantDays'))}</span><span><i class="box"></i> ${esc(t('today'))}</span><span><i class="ntm"></i> ${esc(t('noteMark'))}</span></div></div>
   <button class="btn pri allph" data-icsall="1">${IC.bell}<span><b>${esc(t('icsAll'))}</b><small>${esc(t('icsAllSub').replace('{y}', CAL_Y1))}</small></span></button><div class="note">${esc(t('icsAllNote'))}</div>
   <div class="secT">${esc(t('inMonth'))}</div><div class="cevs">${list.map(evRow).join('') || `<div class="note">${esc(t('calRange'))}</div>`}</div>`;
 }
 pg.innerHTML = `<header><button class="ib" id="pgX">${IC.back}</button><h1>${esc(t('calTitle'))}</h1></header>
  <div class="calwrap"><div class="seg" id="cMode"><button data-mode="month" class="${mode !== 'year' ? 'on' : ''}">${esc(t('vMonth'))}</button><button data-mode="year" class="${mode === 'year' ? 'on' : ''}">${esc(t('vYear'))}</button></div>
  ${body}${owner ? `<button class="btn" id="cAdd">${IC.add} ${esc(t('addDay'))}</button>` : ''}<div class="note csrc">${esc(t('calSrc'))}</div></div>`;
}
function wireCal(pg) {
 pg.addEventListener('click', async e => {
  const b = e.target.closest('button,[data-ym]'); if (!b) return;
  const ds = b.dataset;
  if (b.id === 'pgX') return history.back();
  if (ds.day) return daySheet(ds.day);
  if (ds.mode) { pg.dataset.mode = ds.mode; return rCal(); }
  if (ds.cn) { const [y, m] = ds.cn.split('-').map(Number); pg.dataset.y = y; pg.dataset.m = m; return rCal(); }
  if (ds.yn) { pg.dataset.y = ds.yn; return rCal(); }
  if (ds.ym != null) { pg.dataset.mode = 'month'; pg.dataset.m = ds.ym; rCal(); pg.scrollTop = 0; return; }
  if (ds.icsall) return icsAll();
  if (ds.ics) return icsYear(+ds.ics, false);
  if (ds.icsp) return icsYear(+ds.icsp, true);
  if (ds.rs) { if (!owner) return; const key = ds.rs; await save(c => { delete calNorm(c).dates[key]; }, 'calendar: restore ' + key); return; }
  if (b.id === 'cAdd') { const Y = +pg.dataset.y, M = pg.dataset.mode === 'year' ? null : +pg.dataset.m, td = todayISO(), [ty, tm] = td.split('-').map(Number);
   return evForm(null, ty === Y && (M == null || tm - 1 === M) ? td : isoOf(new Date(Y, M == null ? 0 : M, 1))); }
 });
}
function markNote(iso) { const has = !!dNotes()[iso]; document.querySelectorAll(`.cd[data-day="${iso}"]`).forEach(c => c.classList.toggle('nt', has)); }
/* v82: write a sutta source in full words, not shorthand like AN 3.70 */
const REFN = {
 AN: [L3('ອັງຄຸດຕະຣະນິກາຍ', 'อังคุตตรนิกาย', 'Aṅguttara Nikāya'), { '3': L3('ຕິກະນິບາດ', 'ติกนิบาต', '') }],
 DN: [L3('ທີຄະນິກາຍ', 'ทีฆนิกาย', 'Dīgha Nikāya'), { '*': L3('ມະຫາວັກ', 'มหาวรรค', '') }],
 MN: [L3('ມັດຊິມະນິກາຍ', 'มัชฌิมนิกาย', 'Majjhima Nikāya'), { '142': L3('ອຸປະຣິປັນນາດ', 'อุปริปัณณาสก์', '') }],
 SN: [L3('ສັງຍຸດຕະນິກາຍ', 'สังยุตตนิกาย', 'Saṃyutta Nikāya'), { '56': L3('ມະຫາວານວັກ', 'มหาวารวรรค', ''), '8': L3('ສະຄາຖະວັກ', 'สคาถวรรค', '') }],
 Dhp: [L3('ຂຸດທະກະນິກາຍ', 'ขุททกนิกาย', ''), { '*': L3('ທັມມະບົທ', 'ธรรมบท', 'Dhammapada') }],
 Khp: [L3('ຂຸດທະກະນິກາຍ', 'ขุททกนิกาย', ''), { '*': L3('ຂຸດທະກະປາຖະ', 'ขุททกปาฐะ', 'Khuddakapāṭha') }],
 Snp: [L3('ຂຸດທະກະນິກາຍ', 'ขุททกนิกาย', ''), { '*': L3('ສຸດຕະນິບາດ', 'สุตตนิบาต', 'Sutta Nipāta') }],
 Pv: [L3('ຂຸດທະກະນິກາຍ', 'ขุททกนิกาย', ''), { '*': L3('ເປຕະວັດຖຸ', 'เปตวัตถุ', 'Petavatthu') }],
 Vin: [L3('ພຣະວິໄນ', 'พระวินัย', 'Vinaya'), { '*': L3('ມະຫາວັກ', 'มหาวรรค', 'Mahāvagga') }]
};
function refFull(ref) {
 let prev = ''; const out = [];
 for (const part of String(ref || '').split(';')) {
  const m = /^\s*(AN|DN|MN|SN|Dhp|Khp|Snp|Pv|Vin)\s+(?:Mv\s+)?([\dIVX]+)?[.\s]?([\d–-]*)\s*$/.exec(part);
  if (!m) return ref; /* an owner's own wording stays as written */
  const [nk, bks] = REFN[m[1]], bk = bks[m[2]] || bks['*'], L = lang in nk ? lang : 'th';
  if (L === 'en') { out.push([nk.en, bk && bk.en].filter(Boolean).join(', ') + ' ' + part.trim().replace(/^\S+\s+(Mv\s+)?/, '')); continue; }
  const n = nk[L], b = bk ? bk[L] : '';
  out.push(n === prev ? b : [n, b].filter(Boolean).join(' ')); prev = n;
 }
 return out.join(' / ');
}
function daySheet(iso) {
 const d = dOf(iso), Y = d.getFullYear(), l = lunarOf(iso), its = dayItems(iso), [a, b] = lunarParts(l, iso);
 const evH = e => {
  const info = evF(e, 'info'), when = evF(e, 'when'), sn = evF(e, 'sn'), ref = evF(e, 'ref'), tx = evF(e, 'text');
  return `<div class="dev"><div class="dev-h">${IC.buddha}<b>${esc(evName(e))}</b>${owner ? `<button class="ib" data-ev="${esc(e.key)}" aria-label="more">${IC.more}</button>` : ''}</div>
   ${info ? `<p>${esc(info)}</p>` : ''}${when ? `<div class="dwhen">${IC.clock}<span><b>${esc(t('timeL'))}</b> ${esc(when)}</span></div>` : ''}
   ${sn || ref || tx ? `<div class="sut"><div class="sut-h">${IC.book}<span><b>${esc(t('sutta'))}: ${esc(sn)}</b>${ref ? `<small>${esc(t('source'))}: ${esc(refFull(ref))}</small>` : ''}</span></div>
    ${tx ? `<details><summary>${esc(t('readSutta'))}</summary><div class="stx">${esc(tx)}</div></details>` : (owner ? `<div class="note">${esc(t('suttaOwner'))}</div>` : '')}</div>` : ''}</div>`;
 };
 const rel = relTxt(iso);
 const s = sheet(`<div class="dhero"><div class="ch-n">${d.getDate()}</div><div class="ch-t"><b>${esc(WD[lang][d.getDay()])}</b><span>${esc(GM[lang][d.getMonth()])} ${Y} · ${esc(t('be'))} ${Y + 543}</span>${a ? `<span>${esc(a)} ${esc(b)}</span>` : `<span>${esc(yearTxt(iso))}</span>`}<em class="rel">${esc(rel)}</em></div></div>
  ${its.length ? its.map(evH).join('') : `<div class="note" style="margin:4px 0 8px">${esc(t('noEvent'))}</div>`}
  ${its.length ? `<button class="btn pri" id="dCal">${IC.cal} ${esc(t('addCal'))}</button>` : ''}
  ${owner ? `<button class="btn" id="dAdd">${IC.add} ${esc(t('addDay'))}</button>` : ''}
  <div class="dnote"><div class="dn-h">${IC.edit}<b>${esc(t('myNote'))}</b><small id="dNs"></small><button class="ib" id="dNd" aria-label="${esc(t('noteDel'))}" ${dNotes()[iso] ? '' : 'hidden'}>${IC.del}</button></div>
   <textarea id="dN" rows="3" maxlength="3000" placeholder="${esc(t('notePh'))}">${esc(dNotes()[iso] || '')}</textarea><div class="note">${esc(t('notePriv'))}</div></div>
  <button class="btn" id="cC">${esc(t('close'))}</button>`, { onClose: () => markNote(iso) });
 s.q('#cC').onclick = () => done(s);
 const nTa = s.q('#dN'), nSt = s.q('#dNs'), nDl = s.q('#dNd'); let nT = 0;
 const nSave = () => { const all = dNotes(), v = nTa.value.replace(/\s+$/, ''); if (v.trim()) all[iso] = v; else delete all[iso]; LS.set('dnotes', all); nDl.hidden = !all[iso]; nSt.textContent = all[iso] ? t('noteSaved') : ''; markNote(iso); };
 nTa.oninput = () => { nSt.textContent = ''; clearTimeout(nT); nT = setTimeout(nSave, 400); };
 nTa.onblur = () => { clearTimeout(nT); nSave(); };
 nDl.onclick = () => { if (!confirmDel(t('myNote'))) return; nTa.value = ''; clearTimeout(nT); nSave(); };
 const dc = s.q('#dCal'); if (dc) dc.onclick = () => addCalSheet(iso);
 const da = s.q('#dAdd'); if (da) da.onclick = () => { done(s); evForm(null, iso); };
 s.querySelectorAll('[data-ev]').forEach(x => x.onclick = () => { const e = its.find(y => y.key === x.dataset.ev); if (e) { done(s); evMenu(e, iso); } });
}
function evMenu(e, iso) {
 const s = sheet(`<h2 style="font-size:17px">${esc(evName(e))}</h2><div class="menu"><button id="mE">${IC.edit} ${esc(t('edit'))}</button>${e.type !== 'phra' ? `<button id="mX" class="red">${IC.del} ${esc(t('del'))}</button>` : ''}</div><button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.q('#cC').onclick = () => { done(s); daySheet(iso); };
 s.q('#mE').onclick = () => { done(s); evForm(e, iso); };
 const x = s.q('#mX'); if (x) x.onclick = async () => {
  if (!confirmDel(evName(e))) return; done(s);
  await save(c => { const k = calNorm(c); if (e.x) k.extra = k.extra.filter(y => y.id !== e.x.id); else k.dates[e.key] = ''; }, 'calendar: remove ' + e.key);
  daySheet(iso);
 };
}
function evForm(e, iso) {
 const isNew = !e, isPhra = e && e.type === 'phra', Y = +iso.slice(0, 4);
 const v = f => e ? evF(e, f) : '';
 const s = sheet(`<h2>${esc(t(isNew ? 'addDay' : 'editDay'))}</h2>
  ${!isNew && !e.x ? `<div class="note" style="margin:-8px 0 12px">${esc(t(isPhra ? 'allPhra' : 'allYears'))}</div>` : ''}
  <div class="fld"><label>${esc(t('title'))} *</label><input id="fT" value="${esc(v('name'))}"></div>
  ${isPhra ? '' : `<div class="fld"><label>${esc(t('date'))} *</label><input id="fD" type="date" value="${esc(e ? e.date || e.def : iso)}" ${e && !e.x ? `min="${Y}-01-01" max="${Y}-12-31"` : ''}></div>`}
  <div class="fld"><label>${esc(t('meaning'))}</label><textarea id="fI">${esc(v('info'))}</textarea></div>
  <div class="fld"><label>${esc(t('timeL'))}</label><input id="fW" value="${esc(v('when'))}"></div>
  <div class="fld"><label>${esc(t('suttaName'))}</label><input id="fS" value="${esc(v('sn'))}"></div>
  <div class="fld"><label>${esc(t('suttaRef'))}</label><input id="fR" value="${esc(v('ref'))}"></div>
  <div class="fld"><label>${esc(t('suttaText'))}</label><textarea id="fX" style="min-height:180px">${esc(v('text'))}</textarea></div>
  <div class="btns"><button class="btn" id="cx">${esc(t('cancel'))}</button><button class="btn pri" id="ok">${esc(t('save'))}</button></div>`, { sticky: true });
 s.q('#cx').onclick = () => { done(s); daySheet(iso); };
 s.q('#ok').onclick = async () => {
  const val = id => s.q(id) ? s.q(id).value.trim() : '';
  const nmv = val('#fT'), dv = isPhra ? iso : val('#fD');
  if (!nmv) { alert(t('need') + ' ' + t('title')); return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dv)) { alert(t('need') + ' ' + t('date')); return; }
  if (e && !e.x && !isPhra && +dv.slice(0, 4) !== Y) { alert(t('dateOutYear') + ' ' + Y); return; }
  const F = { name: nmv, info: val('#fI'), when: val('#fW'), sn: val('#fS'), text: val('#fX') }, ref = val('#fR');
  done(s);
  await save(c => {
   const k = calNorm(c);
   const setL = (o, f, x, def) => { if (!o[f] || typeof o[f] !== 'object') o[f] = {}; if (!x || (def && x === pickL(def))) delete o[f][lang]; else o[f][lang] = x; if (!Object.keys(o[f]).length) delete o[f]; };
   if (isNew || e.x) {
    let x = e ? k.extra.find(y => y.id === e.x.id) : null; if (!x) { x = { id: uid() }; k.extra.push(x); }
    x.d = dv; for (const f in F) setL(x, f, F[f]); if (ref) x.ref = ref; else delete x.ref;
   } else {
    const o = k.info[e.type] || (k.info[e.type] = {}), def = CT[e.type];
    for (const f in F) setL(o, f, F[f], def[f]);
    if (ref && ref !== def.ref) o.ref = ref; else delete o.ref;
    if (!Object.keys(o).length) delete k.info[e.type];
    if (!isPhra) { if (dv === e.def) delete k.dates[e.key]; else k.dates[e.key] = dv; }
   }
  }, 'calendar: ' + nmv);
  daySheet(dv);
 };
}
/* ---------- reminders: the phone's own calendar does the alerting, even when this app is closed ---------- */
const icsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
function icsFold(line) { const enc = new TextEncoder(); let out = '', cur = '', n = 0; for (const ch of line) { const b = enc.encode(ch).length; if (n + b > 74) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; } return out + cur; }
function dayInfo(iso) {
 const its = dayItems(iso), l = lunarOf(iso), first = its.find(e => e.type !== 'phra') || its[0];
 const title = its.map(evName).join(' · ');
 const desc = [lunarTxt(l, iso), first ? evF(first, 'info') : '', first && evF(first, 'when') ? t('timeL') + ': ' + evF(first, 'when') : '', first && evF(first, 'sn') ? t('sutta') + ': ' + evF(first, 'sn') + (evF(first, 'ref') ? ' (' + evF(first, 'ref') + ')' : '') : '', APPNAME[lang]].filter(Boolean).join('\n');
 return { title, desc, uid: iso + '-' + its.map(e => e.type).join('-') };
}
function icsEvent(iso) {
 const { title, desc, uid } = dayInfo(iso), d = iso.replace(/-/g, ''), nx = isoN(dnum(iso) + 1).replace(/-/g, '');
 const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
 const al = tr => ['BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(title), 'TRIGGER:' + tr, 'END:VALARM'];
 return ['BEGIN:VEVENT', 'UID:' + uid + '@dhammawong', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + nx, 'SUMMARY:' + icsEsc(title), 'DESCRIPTION:' + icsEsc(desc), 'TRANSP:TRANSPARENT', ...al('-PT6H'), ...al('PT6H'), 'END:VEVENT'];
}
function icsText(days) {
 const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dhammawong//Buddhist calendar//' + lang.toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + icsEsc(APPNAME[lang]), ...days.flatMap(icsEvent), 'END:VCALENDAR'];
 return lines.map(icsFold).join('\r\n') + '\r\n';
}
function dlText(txt, name, type) {
 const u = URL.createObjectURL(new Blob([txt], { type: type + ';charset=utf-8' })), a = document.createElement('a');
 a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
}
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && 'ontouchend' in document);
function addCalSheet(iso) {
 const { title, desc } = dayInfo(iso); if (!title) return;
 const ics = () => { dlText(icsText([iso]), 'dhammawong-' + iso + '.ics', 'text/calendar'); toast(t('icsDone'), 5000); };
 if (isIOS()) return ics();
 const g = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + iso.replace(/-/g, '') + '/' + isoN(dnum(iso) + 1).replace(/-/g, '') + '&details=' + encodeURIComponent(desc);
 const s = sheet(`<h2>${esc(t('addCal'))}</h2><div class="note" style="margin:-8px 0 6px">${esc(title)} · ${esc(fmtD(iso))}</div>
  <a class="btn pri" id="aG" href="${esc(g)}" target="_blank" rel="noopener">${IC.cal} Google Calendar</a><div class="note">${esc(t('gcalNote'))}</div>
  <button class="btn" id="aI">${IC.dl} ${esc(t('icsBtn'))}</button><div class="note">${esc(t('icsNote'))}</div>
  <button class="btn" id="cC">${esc(t('close'))}</button>`);
 s.q('#cC').onclick = () => done(s);
 s.q('#aG').addEventListener('click', () => setTimeout(() => done(s), 300));
 s.q('#aI').onclick = () => { ics(); done(s); };
}
function icsAll() {
 const td = todayISO(), days = new Set();
 for (let Y = Math.max(CAL_Y0, +td.slice(0, 4)); Y <= CAL_Y1; Y++) for (const e of calYear(Y)) if (!e.hidden && e.date && e.date >= td) days.add(e.date);
 for (let n = dnum(td), e = dnum(CAL_Y1 + '-12-31'); n <= e; n++) { const iso = isoN(n), l = lunarOf(iso); if (l && l.phra) days.add(iso); }
 if (!days.size) { toast(t('calRange')); return; }
 dlText(icsText([...days].sort()), 'dhammawong-wanphra.ics', 'text/calendar'); toast(t('icsAllDone').replace('{n}', days.size), 6000);
}
function icsYear(Y, withPhra) {
 const days = new Set(calYear(Y).filter(e => !e.hidden && e.date).map(e => e.date));
 if (withPhra) for (let n = dnum(Y + '-01-01'), e = dnum(Y + '-12-31'); n <= e; n++) { const iso = isoN(n), l = lunarOf(iso); if (l && l.phra) days.add(iso); }
 if (!days.size) { toast(t('calRange')); return; }
 dlText(icsText([...days].sort()), 'dhammawong-' + Y + (withPhra ? '-phra' : '') + '.ics', 'text/calendar'); toast(t('icsDone'), 5000);
}
/* a gentle note when the app opens on, or the day before, a holy day */
function calNotice() {
 const td = todayISO(); if (LS.get('calN', '') === td) return;
 let its = dayItems(td), w = t('today'); if (!its.length) { its = dayItems(isoN(dnum(td) + 1)); w = t('tomorrow'); }
 if (!its.length) return;
 LS.set('calN', td); toast(w + ': ' + its.map(evName).join(' · '), 6000);
}

$('#bq').oninput = rBooks; $('#aq').oninput = rAudio;
$('#cats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === '+') { catsSheet(); return; } if (!isChip(b.dataset.c)) return; catSel = b.dataset.c; LS.set('bkLang', catSel); rBooks(); };
$('#bBody').onclick = e => { if (reo || reoJust) { e.preventDefault(); return; } const st = e.target.closest('[data-set]'); if (st) { openSet(st.dataset.set); return; } if (e.target.closest('[data-impb]')) { iaBooks(); return; } const al = e.target.closest('[data-alcv]'); if (al) { albumCoverForm(al.dataset.alcv); return; } const b = e.target.closest('[data-b]'); if (b) openBookId(b.dataset.b); };
/* owner: press and hold a book, then drag it to a new place, like icons on a phone's home screen */
let reoJust = false, reoDrag = null, reoTimer = 0, reoStart = null;
function reoBar() {
 let b = $('#reoBar');
 if (!b) { b = document.createElement('div'); b.id = 'reoBar'; document.body.appendChild(b); }
 b.innerHTML = `<span>${esc(t('reoH'))}</span><button class="btn" id="reoX">${esc(t('cancel'))}</button><button class="btn pri" id="reoOk">${esc(t('reoDone'))}</button>`;
 b.querySelector('#reoX').onclick = () => reoEnd(false);
 b.querySelector('#reoOk').onclick = () => reoEnd(true);
 return b;
}
function reoBegin() { if (reo) return; reo = true; document.body.classList.add('reord'); reoBar().classList.remove('hide'); try { navigator.vibrate && navigator.vibrate(25); } catch (e) {} }
async function reoEnd(keep) {
 if (!reo) return;
 const groups = [...$('#bBody').querySelectorAll('.grid')].map(g => [...g.querySelectorAll('.bk[data-b]')].map(x => x.dataset.b));
 reo = false; document.body.classList.remove('reord'); const b = $('#reoBar'); if (b) b.classList.add('hide');
 const apply = arr => { const out = arr.slice(); for (const ids of groups) { const pos = ids.map(id => out.findIndex(x => x.id === id)).filter(i => i >= 0).sort((x, y) => x - y); const items = ids.map(id => out.find(x => x.id === id)).filter(Boolean); if (items.length !== pos.length) continue; pos.forEach((p, k) => { out[p] = items[k]; }); } return out; };
 const next = apply(C.books);
 if (!keep || next.every((x, i) => x === C.books[i])) { rBooks(); return; }
 const ok = await save(c => { c.books = apply(c.books); }, 'reorder books');
 if (!ok) rBooks();
}
function reoPick(card, x, y) {
 const r = card.getBoundingClientRect(), fly = card.cloneNode(true);
 fly.classList.add('reo-fly'); fly.removeAttribute('data-b'); fly.style.width = r.width + 'px'; fly.style.left = r.left + 'px'; fly.style.top = r.top + 'px';
 document.body.appendChild(fly); card.classList.add('reo-src');
 reoDrag = { card, fly, dx: x - r.left, dy: y - r.top, grid: card.parentNode };
}
function reoMove(x, y) {
 const d = reoDrag; if (!d) return;
 d.fly.style.left = (x - d.dx) + 'px'; d.fly.style.top = (y - d.dy) + 'px';
 const el = document.elementFromPoint(x, y), over = el && el.closest && el.closest('.bk[data-b]');
 if (over && over !== d.card && over.parentNode === d.grid) {
  const ks = [...d.grid.children], a = ks.indexOf(d.card), b = ks.indexOf(over);
  d.grid.insertBefore(d.card, a < b ? over.nextSibling : over);
 }
 const vh = window.innerHeight; if (y < 70) window.scrollBy(0, -12); else if (y > vh - 140) window.scrollBy(0, 12);
}
function reoDrop() { const d = reoDrag; if (!d) return; d.fly.remove(); d.card.classList.remove('reo-src'); reoDrag = null; reoJust = true; setTimeout(() => { reoJust = false; }, 350); }
$('#bBody').addEventListener('pointerdown', e => {
 if (!owner || (e.button && e.button !== 0)) return;
 const card = e.target.closest('.grid .bk[data-b]'); if (!card || card.closest('.shf')) return; // shelf volumes stay in volume order
 reoStart = { x: e.clientX, y: e.clientY, card };
 if (reo) { e.preventDefault(); reoPick(card, e.clientX, e.clientY); return; }
 clearTimeout(reoTimer);
 reoTimer = setTimeout(() => { if (!reoStart) return; reoBegin(); reoPick(reoStart.card, reoStart.x, reoStart.y); }, 450);
});
window.addEventListener('pointermove', e => {
 if (reoDrag) { e.preventDefault(); reoMove(e.clientX, e.clientY); return; }
 if (reoStart && Math.hypot(e.clientX - reoStart.x, e.clientY - reoStart.y) > 10) { clearTimeout(reoTimer); reoStart = null; }
}, { passive: false });
const reoUp = () => { clearTimeout(reoTimer); reoStart = null; reoDrop(); };
window.addEventListener('pointerup', reoUp); window.addEventListener('pointercancel', reoUp);
document.addEventListener('touchmove', e => { if (reoDrag) e.preventDefault(); }, { passive: false });
$('#bBody').addEventListener('contextmenu', e => { if (owner && e.target.closest('.bk')) e.preventDefault(); });
$('#aBody').onclick = e => { if (e.target.closest('[data-up]')) return audioUpload(); const tc = e.target.closest('[data-tc]'); if (tc) return openTeacher(tc.dataset.tc); const a = e.target.closest('[data-al]'); if (a) return openAlbum(a.dataset.al, 'album'); const o = e.target.closest('[data-open]'); if (o) openAlbum('', o.dataset.open); };
$('#yBody').onclick = e => { const va = e.target.closest('[data-va]'); if (va) return openVAlbum(va.dataset.va); const m = e.target.closest('[data-ym]'); if (m) return ytMenu(m.dataset.ym); const y = e.target.closest('[data-y]'); if (y) ytOpen(y.dataset.y); };
$('#fab').onclick = () => { if (tab === 'books') bookForm(); else if (tab === 'audio') { const pg = $('#albumPage'); if (pg && pg.dataset.kind === 'album' && pg.dataset.id) tracksForm(pg.dataset.id); else audioUpload($('#tchPage') ? $('#tchPage').dataset.n : ''); } else ytForm(); };
$('#miniOpen').onclick = openPlayer;
$('#miniPlay').onclick = () => au.paused ? au.play() : au.pause();
$('#miniCv').onclick = openPlayer;
$('#miniPrev').onclick = () => au.currentTime > 5 ? (au.currentTime = 0) : nextT(-1);
$('#miniNext').onclick = () => nextT(1);
$('#miniQ').onclick = queueSheet;
/* the bar can be put away: the x on its corner, or a sideways swipe; nothing plays until a talk is picked again */
function closePlayer() {
 want = false; radio = false; sleepAt = 0;
 try { au.pause(); } catch (e) {} try { if (pre) pre.pause(); } catch (e) {}
 Q = []; qi = -1; LS.del('lastT'); msState('none');
 try { if ('mediaSession' in navigator) navigator.mediaSession.metadata = null; } catch (e) {}
 updPlayer(); homeSoon();
}
$('#miniX').innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg>';
$('#miniX').onclick = e => { e.stopPropagation(); closePlayer(); };
{ let x0 = null, y0 = 0, swiped = 0; const m = $('#mini');
  m.addEventListener('touchstart', e => { const p = e.touches[0]; x0 = p.clientX; y0 = p.clientY; }, { passive: true });
  m.addEventListener('touchend', e => { if (x0 == null) return; const p = e.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0; x0 = null; if (Math.abs(dx) > 90 && Math.abs(dy) < 50) { swiped = Date.now(); closePlayer(); } }, { passive: true });
  m.addEventListener('click', e => { if (Date.now() - swiped < 500) { e.stopPropagation(); e.preventDefault(); } }, true); }
$('#miniPrev').innerHTML = IC.prev; $('#miniNext').innerHTML = IC.next; $('#miniQ').innerHTML = IC.queue;
/* the bar stays on every page: above a page it sits where the tab bar would be */
new MutationObserver(() => document.body.classList.toggle('pgOn', !!document.querySelector('body > .page'))).observe(document.body, { childList: true });
window.addEventListener('online', async () => { await loadCatalog(); render(); });
window.addEventListener('offline', render);

/* ---------- start ---------- */
(async function start() {
 try { DL = new Set(await fkeys()); } catch (e) { DL = new Set(); }
 applyTsz();
 C = normalize(LS.get('cat', null) || defCat());
 render();
 await loadCatalog(); render();
 try { restoreLast(); } catch (e) {}
 openHash();
 window.addEventListener('hashchange', openHash);
 setTimeout(calNotice, 3300);
 if (dailyOn()) dailySync(false).catch(() => {});
 if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.open === 'news') newsSheet(); });
 if (owner && navigator.onLine) verifyKey(tok).then(ok => { if (!ok) toast(t('keyBad'), 6000); }).catch(() => {});
 if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
})();
