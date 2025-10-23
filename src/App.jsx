import React, { useState } from "react";
import "./App.css";

function Display({ value }) {
  return <input className="display" type="text" value={value} disabled />;
}

function Button({ label, onClick }) {
  return <button onClick={() => onClick(label)}>{label}</button>;
}

export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  const messages = {
    1: "1 - Being On Time",
    2: "2 - Making An Effort",
    3: "3 - Being High Energy",
    4: "4 - Having A Positive Attitude",
    5: "5 - Being Passionate",
    6: "6 - Using Good Body Language",
    7: "7 - Being Coachable",
    8: "8 - Doing A Little Extra",
    9: "9 - Being Prepared",
    0: "0 - Having A Strong Work Ethic",
    NAME: "CALVIN JARED QUIAMBAO",
    SUBJ: "C-PCIT9",
  };

  const handleClick = (label) => {
    setDisplay(messages[label] || "10 Things That Require Zero Talent");
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">CALVIN JARED QUIAMBAO - IT3B</h1>
        <Display value={display} />

        <div className="buttons">
          {["7", "8", "9", "4", "5", "6", "1", "2", "3", "NAME", "0", "SUBJ"].map(
            (label) => (
              <Button key={label} label={label} onClick={handleClick} />
            )
          )}
        </div>
      </div>
    </div>
  );
}
