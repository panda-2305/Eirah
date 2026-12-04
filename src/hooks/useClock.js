import { useEffect, useState } from 'react';

export const localClock = (zone) => new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone,
});

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let updateTimer;
    function tick() {
      const current = new Date();
      setNow(current);
      clearTimeout(updateTimer);
      updateTimer = setTimeout(tick, 60_000 - current.getTime() % 60_000 + 30);
    }
    tick();
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearTimeout(updateTimer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);
  return now;
}
