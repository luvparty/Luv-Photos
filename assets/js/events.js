/* =====================================================================
   LUV — THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------
   Everything on the website (next event, previous nights, photo
   galleries) is built from this file. Change it, save, upload to
   GitHub, and the site updates in about a minute.

   See README.md for step-by-step instructions.
   ===================================================================== */

window.LUV = {

  instagram: "https://www.instagram.com/luv.nl_/",
  instagramHandle: "@luv.nl_",
  tiktok: "https://www.tiktok.com/@luv.nl_",
  tiktokHandle: "@luv.nl_",
  tickets: "https://luv.tickable.nl/tickets",
  findTickets: "https://luv.tickable.nl/find-tickets",
  email: "info@luvparty.com",

  /* Shown on the About page. Update when you have the new total. */
  ticketsSold: "1,000+",

  /* -------------------------------------------------------------------
     HOME PAGE PHOTOS (the polaroids that swivel round, in this order)
     Files are in assets/home/. "event" sets the date + handwritten name.
     ------------------------------------------------------------------- */
  homePhotos: [
    { src: "assets/home/1.jpg",  event: "girly-pop-xxl" },
    { src: "assets/home/4.jpg",  event: "meet-me-in-da-club" },
    { src: "assets/home/9.jpg",  event: "girly-pop-vol-1" },
    { src: "assets/home/7.jpg",  event: "new-year-same" },
    { src: "assets/home/2.jpg",  event: "girly-pop-xxl" },
    { src: "assets/home/5.jpg",  event: "meet-me-in-da-club" },
    { src: "assets/home/10.jpg", event: "girly-pop-vol-1" },
    { src: "assets/home/8.jpg",  event: "new-year-same" },
    { src: "assets/home/3.jpg",  event: "girly-pop-xxl" },
    { src: "assets/home/6.jpg",  event: "meet-me-in-da-club" },
    { src: "assets/home/11.jpg", event: "girly-pop-vol-1" },
    { src: "assets/home/12.jpg", event: "girly-pop-vol-1" }
  ],

  /* -------------------------------------------------------------------
     NEXT UP
     The first item here is shown big on the home page.
     Leave a "teaser" item in when no date is announced yet.

     A real event looks like this (copy it, fill it in, delete the teaser):

     {
       id: "edition-9",                 // short name, no spaces
       edition: "09",
       title: "YOUR EVENT NAME",
       subtitle: "Girly Pop Vol. 4",    // optional
       date: "2027-02-10",              // YYYY-MM-DD
       time: "21:30 – 02:00",
       venue: "Café Hardt, Breda",
       text: "Two or three short lines about the night.",
       lines: ["LINE ONE.", "LINE TWO."],          // optional
       ticketUrl: "https://luv.tickable.nl/...",   // the event's Tickable link
       embed: true,                      // true = tickets open inside the site
       poster: "assets/posters/edition-9.jpg",     // optional
       colors: { bg: "#703C67", ink: "#F3E6D3", accent: "#F0C9A8" }  // from the poster
     }
     ------------------------------------------------------------------- */
  upcoming: [
    {
      id: "ciao-2026",
      edition: "09",
      title: "CIAO 2026",
      subtitle: "One last party to say bye",
      date: "2026-12-15",
      time: "21:30 – 02:00",
      venue: "Café Hardt, Breda",
      lines: ["ONE MORE NIGHT OUT.", "ONE LAST BAD DECISION", "BEFORE THE YEAR ENDS."],
      text: [
        "One last party. We want to say bye to 2026. It's last minute, spontaneous and it needs you. Tell your friends.",
        "Drink deals for the goodbyes. People you'll miss over Christmas.",
        "We neeeeeed to sell out in 48 hours to make it happen. No sell out = no party = full refund. No risk. Only FOMO. Are you in?"
      ],
      small: "18+ | VERY LIMITED TICKETS | FULL = FULL | BRING UR ID!!",
      ticketUrl: "https://luv.tickable.nl/tickets",
      embed: true,
      poster: "assets/posters/ciao-2026.jpg",
      colors: { bg: "#93324A", ink: "#FCEBDD", accent: "#F2D26B" }
    }

    /* When no date is announced, use a teaser instead:
    {
      id: "edition-10", teaser: true, edition: "10",
      title: "SOMETHING'S COMING...",
      text: "New nights and events are being planned right now. Dates are released on Instagram first.",
      colors: { bg: "#B53A2D", ink: "#FFF1E4", accent: "#FFB3C7" }
    }
    */
  ],

  /* -------------------------------------------------------------------
     PREVIOUS NIGHTS (the site sorts them by date)

     poster: the poster image (also sets the look of the page)
     photos: where the pictures live
       full / thumbs: folders with big and small versions (1.jpg, 2.jpg ...)
       count:  how many photos
       cover:  photo number used on the card and the top of the page
       picks:  two more photo numbers shown at the top of the page
     reel: the code from an Instagram reel link
           instagram.com/reel/THIS-PART/
     ------------------------------------------------------------------- */
  events: [
    {
      id: "girly-pop-xxl",
      edition: "08",
      title: "GIRLY POP NIGHT XXL",
      subtitle: "Girly Pop Vol. 3 · Louder than ever",
      date: "2026-11-26",
      time: "22:30 – 04:00",
      venue: "Club Baron, Breda",
      summary: [
        "Girly Pop Night got bigger this time. We moved from the café to the club! All your favourite pop songs, heartbreak hits and a night for the girls to HAVE FUN!",
        "We gave it a touch of LUV too, with draping, our favourite colours, balloons, vinyls and more!"
      ],
      lines: ["THE SONGS YOU SCREAM IN YOUR BATHROOM,", "EVEN LOUDER ON THE DANCEFLOOR."],
      colors: { bg: "#BC4AA6", ink: "#FFF0F0", accent: "#FBE0E6" },
      poster: "assets/posters/girly-pop-xxl.jpg",
      reel: "Dgcqcz5tOwO",
      photos: { full: "photos/girly-pop-xxl/full/", thumbs: "photos/girly-pop-xxl/thumbs/", name: "{n}.jpg", count: 69, cover: 1, picks: [11, 19] }
    },
    {
      id: "naughty-nightmare",
      edition: "07",
      title: "NAUGHTY NIGHTMARE",
      subtitle: "Halloween 2026",
      date: "2026-10-28",
      time: "21:30 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "Halloween, LUV style. We transformed Café Hardt into a spooky, sexy and chaotic naughty nightmare: one-night-only Halloween drinks, free blood bags for everyone who arrived early, and a huge spider on the wall."
      ],
      lines: ["SEXY COSTUMES.", "SCARY VIBES.", "BAD DECISIONS."],
      colors: { bg: "#230D03", ink: "#F5E6D6", accent: "#F47A20" },
      poster: "assets/posters/naughty-nightmare.jpg",
      photos: { full: "photos/naughty-nightmare/full/", thumbs: "photos/naughty-nightmare/thumbs/", name: "{n}.jpg", count: 31, cover: 1, picks: [8, 12] }
    },
    {
      id: "rihanna-vs-beyonce",
      edition: "06",
      title: "RIHANNA VS BEYONCÉ",
      subtitle: "LUV came back after a long summer.",
      date: "2026-10-07",
      time: "21:30 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "The first night after the summer break. Rihanna vs Beyoncé and every hot girl hit in between. Sold out and packed. Everyone was sun-kissed.",
        "We missed the parties, but summer 2026 was one for the books too. So many stories."
      ],
      lines: ["LOUD MUSIC.", "GOOD LOOKS.", "BAD DECISIONS.", "PICK YOUR SIDE."],
      colors: { bg: "#713255", ink: "#F8E6E2", accent: "#EDBBD0" },
      poster: "assets/posters/rihanna-vs-beyonce.jpg",
      photos: null
    },
    {
      id: "ready-4-summer",
      edition: "05",
      title: "READY 4 SUMMER",
      subtitle: "Summer 2K26 starts here",
      date: "2026-06-10",
      time: "21:00 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "The last night before the summer break. Pool inflatables, ice lollies and a party because you asked. We only did this for you.",
        "We released extra tickets, and it still sold out."
      ],
      lines: ["FINAL BOARDING CALL", "FOR BAD DECISIONS."],
      colors: { bg: "#CE482E", ink: "#FFF3E6", accent: "#FFE11A" },
      poster: "assets/posters/ready-4-summer.jpg",
      photos: null
    },
    {
      id: "meet-me-in-da-club",
      edition: "04",
      title: "MEET ME IN DA CLUB",
      subtitle: "International takeover",
      date: "2026-05-14",
      time: "22:30 – 04:00",
      venue: "Club Baron, Breda",
      summary: [
        "LUV left the café and went clubbing. Something we don't do enough, or properly.",
        "One big blowout before the summer: international DJs all night long, Euro pop, 2000s throwbacks, Spanish hits, reggaeton, R&B and hip hop."
      ],
      lines: ["THE MUSIC YOU WANT.", "THE DRINKS YOU NEED.", "THE PEOPLE YOU MEET."],
      colors: { bg: "#742041", ink: "#FFFFFF", accent: "#F3C6D6" },
      poster: "assets/posters/meet-me-in-da-club.jpg",
      photos: { full: "photos/meet-me-in-da-club/full/", thumbs: "photos/meet-me-in-da-club/thumbs/", name: "{n}.jpg", count: 78, cover: 1, picks: [34, 21] }
    },
    {
      id: "girly-pop-vol-2",
      edition: "03",
      title: "SING IT LOUDER",
      subtitle: "Girly Pop Vol. 2",
      date: "2026-04-22",
      time: "21:00 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "Girly Pop came back, and we sang it louder than before, just the way LUV likes it. Same café, more besties, every lyric screamed a little harder.",
        "It was insanely packed."
      ],
      lines: ["SING IT LOUD.", "DANCE LIKE CRAZY.", "LOVE THE MOMENT."],
      colors: { bg: "#BB3E71", ink: "#FFF0EA", accent: "#FBD7D0" },
      poster: "assets/posters/girly-pop-vol-2.jpg",
      photos: { full: "photos/girly-pop-vol-2/full/", thumbs: "photos/girly-pop-vol-2/thumbs/", name: "{n}.jpg", count: 55, cover: 1, picks: [45, 20] }
    },
    {
      id: "girly-pop-vol-1",
      edition: "02",
      title: "SING YOUR HEART OUT",
      subtitle: "Girly Pop Vol. 1",
      date: "2026-03-25",
      time: "21:00 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT 10 DAYS EARLY",
      summary: [
        "The very first Girly Pop Night. Pop anthems, heartbreak hits and girly energy in a cosy Dutch café full of balloons, artist posters and lyrics on the TVs.",
        "Wild, fun, girly and chaotic. It sold out 10 days early."
      ],
      lines: ["YOU'RE YOUNG ONCE.", "SING YOUR HEART OUT ON A WEDNESDAY.", "TALK ABOUT IT, HUNGOVER, ON THURSDAY!"],
      colors: { bg: "#C05478", ink: "#FFF0E8", accent: "#FFE0E3" },
      poster: "assets/posters/girly-pop-vol-1.jpg",
      photos: { full: "photos/girly-pop-vol-1/full/", thumbs: "photos/girly-pop-vol-1/thumbs/", name: "{n}.jpg", count: 39, cover: 1, picks: [18, 31] }
    },
    {
      id: "new-year-same",
      edition: "01",
      title: "NEW YEAR SAME SH*T",
      subtitle: "International party · Where it started",
      date: "2026-01-22",
      time: "22:00 – 04:00",
      venue: "Café Bruxelles, Breda",
      summary: [
        "The first LUV party ever. A big international night at Café Bruxelles to open 2026, for everyone who chose Breda."
      ],
      lines: ["PARTY ON A THURSDAY!", "TALK ABOUT IT ON FRIDAY!"],
      colors: { bg: "#B43A2C", ink: "#FFF1E4", accent: "#F8D3C3" },
      poster: "assets/posters/new-year-same.jpg",
      photos: { full: "photos/new-year-same/full/", thumbs: "photos/new-year-same/thumbs/", name: "{n}.jpg", count: 51, cover: 1, picks: [42, 28] }
    }
  ],

  /* Lines that scroll across the home page */
  marquee: [
    "WEDNESDAY CAN BE FRIDAY",
    "SING IT LOUD",
    "DANCE LIKE CRAZY",
    "LOVE THE MOMENT",
    "TOO CUTE TO STAY HOME",
    "YOU WILL NEVER BE THIS YOUNG AND HOT AGAIN",
    "WE LUV YOU XO"
  ]
};
