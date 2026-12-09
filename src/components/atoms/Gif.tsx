interface GifProps {
  name: string; // file name inside public/img
  alt: string;
}

export function Gif({ name, alt }: GifProps) {
  // BASE_URL keeps the path right under a GH Pages subfolder
  return <img src={`${import.meta.env.BASE_URL}img/${name}.gif`} alt={alt} />;
}
