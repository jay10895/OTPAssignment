import { useEffect, useState } from 'react';

const useCountdown = (initialValue: number) => {
  const [seconds, setSeconds] = useState(initialValue);

  useEffect(() => {
    if (seconds <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const resetTimer = () => {
    setSeconds(initialValue);
  };

  return {
    seconds,
    resetTimer,
    isRunning: seconds > 0,
  };
};

export default useCountdown;
