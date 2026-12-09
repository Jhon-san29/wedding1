/* =====================================================================
   DATA FILE for 07-iphone-invitation.html
   THIS IS THE ONLY FILE YOU EDIT for names, date, venue, phone, texts and media paths.
   Keep it in the SAME FOLDER as 07-iphone-invitation.html. It is plain text: open it in any text editor.
   Only change text inside "quotes". Do not delete commas, quotes or brackets.
   Phone numbers: use the + country code form, for example +959123456789.
   ===================================================================== */
/* ==================================================================
   GUIDE: DETAILS - edit text inside "quotes" only. Keep commas and quotes.
   ================================================================== */
const C={
  groom:"မောင်စည်သူ", bride:"မခင်သဇင်",        /* GUIDE: names (Burmese) */
  date:"2027-02-14T11:00:00",                  /* GUIDE: wedding date and time YYYY-MM-DDTHH:MM:SS. Drives the Calendar app and widgets */
  dateText:"၂၀၂၇ ခုနှစ်၊ ဖေဖော်ဝါရီလ ၁၄ ရက်",   /* GUIDE: date shown as text */
  timeText:"နံနက် ၁၁:၀၀ နာရီ",                 /* GUIDE: time shown as text */
  dress:"အဖြူရောင် သို့မဟုတ် ရွှေရောင်သဘောဝတ်စုံ", /* GUIDE: dress code */
  venue:"ပန်းဥယျာဉ်ခန်းမကြီး", addr:"၁၂၃ ကမ်းနားလမ်း၊ ရန်ကုန်မြို့", /* GUIDE: venue name and address */
  mapQ:"Garden Grand Hall Yangon",            /* GUIDE: text searched on Google Maps (English name + city) */
  phone:"+959000000000",                      /* GUIDE: WhatsApp number that receives RSVPs (country code, digits) */
  contacts:[{n:"သတို့သား မောင်စည်သူ",p:"+959000000001"},{n:"သတို့သမီး မခင်သဇင်",p:"+959000000002"}], /* GUIDE: Phone app list. Copy a line to add a person */
  events:[{t:"မင်္ဂလာဆောင် အခမ်းအနား",tm:"နံနက် ၁၁:၀၀ – ၁၃:၀၀"},{t:"ညစာစားပွဲ",tm:"ညနေ ၅:၀၀ – ၈:၀၀"}], /* GUIDE: events shown in Calendar */
  notes:["ဤမင်္ဂလာနေ့ရက်ကို မိသားစုနှင့် မိတ်ဆွေများနှင့်အတူ ဆင်နွှဲလိုပါသဖြင့် လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။","သင်တို့လာရောက်ကြခြင်းသည် ကျွန်ုပ်တို့၏ မင်္ဂလာနေ့ကို ပိုမိုပြည့်စုံစေမည် ဖြစ်ပါသည်။"], /* GUIDE: Notes app paragraphs */
  chat:[{s:0,t:"ဖိတ်စာပို့ပြီးပြီလား?"},{s:1,t:"ပို့ပြီးပါပြီ။ လာမယ့်သူတွေကို စောင့်နေပါတယ်။"},{s:0,t:"ရက်စွဲမမေ့ပါနဲ့နော်။"},{s:1,t:"ဧည့်သည်အားလုံးကို ကြိုဆိုပါတယ်။"}], /* GUIDE: Messages chat. s=1 is the groom (green bubble), s=0 the bride */
  gift:{title:"လက်ဆောင်ပေးလိုပါက",name:"မောင်စည်သူ",acc:"KBZ Pay · 09 000 000 000"}, /* GUIDE: Wallet gift info and QR image */
  video:"video/prewedding.mp4", music:"audio/music.mp3", /* GUIDE: media files */
  /* GUIDE: TEXTS - every label on the page */
  t:{inv:"မင်္ဂလာဆောင်ဖိတ်စာ",pl1:"ဖိတ်စာကို ဖွင့်ရန်",pl2:"ညာဘက်သို့ ပွတ်ဆွဲပါ",
     cal:"ပြက္ခဒိန်",map:"မြေပုံ",notes:"မှတ်စု",photos:"ဓာတ်ပုံ",video:"ဗီဒီယို",msg:"မက်ဆေ့ချ်",phone:"ဖုန်း",call:"ခေါ်ဆိုရန်",noPhotos:"photos ဖိုလ်ဒါထဲသို့ 1.jpg၊ 2.jpg၊ 3.jpg ... အမည်ဖြင့် ဓာတ်ပုံများ ထည့်ပါ။",noQr:"QR ဖိုလ်ဒါထဲသို့ qr.png အမည်ဖြင့် QR ပုံ ထည့်ပါ။",rsvp:"တက်ရောက်မည်",wallet:"ပိုက်ဆံအိတ်",
     openMaps:"Google Maps ဖွင့်ရန်",noVideo:"ဗီဒီယိုဖိုင် မတွေ့ပါ",
     fName:"အမည်",fAt:"တက်ရောက်မလား?",yes:"တက်ရောက်မည်",no:"မတက်ရောက်နိုင်ပါ",fGuests:"လူဦးရေ",fWish:"ဆုတောင်းစာ",send:"WhatsApp ဖြင့် ပို့မည်",
     dressL:"ဝတ်စုံ",placeL:"နေရာ",dateL:"နေ့ရက်"},
  mon:["ဇန်နဝါရီ","ဖေဖော်ဝါရီ","မတ်","ဧပြီ","မေ","ဇွန်","ဇူလိုင်","ဩဂုတ်","စက်တင်ဘာ","အောက်တိုဘာ","နိုဝင်ဘာ","ဒီဇင်ဘာ"],
  wd:["နွေ","လာ","ဂါ","ဟူး","တေး","ကြာ","နေ"]
};
