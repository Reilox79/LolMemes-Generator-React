import { Text } from "../atoms/Text";
import { Gif } from "../atoms/Gif";

export function ErrorMessage() {
  return (
    <div>
      <Text text="Something went wrong with the connection, it's no joke :(" />
      <Gif name="sad-pikachu" alt="no joke :(" />
    </div>
  );
}
