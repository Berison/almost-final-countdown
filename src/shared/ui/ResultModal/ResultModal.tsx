import { createPortal } from "react-dom";

type ResultModalProps = {
  targetTime: number;
  remainingTime: number;
  ref: React.RefObject<HTMLDialogElement | null>;
  onReset: () => void;
};

export default function ResultModal({
  // result,
  targetTime,
  remainingTime,
  ref,
  onReset,
}: ResultModalProps) {
  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

  return createPortal(
    <dialog ref={ref} className="result-dialog" onClose={onReset}>
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>You score: {score}</h2>}
      <p>
        The target time was <strong>{formattedRemainingTime} seconds.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button className="dialog-close">Close</button>
      </form>
    </dialog>,
    document.getElementById("modal")!
  );
}
