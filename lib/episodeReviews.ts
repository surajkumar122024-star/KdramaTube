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
};
