interface DateSliderProps {
  date: string;
  dates: string[];
  onChange: (date: string) => void;
}

const DateSlider = ({ date, dates, onChange }: DateSliderProps) => {
  const max = dates.length - 1;

  return (
    <div className="components__dateslider">
      <input
        type="range"
        defaultValue={String(max)}
        min="0"
        max={String(max)}
        onChange={(event) => onChange(dates[Number(event.target.value)])}
      />
      <h2>{date}</h2>
    </div>
  );
};

export default DateSlider;
