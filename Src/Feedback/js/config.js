/* Everything the shop may want to change lives here: link and questions. */
(function (root) {
  const ND = (root.ND = root.ND || {});

  ND.config = {
    googleReviewsUrl:
      "https://www.google.com/maps/place/NAGARJUNA+DIGITALS/@16.9505531,82.2366489,15z/data=!4m8!3m7!1s0x3a3827c65ad90f95:0xfbce4437a2dbfd53!8m2!3d16.9505531!4d82.2366489!9m1!1b1!16s%2Fg%2F11g1dt2310?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",

    // Shop's WhatsApp number: country code then number, digits only (91XXXXXXXXXX).
    // The WhatsApp button stays hidden while this is empty.
    whatsappNumber: "",

    // Option ids are used by js/reviews.js to choose matching sentences.
    // `pet` is the pose the mascot takes when the option is tapped.
    questions: [
      {
        id: "service",
        title: "Were you satisfied with our service?",
        options: [
          { id: "great", emoji: "😍", label: "Very satisfied", pet: "jump" },
          { id: "good", emoji: "🙂", label: "Satisfied", pet: "wink" },
          { id: "okay", emoji: "😐", label: "It was okay", pet: "think" },
          { id: "poor", emoji: "🙁", label: "Not satisfied", pet: "sorry" },
        ],
      },
      {
        id: "recommend",
        title: "Would you recommend our shop to your friends?",
        options: [
          { id: "yes", emoji: "🤝", label: "Yes, definitely", pet: "jump" },
          { id: "probably", emoji: "👍", label: "Yes, probably", pet: "wink" },
          { id: "unsure", emoji: "🤔", label: "Not sure yet", pet: "think" },
          { id: "no", emoji: "👎", label: "No", pet: "sorry" },
        ],
      },
      {
        id: "print",
        title: "How was our printing quality and pricing?",
        options: [
          { id: "both", emoji: "✨", label: "Great quality, fair price", pet: "jump" },
          { id: "quality", emoji: "🎨", label: "Great quality, price a bit high", pet: "wink" },
          { id: "price", emoji: "🏷️", label: "Good price, quality was average", pet: "think" },
          { id: "neither", emoji: "🛠️", label: "Both could be better", pet: "sorry" },
        ],
      },
    ],

    // Any of these answers leads to the "we will improve" screen.
    unhappyAnswers: { service: "poor", recommend: "no", print: "neither" },
  };
})(globalThis);
