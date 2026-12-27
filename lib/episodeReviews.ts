// Add new episode reviews here. Key: "drama-slug/episode-number"
export type EpisodeReview = {
  title: string;
  intro: string;
  sections: { heading: string; text: string }[];
  highlights: { label: string; text: string }[];
  faqs: { q: string; a: string }[];
};

// key format: "drama-slug/episode-number"
export const episodeReviews: Record<string, EpisodeReview> = {
  "crash-landing-on-you/1": {
    title: "Crash Landing on You Episode 1 Summary & Review: A Storm That Changes Everything",
    intro:
      "Crash Landing on You begins with a mix of glamour, family rivalry, and an unexpected twist of fate that brings two people from completely different worlds together. The premiere sets the emotional and dramatic tone of the series right from the opening scenes.",
    sections: [
      {
        heading: "Yoon Se-ri’s Life in Seoul",
        text: "Yoon Se-ri (Son Ye-jin) is a sharp, independent, and wealthy South Korean businesswoman who runs her own successful fashion and beauty brand, Seri’s Choice. Despite coming from a powerful chaebol family, she has built her empire on her own terms. At a tense family dinner, her father, the chairman of Queens Group, shocks his sons by naming Se-ri as his successor, sparking jealousy and resentment among her brothers.",
      },
      {
        heading: "The Paragliding Accident",
        text: "The very next day, Se-ri decides to personally test a new line of paragliding gear for her company. While she is in mid-air, a sudden, freak tornado hits the area and sweeps her completely off course. Knocked unconscious by the storm, she wakes up suspended in a tree, only to realize she has crossed the border into North Korea.",
      },
      {
        heading: "Meeting Captain Ri Jeong-hyeok",
        text: "Meanwhile, at the Demilitarized Zone (DMZ), North Korean Army Captain Ri Jeong-hyeok (Hyun Bin) is on patrol with his squad after dealing with a tense standoff involving grave robbers. While inspecting storm damage along the border, Jeong-hyeok spots Se-ri tangled in the trees. When she learns she is in North Korea, Se-ri panics and runs away. In the chaos, Jeong-hyeok accidentally steps on a hidden landmine, freezing him in place and giving Se-ri a head start to escape toward what she believes is South Korea.",
      },
      {
        heading: "A Wrong Turn Into North Korea",
        text: "Running blindly through the night, Se-ri thinks she has made it back home, until she stumbles into a quiet North Korean village and realizes she ran in the wrong direction. Before soldiers patrolling the area can spot her in the headlights of an oncoming military truck, Jeong-hyeok appears just in time, pulls her out of sight, and shields her. The episode closes with a heartwarming flashback showing that during their very first encounter in the woods, Jeong-hyeok had quietly lowered his rifle and smiled at Se-ri’s stubbornness.",
      },
    ],
    highlights: [
      {
        label: "Strong Character Introductions",
        text: "The first episode immediately establishes Se-ri’s bold, witty personality alongside Jeong-hyeok’s calm, principled nature. Their contrasting worlds make their chemistry compelling from the very first scene.",
      },
      {
        label: "Balance of Humor and Tension",
        text: "Even in high-stakes moments, like the landmine standoff and the DMZ patrol, the writing weaves in subtle humor that keeps the episode engaging without feeling overly heavy.",
      },
      {
        label: "Memorable Ending",
        text: "The final rescue in the village and the epilogue flashback build strong curiosity for how Jeong-hyeok will hide and protect Se-ri in Episode 2.",
      },
    ],
    faqs: [
      {
        q: "Where did Yoon Se-ri land in Episode 1 of Crash Landing on You?",
        a: "After getting caught in a sudden tornado while paragliding in South Korea, Yoon Se-ri crash-landed in the North Korean side of the Demilitarized Zone (DMZ).",
      },
      {
        q: "Who saves Yoon Se-ri at the end of Episode 1?",
        a: "North Korean Army Captain Ri Jeong-hyeok rescues Se-ri by pulling her out of the path of an oncoming military truck in a local village.",
      },
      {
        q: "Where can I watch Crash Landing on You officially?",
        a: "All 16 episodes of Crash Landing on You are available to stream officially on Netflix.",
      },
    ],
  },
  "crash-landing-on-you/2": {
    title: "Crash Landing on You Episode 2 Summary & Review: Hiding in Plain Sight",
    intro: "Episode 2 moves the story into Jeong-hyeok's home, where a reluctant host and an unexpected guest have to work out whether they can trust each other. Spoilers follow.",
    sections: [
      { heading: "An uneasy arrangement", text: "Jeong-hyeok takes Se-ri in, though he suspects she may be a spy. She insists she ended up there by accident. The soldiers of his unit become part of the secret and start thinking about how to get her home." },
      { heading: "Trouble from outside", text: "Jeong-hyeok travels to Pyongyang to look into the deaths of the grave robbers, leaving Se-ri exposed. A blackout and a surprise inspection of the house turn a quiet night into a crisis." },
      { heading: "The cliffhanger", text: "Cho Cheol-gang's men find Se-ri hiding in the kimchi cellar. With a gun pointed at her, Jeong-hyeok steps in and declares that she is his fiancée." },
    ],
    highlights: [
      { label: "Comedy", text: "The clash between Se-ri's habits and village life gives the episode its lighter moments." },
      { label: "Stakes", text: "The inspection shows how dangerous the secret is for everyone involved." },
    ],
    faqs: [
      { q: "Where does Se-ri hide during the inspection?", a: "In the kimchi cellar." },
      { q: "How does Jeong-hyeok protect her?", a: "He says she is his fiancée." },
    ],
  },
  "crash-landing-on-you/3": {
    title: "Crash Landing on You Episode 3 Summary & Review: The Fiancée Story",
    intro: "One improvised claim now has to hold up. Episode 3 follows what happens after Jeong-hyeok calls Se-ri his fiancée. Spoilers follow.",
    sections: [
      { heading: "Keeping up the act", text: "Se-ri and Jeong-hyeok have to make their invented engagement believable while people around them have doubts. At the same time, he works on a plan to send her back to South Korea." },
      { heading: "Seo Dan returns", text: "Seo Dan, Jeong-hyeok's actual fiancée, arrives back in Pyongyang, which makes the cover story far more fragile." },
      { heading: "Cheol-gang keeps watching", text: "Cho Cheol-gang is not satisfied and wants to know more about Jeong-hyeok and the woman in his house." },
    ],
    highlights: [
      { label: "Tension", text: "The false engagement creates both comedy and risk." },
      { label: "New conflict", text: "Seo Dan's return adds a personal complication to the political danger." },
    ],
    faqs: [
      { q: "Who is Seo Dan?", a: "She is Jeong-hyeok's fiancée." },
      { q: "What is Jeong-hyeok trying to do?", a: "He is looking for a way to return Se-ri to South Korea." },
    ],
  },
};
