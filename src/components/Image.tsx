interface ImageProps {
  date: string;
  image: string;
}

const Image = ({ date, image }: ImageProps) => {
  if (!date || !image) return null;

  const imageUrl = `https://epic.gsfc.nasa.gov/archive/natural/${date.replace(/-/g, "/")}/png/${image}.png`;

  return (
    <img
      className="components__image"
      alt="Earth as captured by NASA EPIC"
      src={imageUrl}
    />
  );
};

export default Image;
