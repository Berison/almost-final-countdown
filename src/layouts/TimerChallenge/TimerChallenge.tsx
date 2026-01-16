import { useRef, useState } from "react";
import ResultModal from "../../shared/ui/ResultModal/ResultModal";

type TimerChallengeProps = { title: string; targetTime: number };

export default function TimerChallenge({
  title,
  targetTime,
}: TimerChallengeProps) {
  const timer = useRef<number>(0);
  const dialog = useRef<HTMLDialogElement | null>(null);

  const [timeRemaining, setTimeRemaining] = useState<number>(targetTime * 1000);

  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  const secondText = `second${targetTime > 1 ? "s" : ""}`;

  if (timeRemaining <= 0) {
    stopTimer();
  }

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10);
  }

  function handleStop() {
    stopTimer();
  }

  function stopTimer() {
    dialog.current?.showModal();
    clearInterval(timer.current);
  }

  return (
    <>
      <ResultModal
        ref={dialog}
        targetTime={targetTime}
        remainingTime={timeRemaining}
        onReset={handleReset}
      />

      <section className="timer-section">
        <h2 className="timer-title">{title}</h2>
        <p className="timer-target">
          {targetTime} {secondText}
        </p>

        <p>
          <button
            type="button"
            className="timer-button"
            onClick={timerIsActive ? handleStop : handleStart}
          >
            {timerIsActive ? "Stop" : "Start"} Challenge
          </button>
        </p>

        <p className={timerIsActive ? "timer-active" : undefined}>
          {timerIsActive ? "Time is running ..." : "Timer inactive"}
        </p>
      </section>
    </>
  );
}
