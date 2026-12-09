/* =====================================================================
   DATA FILE for 05-lantern-night.html
   THIS IS THE ONLY FILE YOU EDIT for names, date, venue, phone, texts and media paths.
   Keep it in the SAME FOLDER as 05-lantern-night.html. It is plain text: open it in any text editor.
   Only change text inside "quotes". Do not delete commas, quotes or brackets.
   Phone numbers: use the + country code form, for example +959123456789.
   ===================================================================== */
/* ==================================================================
   GUIDE: DETAILS  (change everything about the couple here)
   Only edit the text inside the "quotes". Keep commas and quotes.
   ================================================================== */
const C={
  groom:"Arjun",                         /* GUIDE: groom first name */
  bride:"Meera",                         /* GUIDE: bride first name */
  gp:"Son of Mr. & Mrs. Kumar",          /* GUIDE: groom's parents line */
  bp:"Daughter of Mr. & Mrs. Nair",      /* GUIDE: bride's parents line */
  date:"2027-02-14T11:00:00",            /* GUIDE: wedding date+time, format YYYY-MM-DDTHH:MM:SS (24 hour). Drives countdown and calendar button */
  msg:"With the blessings of our elders, we joyfully invite you to share in the happiness of our wedding day.", /* GUIDE: invitation message */
  venue:"The Grand Palace Convention Hall",          /* GUIDE: venue name */
  addr:"12 Lake View Road, Your City, State 000000", /* GUIDE: venue address shown on page */
  mapQ:"The Grand Palace Convention Hall Your City", /* GUIDE: text searched on Google Maps (venue + city works best) */
  phone:"+919999999999",                 /* GUIDE: phone with country code, digits only after +. Used by Call button and WhatsApp RSVP */
  phoneShow:"+91 99999 99999",           /* GUIDE: phone as displayed to guests */
  events:[                               /* GUIDE: events list. t=title, d=date line. Copy a line to add, delete a line to remove */
    {t:"Haldi",d:"12 Feb 2027 · 10:00 AM"},
    {t:"Sangeet",d:"13 Feb 2027 · 7:00 PM"},
    {t:"Wedding",d:"14 Feb 2027 · 11:00 AM"},
    {t:"Reception",d:"14 Feb 2027 · 7:30 PM"}
  ],
  /* GUIDE: MEDIA. Pictures are NOT listed here: put them in the photos folder named 1.jpg, 2.jpg, 3.jpg ... (see media.js). Music and video file names: */
  music:"audio/music.mp3",
  video:"video/prewedding.mp4",
};
