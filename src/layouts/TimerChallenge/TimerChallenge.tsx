type TimerChallengeProps = { title: string; targetTime: number };

export default function TimerChallenge({
  title,
  targetTime,
}: TimerChallengeProps) {
  return (
    <section className="timer-section">
      <h2 className="text-3xl font-semibold mb-4">{title}</h2>
      <p className="p-2 mx-auto mb-8 text-2xl w-fit rounded-4xl text-amber-300 border border-amber-300 border-solid">
        {targetTime} second{targetTime > 1 ? "s" : ""}
      </p>
      <p>
        <button
          type="button"
          className="py-2 px-6 mb-2 rounded-full 4xl cursor-pointer bg-linear-65 from-purple-600 to-pink-700 shadow-xl transition-shadow hover:shadow-xl/30 disabled:shadow-none disabled:hover:shadow-none disabled:opacity-50"
        >
          Start Challenge
        </button>
      </p>
      <p>Time is running ... / Timer inactive</p>
    </section>
  );
}
