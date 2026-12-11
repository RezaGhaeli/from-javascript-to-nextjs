import { useState, useEffect } from 'react';

// mm:ss, for example 14:59
const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const Countdown = (props) => {
  const [secondsLeft, setSecondsLeft] = useState(props.startSeconds);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft(prevSeconds => Math.max(prevSeconds - 1, 0));
    }, 1000);

    // Cleanup: React runs this when the Countdown is removed from the page
    return () => {
      clearInterval(intervalId);
      console.log('Countdown stopped');
    };
  }, []);

  return (
    <p className="countdown">
      { secondsLeft > 0
          ? <>Movie night starts in <strong>{ formatTime(secondsLeft) }</strong></>
          : <strong>Showtime!</strong> }
    </p>
  );
};

export default Countdown;
