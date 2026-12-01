import { useEffect, useState } from "react";

const FALLBACK = 150;
let req: Promise<number> | undefined;

// Total solved across every platform linked on the Codolio profile (fetched once per page load).
const load = () =>
  (req ??= fetch("https://api.codolio.com/profile?userKey=Harsh_Nexus")
    .then((r) => r.json())
    .then((j) => {
      const sum = j.data.platformProfiles.platformProfiles.reduce(
        (n: number, p: { totalQuestionStats?: { totalQuestionCounts?: number } }) => n + (p.totalQuestionStats?.totalQuestionCounts ?? 0),
        0
      );
      return sum > 0 ? sum : FALLBACK;
    })
    .catch(() => FALLBACK));

export function useSolvedCount(): number {
  const [n, setN] = useState(FALLBACK);
  useEffect(() => {
    let alive = true;
    load().then((v) => alive && setN(v));
    return () => {
      alive = false;
    };
  }, []);
  return n;
}
