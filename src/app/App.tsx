import TimerChallenge from "../layouts/TimerChallenge/TimerChallenge";
import Section from "../shared/ui/Section/Section";
import UserNameInput from "../shared/ui/UserNameInput/UserNameInput";

function App() {
  return (
    <>
      <Section id="player">
        <h1 className="uppercase text-5xl font-semibold mb-4">
          The <span className="text-sky-300">almost</span> final countdown
        </h1>
        <p>Stop the timer once you estimate that time is (almost) up</p>
        <UserNameInput />
      </Section>
      <Section isList>
        <TimerChallenge title="Easy" targetTime={1} />
        <TimerChallenge title="Not easy" targetTime={5} />
        <TimerChallenge title="Getting tough" targetTime={10} />
        <TimerChallenge title="Pros only" targetTime={15} />
      </Section>
    </>
  );
}

export default App;
