import { useState, useRef } from "react";

export default function UserNameInput() {
  const playerName = useRef<HTMLInputElement | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  function handleClick() {
    if (playerName.current) {
      setUserName(playerName.current.value);
      playerName.current.value = "";
    }
  }

  return (
    <div className="mt-6">
      <h3 className="mb-3 text-3xl text-sky-300">
        Welcome {userName ?? "unknown entity"}
      </h3>
      <input
        ref={playerName}
        type="text"
        id="name"
        className="set-name-input"
        name="name"
        placeholder="Enter name"
      />
      <button type="button" className="set-name-button" onClick={handleClick}>
        Set name
      </button>
    </div>
  );
}
