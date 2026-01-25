export type RatMood = "neutral" | "happy" | "encouraging";

interface RatCharacterProps {
  mood: RatMood;
}

const speechBubbles: Record<RatMood, string[]> = {
  neutral: [
    "Can you solve this one?",
    "Give it a try!",
    "Think carefully...",
    "You've got this!",
  ],
  happy: [
    "Amazing work!",
    "You're a math star!",
    "Brilliant!",
    "That's correct!",
  ],
  encouraging: [
    "Almost there!",
    "Keep trying!",
    "You can do it!",
    "Don't give up!",
  ],
};

function getRandomSpeech(mood: RatMood): string {
  const options = speechBubbles[mood];
  return options[Math.floor(Math.random() * options.length)];
}

export function RatCharacter({ mood }: RatCharacterProps) {
  const speech = getRandomSpeech(mood);

  return (
    <div className={`rat-character mood-${mood}`}>
      <div className="speech-bubble">{speech}</div>
      <img
        src="/algebrat.png"
        alt="Algebrat the friendly rat teacher"
        className="rat-image"
      />
    </div>
  );
}
