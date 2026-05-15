import { useState } from "react";
import { useEpicDates } from "../hooks/useEpicDates";
import { useEpicImage } from "../hooks/useEpicImage";
import DateSlider from "./DateSlider";
import GenerateButton from "./GenerateButton";
import Loading from "./Loading";
import Image from "./Image";

const ImageViewer = () => {
  const { dates, loading: datesLoading, error: datesError } = useEpicDates();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedDate = dates[selectedIndex] ?? "";
  const {
    image,
    loading: imageLoading,
    error: imageError,
    fetchImage,
  } = useEpicImage(selectedDate);

  const moveDate = (newDate: string) => {
    const idx = dates.indexOf(newDate);
    if (idx !== -1) {
      setSelectedIndex(idx);
    }
  };

  if (datesLoading) {
    return (
      <div className="app__imageviewer">
        <Loading />
      </div>
    );
  }

  if (datesError) {
    return (
      <div className="app__imageviewer">
        <p className="imageviewer__error">Failed to load dates: {datesError}</p>
      </div>
    );
  }

  return (
    <div className="app__imageviewer">
      <div className="imageviewer__components">
        <DateSlider date={selectedDate} dates={dates} onChange={moveDate} />
        <GenerateButton onClick={fetchImage} disabled={imageLoading} />
        {imageError && <p className="imageviewer__error">{imageError}</p>}
        <Image image={image} date={selectedDate} />
      </div>
    </div>
  );
};

export default ImageViewer;
