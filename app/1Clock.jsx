export default function Clock({ time }) {
  if (!time) {
    return <h1 id="time">Loading...</h1>;
  }

  const hours = time.getHours();
  const isNight = hours >= 0 && hours <= 6;

  return (
    <h1 id="time" className={isNight ? "night" : "day"}>
      {time.toLocaleTimeString()}
    </h1>
  );
}
