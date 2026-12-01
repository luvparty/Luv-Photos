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
  tickets: "https://luv.tickable.nl/",
  findTickets: "https://luv.tickable.nl/find-tickets",
  email: "info@luvparty.com",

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
       lines: ["LINE ONE.", "LINE TWO.", "LINE THREE."],
       ticketUrl: "https://luv.tickable.nl/...",   // the event's Tickable link
       embed: true,                      // true = tickets open inside the site
       poster: "assets/posters/edition-9.jpg",     // optional, portrait image
       colors: { bg: "#703C67", ink: "#F3E6D3", accent: "#F0C9A8" }
     }
     ------------------------------------------------------------------- */
  upcoming: [
    {
      id: "edition-9",
      teaser: true,
      edition: "09",
      title: "SOMETHING'S COMING...",
      text: "New nights for next semester are being planned right now. Dates land on Instagram first. Tell a friend to tell a friend.",
      lines: ["NEW SEASON.", "NEW NIGHTS.", "SAME LUV."],
      ticketUrl: "https://luv.tickable.nl/",
      embed: true,
      colors: { bg: "#B53A2D", ink: "#FFF1E4", accent: "#FFB3C7" }
    }
  ],

  /* -------------------------------------------------------------------
     PREVIOUS NIGHTS (newest first is not needed — the site sorts by date)

     photos: where the pictures live and what they are called.
       full:   folder with the big photos
       thumbs: folder with small versions (optional — the site uses the
               big ones if you leave this out, it is just slower)
       name:   the file name, with {n} where the number goes
       count:  how many photos (1, 2, 3 ... count)
       order:  OR a list of numbers if you want your own order
       cover:  which photo number to use on the home page card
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
        "Girly Pop moved into the club. Our favourite Café Hardt night, taken to Club Baron and made bigger: pop anthems, hot girl and heartbreak hits, and a night for girls to be girls."
      ],
      lines: ["LOUDER THAN EVER.", "THE SONGS YOU SCREAM IN YOUR BATHROOM,", "EVEN LOUDER ON THE DANCEFLOOR."],
      colors: { bg: "#EE7FB9", ink: "#2A0F2E", accent: "#6B2FA3" },
      photos: null
    },
    {
      id: "naughty-nightmare",
      edition: "07",
      title: "NAUGHTY NIGHTMARE",
      subtitle: "Halloween 2026 · 18+",
      date: "2026-10-28",
      time: "21:30 – 02:00",
      venue: "Café Hardt, Breda",
      summary: [
        "Halloween, LUV style. We transformed Café Hardt into a spooky, sexy and chaotic naughty nightmare: costumes a must, one-night-only Halloween drinks, and free blood bags for everyone who arrived early."
      ],
      lines: ["SEXY COSTUMES.", "SCARY VIBES.", "BAD DECISIONS."],
      colors: { bg: "#3B1557", ink: "#FFE9D6", accent: "#FF7A1A" },
      photos: null
    },
    {
      id: "rihanna-vs-beyonce",
      edition: "06",
      title: "RIHANNA VS BEYONCÉ",
      subtitle: "LUV is back",
      date: "2026-10-07",
      time: "21:30 – 02:00",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "The first night after the summer break. Rihanna vs Beyoncé and every hot girl hit in between, all wrapped up in a cosy Dutch café. Early tickets went first, then the rest followed."
      ],
      lines: ["LOUD MUSIC.", "GOOD LOOKS.", "BAD DECISIONS.", "PICK YOUR SIDE."],
      colors: { bg: "#703C67", ink: "#F3E6D3", accent: "#F0C9A8" },
      photos: null
    },
    {
      id: "ready-4-summer",
      edition: "05",
      title: "READY 4 SUMMER",
      subtitle: "Summer 2K26 starts here",
      date: "2026-06-10",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "The last night before the summer break. Pool inflatables, airport-style wall quotes and a café ready for take-off. We released extra tickets because you asked, and it still sold out."
      ],
      lines: ["FINAL BOARDING CALL", "FOR BAD DECISIONS."],
      colors: { bg: "#FFC93C", ink: "#4A1A00", accent: "#FF5A1F" },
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
        "LUV's first night in a real club. One big blowout before the summer: international DJs all night long, Euro pop, 2000s throwbacks, Spanish hits, reggaeton, R&B and hip hop."
      ],
      lines: ["THE MUSIC YOU WANT.", "THE DRINKS YOU NEED.", "THE PEOPLE YOU MEET."],
      colors: { bg: "#782C56", ink: "#FBE3D6", accent: "#E8916F" },
      photos: null
    },
    {
      id: "girly-pop-vol-2",
      edition: "03",
      title: "SING IT LOUDER",
      subtitle: "Girly Pop Vol. 2",
      date: "2026-04-22",
      venue: "Café Hardt, Breda",
      soldOut: "SOLD OUT",
      summary: [
        "Girly Pop came back, and we sang it louder than before, just the way LUV likes it. Same café, more besties, every lyric screamed a little harder."
      ],
      lines: ["SING IT LOUD.", "DANCE LIKE CRAZY.", "LOVE THE MOMENT."],
      colors: { bg: "#F7B6CE", ink: "#4A0E2B", accent: "#C2185B" },
      photos: null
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
        "The very first Girly Pop Night. Pop anthems, heartbreak hits and main character energy in a cosy Dutch café full of balloons, artist posters and lyrics on the TVs.",
        "Wild, fun, girly and chaotic. It sold out 10 days early."
      ],
      lines: ["YOU'RE YOUNG ONCE.", "SING YOUR HEART OUT ON A WEDNESDAY.", "TALK ABOUT IT, HUNGOVER, ON THURSDAY!"],
      colors: { bg: "#B5202B", ink: "#FFE6E1", accent: "#FF9EC0" },
      photos: {
        full: "photos/full/",
        thumbs: "photos/thumbs/",
        name: "LUV_250326 ({n}).jpg",
        order: [27, 33, 25, 26, 5, 10, 2, 13, 14, 15, 16, 18, 19,
                28, 29, 30, 31, 32, 34, 35, 36, 53, 47, 48, 49, 50, 51, 52,
                54, 55, 56, 57, 58, 59, 60, 6, 61, 62, 45, 46, 44, 43, 42,
                41, 40, 39, 38, 37, 22, 21, 20, 7, 17, 8, 1, 3, 4],
        cover: 27,
        zip: "" // optional: a link to one .zip with every photo
      }
    },
    {
      id: "new-year-same",
      edition: "01",
      title: "NEW YEAR SAME SH*T",
      subtitle: "International party · Where it started",
      date: "2026-01-22",
      venue: "Café Bruxxels, Breda",
      summary: [
        "The first LUV party ever. A big international night at Café Bruxxels to open 2026, for everyone who chose Breda."
      ],
      lines: ["PARTY ON A THURSDAY!", "TALK ABOUT IT ON FRIDAY!"],
      colors: { bg: "#D9343F", ink: "#FFE3EA", accent: "#FFB0CB" },
      photos: null
    }
  ],

  /* Lines that scroll across the home page */
  marquee: [
    "WEDNESDAY CAN BE FRIDAY",
    "SING IT LOUD",
    "DANCE LIKE CRAZY",
    "LOVE THE MOMENT",
    "PHOTO EVIDENCE MAY BE USED AGAINST YOU TOMORROW",
    "TOO CUTE TO STAY HOME",
    "YOU WILL NEVER BE THIS YOUNG AND HOT AGAIN",
    "WE LUV YOU XO"
  ]
};
