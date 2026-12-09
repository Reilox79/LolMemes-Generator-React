export interface JokeFlags {
  nsfw: boolean;
  religious: boolean;
  political: boolean;
  racist: boolean;
  sexist: boolean;
  explicit: boolean;
}

// fields shared by both kinds of joke
interface BaseJoke {
  error: boolean;
  category: string; // Programming, Misc
  flags: JokeFlags; // topics the joke contains
  id: number; // joke id, used as key in React
  safe: boolean; // true if the joke is considered safe
  lang: string; // language, e.g. en
}

export interface TwoPartJoke extends BaseJoke {
  type: "twopart";
  setup: string; // first part of the joke
  delivery: string; // the punchline
}

export interface SingleJoke extends BaseJoke {
  type: "single";
  joke: string; // whole joke in one line
}

// it is one or the other, "type" tells which
export type Joke = TwoPartJoke | SingleJoke;
