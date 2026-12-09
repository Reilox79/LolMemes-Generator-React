import { useState } from "react";
import { Text } from "../atoms/Text";
import { Gif } from "../atoms/Gif";

interface PunchlineProps {
  text: string;
}

// random gif from lol0 to lol6
const randomGif = (): string => `lol${Math.floor(Math.random() * 7)}`;

export function Punchline({ text }: PunchlineProps) {
  // state initializer so the gif doesn't change on every render
  const [gif] = useState<string>(randomGif);

  return (
    <div className="punch-container">
      <Text text={text} />
      <Gif name={gif} alt="LOL GIF" />
    </div>
  );
}
