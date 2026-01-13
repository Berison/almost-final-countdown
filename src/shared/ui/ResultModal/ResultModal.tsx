type ResultModalProps = {
  result: string;
  targetTime: number;
  ref: React.RefObject<HTMLDialogElement | null>;
};

export default function ResultModal({
  result,
  targetTime,
  ref,
}: ResultModalProps) {
  return (
    <dialog ref={ref} className="result-dialog">
      <h2>You {result}</h2>
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <form method="dialog">
        <button className="dialog-close">Close</button>
      </form>
    </dialog>
  );
}
