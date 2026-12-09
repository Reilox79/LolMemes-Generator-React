import { useState } from "react";
import type { Joke } from "./types/Joke";
import { getJoke } from "./services/jokeapi";
import { Title } from "./components/atoms/Title";
import { Button } from "./components/atoms/Button";
import { JokeCard } from "./components/organisms/JokeCard";
import { ErrorMessage } from "./components/molecules/ErrorMessage";

export function App() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleNewJoke = async (): Promise<void> => {
    setLoading(true);
    try {
      const newJoke = await getJoke();
      setJoke(newJoke);
      setError(false);
    } catch {
      setJoke(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="app">
      <Title text="LOL Generator" />
      <Button label="Get Joke" onClick={handleNewJoke} disabled={loading} />  
      {joke && <JokeCard key={joke.id} joke={joke} />}
      {error && <ErrorMessage />}
    </div>
  );
}
