import type { Joke } from "../types/Joke";

const URL =
  "https://v2.jokeapi.dev/joke/Any?blacklistFlags=religious,political,racist,sexist,explicit";

export async function getJoke(): Promise<Joke> {
  let response: Response;

  try {
    response = await fetch(URL);
  } catch {
    throw new Error("Could not reach the server. Check your connection.");
  }

  if (!response.ok) {
    throw new Error(`Server error (${response.status})`);
  }

  const data: Joke = await response.json();

  // the api can answer 200 with error: true
  if (data.error) {
    throw new Error("The API returned an error");
  }

  return data;
}
