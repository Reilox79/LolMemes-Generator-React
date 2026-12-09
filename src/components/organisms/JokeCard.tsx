import { useState } from "react";
import type { Joke } from "../../types/Joke";
import { Text } from "../atoms/Text";
import { Button } from "../atoms/Button";
import { Punchline } from "../molecules/Punchline";

interface JokeCardProps {
  joke: Joke;
}

export function JokeCard({ joke }: JokeCardProps) {
  const [revealed, setRevealed] = useState<boolean>(false);

  // single jokes have no punchline to reveal
  if (joke.type === "single") {
    return (
      <div id="result">
        <Text text={joke.joke} />
      </div>
    );
  }

  return (
    <div id="result">
      <Text text={joke.setup} />
      <Button label="Reveal Punchline" onClick={() => setRevealed(true)} />
      {revealed && <Punchline text={joke.delivery} />}
    </div>
  );
}
