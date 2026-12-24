// =========================================================
// FESTIVAL CALENDAR  (data only: edit this file, nothing else)
//
// FIXED    same date every year             from / to: "MM-DD"
// MOVABLE  follows the moon or panchangam   dates: { year: { from, to, check } }
//
//   from / to   both days are included. Leave out `to` for a one-day festival.
//               A festival may run past 31 December (from: "12-30", to: "01-02").
//   before      how many days early the quieter "coming soon" look starts.
//               Leave it out to use DAYS_BEFORE below; 0 means none.
//   days        a different name for each day of a longer festival
//   check       a note when calendars disagree or the date depends on the moon.
//               Confirm these closer to the day. (Shown in the date tester.)
//   look        colours and decorations (see LOOKS in hero.js).
//               Leave it out for solemn days: no decorations or animation.
//   chip        the second hero chip      leo: what the office pet says
//
// ADDING A NEW YEAR: each December, look up the new dates in a Telugu panchangam and
// add e.g. 2028: { from: "2028-03-27" } to each MOVABLE festival. A year that is not
// listed simply shows nothing, so an old date is never reused by mistake.
//
// 2027 dates checked on 23 Dec 2026 against drikpanchang.com (Telugu calendar),
// telugupanchangamdaily.com, thetelugucalendar.com, vedangam.org and hindu-blog.com.
// =========================================================
window.ND_FESTIVALS = {
  // The lead-up starts this many days before a festival: 1 January → from 30 December.
  // Solemn days (no `look`) never get a lead-up.
  DAYS_BEFORE: 2,

  // The two chips on an ordinary day
  normalChips: [
    { icon: "medal", text: "15 Years of Trust", action: "trust" },
    { icon: "pin", text: "Kakinada's Printing Partner", action: "map" }
  ],

  FIXED: [
    { name: "New Year", from: "01-01", look: "party", icon: "spark", chip: "Here's to a bright start", leo: "New year, new banner? Let's print it!" },
    { name: "Republic Day", from: "01-26", look: "india", icon: "flag", chip: "Proud to be Indian", leo: "Jai Hind! Need a banner for the event?" },
    { name: "Ambedkar Jayanti", from: "04-14", look: "flowers", icon: "book", chip: "Honouring Dr. B. R. Ambedkar", leo: "Jai Bhim! We print Jayanti banners too." },
    { name: "Independence Day", from: "08-15", look: "india", icon: "flag", chip: "Saluting our nation", leo: "Jai Hind! Need a banner for the event?" },
    { name: "Gandhi Jayanti", from: "10-02", look: "india", icon: "glasses", chip: "Remembering the Mahatma", leo: "Truth and peace to everyone today." },
    { name: "Christmas", from: "12-25", look: "xmas", icon: "tree", chip: "Joy to you and your family", leo: "Merry Christmas! Star banners, anyone?" },
    { name: "New Year's Eve", from: "12-31", before: 0, look: "party", icon: "spark", chip: "See you on the other side", leo: "Party tonight? Your banner starts at ₹100." }
  ],

  MOVABLE: [
    { name: "Sankranti", days: ["Bhogi", "Sankranti", "Kanuma"], look: "kites", icon: "kite", chip: "Wishing you a rich harvest", leo: "Look up, kites everywhere!",
      dates: { 2027: { from: "2027-01-14", to: "2027-01-16" } } },
    { name: "Vasant Panchami", look: "flowers", icon: "flower", chip: "Blessings of learning", leo: "A lovely day to start something new.",
      dates: { 2027: { from: "2027-02-11" } } },
    { name: "Ratha Saptami", look: "flowers", icon: "sun", chip: "Light and good health to all", leo: "Good morning, sunshine!",
      dates: { 2027: { from: "2027-02-13" } } },
    { name: "Maha Shivaratri", look: "shiva", icon: "trident", chip: "Om Namah Shivaya", leo: "Staying up tonight? So am I.",
      dates: { 2027: { from: "2027-03-06" } } },
    { name: "Ramzan Eid", look: "eid", icon: "moon", chip: "Peace and joy to your home", leo: "Eid Mubarak from all of us!",
      dates: { 2027: { from: "2027-03-10", check: "Depends on moon sighting: could be 9, 10 or 11 March" } } },
    { name: "Holi", look: "holi", icon: "drop", chip: "Fill the day with colour", leo: "Colour is our favourite thing. Happy Holi!",
      dates: { 2027: { from: "2027-03-22", check: "Some government holiday lists show 23 March" } } },
    { name: "Good Friday", icon: "dove", chip: "Wishing you peace today", leo: "We're here if you need us.",
      dates: { 2027: { from: "2027-03-26" } } },
    { name: "Ugadi", look: "ugadi", icon: "leaf", chip: "A sweet new year to you", leo: "Ugadi Subhakankshalu! Pachadi first, printing next.",
      dates: { 2027: { from: "2027-04-07" } } },
    { name: "Sri Rama Navami", look: "flowers", icon: "bow", chip: "Jai Sri Ram", leo: "Panakam, vadapappu and a big pandal banner!",
      dates: { 2027: { from: "2027-04-15" } } },
    { name: "Akshaya Tritiya", look: "flowers", icon: "pot", chip: "May your good fortune grow", leo: "A lucky day to launch your shop board.",
      dates: { 2027: { from: "2027-05-09", check: "One Telugu calendar shows 8 May" } } },
    { name: "Bakrid", look: "eid", icon: "moon", chip: "Peace and joy to your home", leo: "Eid Mubarak from all of us!",
      dates: { 2027: { from: "2027-05-17", check: "Depends on moon sighting: could be 16, 17 or 18 May" } } },
    { name: "Narasimha Jayanti", look: "flowers", icon: "flower", chip: "Strength and protection to all", leo: "Wishing you a blessed day!",
      dates: { 2027: { from: "2027-05-18", check: "Some calendars show 19 May" } } },
    { name: "Muharram", icon: "moon", chip: "With respect and remembrance", leo: "We're here if you need us.",
      dates: { 2027: { from: "2027-06-16", check: "Depends on moon sighting: could be 15, 16 or 17 June" } } },
    { name: "Toli Ekadashi", look: "flowers", icon: "flower", chip: "The festive season begins", leo: "Festival season is here. Book your banners early!",
      dates: { 2027: { from: "2027-07-14" } } },
    { name: "Guru Purnima", look: "flowers", icon: "book", chip: "Thank you to every teacher", leo: "Who taught you something great?",
      dates: { 2027: { from: "2027-07-18" } } },
    { name: "Varalakshmi Vratam", look: "flowers", icon: "pot", chip: "Prosperity to every home", leo: "Wishing your family every blessing!",
      dates: { 2027: { from: "2027-08-13" } } },
    { name: "Krishna Janmashtami", look: "krishna", icon: "feather", chip: "Hare Krishna", leo: "Who took the butter? Not me.",
      dates: { 2027: { from: "2027-08-25", check: "Several calendars show 24 August" } } },
    { name: "Vinayaka Chavithi", look: "ganesh", icon: "modak", chip: "Ganapati Bappa Morya", leo: "Need a pandal banner? Tell me the size!",
      dates: { 2027: { from: "2027-09-04" } } },
    { name: "Dasara", days: ["Durga Ashtami", "Mahanavami", "Vijayadashami"], look: "flowers", icon: "trident", chip: "Victory to all that is good", leo: "Dasara wishes! Festival flex is our speciality.",
      dates: { 2027: { from: "2027-10-07", to: "2027-10-09", check: "One calendar shows Vijayadashami on 10 October" } } },
    { name: "Deepavali", days: ["Naraka Chaturdashi", "Deepavali"], look: "lights", icon: "diya", chip: "May your home glow", leo: "Lights on! Happy Deepavali!",
      dates: { 2027: { from: "2027-10-28", to: "2027-10-29" } } },
    { name: "Nagula Chavithi", look: "flowers", icon: "flower", chip: "Blessings to your family", leo: "Wishing you a blessed day!",
      dates: { 2027: { from: "2027-11-02" } } },
    { name: "Karthika Pournami", look: "lights", icon: "diya", chip: "365 lamps, endless light", leo: "So many lamps tonight. Beautiful!",
      dates: { 2027: { from: "2027-11-14" } } }
  ]
};
