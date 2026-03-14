import React, { useEffect, useState } from "react";
import { db } from "../FireBase";
import { collection, getDocs } from "firebase/firestore";
import "./UserCounter.css";

function UserCounter() {

  const [menCount, setMenCount] = useState(0);
  const [womenCount, setWomenCount] = useState(0);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, "matchingmaking"));

    let men = 0;
    let women = 0;

    snapshot.forEach((doc) => {
      const data = doc.data();

      if (data.gender === "male") men++;
      if (data.gender === "female") women++;
    });

    setMenCount(men);
    setWomenCount(women);
  };

  const total = menCount + womenCount;

  const menPercent = (menCount / 50) * 100;
  const womenPercent = (womenCount / 50) * 100;

  return (
    <div className="progress-section">

      <h2>Experiment Progress</h2>
      <p className="subtitle">
        Only the first 100 users will be part of this early experiment.
      </p>

      {/* WOMEN */}
      <div className="progress-row">

        <div className="label">
          <div className="icon female">♀</div>
          <span>Women joined</span>
        </div>

        <span className="count pink">{womenCount} / 50</span>

      </div>

      <div className="progress-bar">
        <div
          className="progress-fill pink"
          style={{ width: `${womenPercent}%` }}
        ></div>
      </div>


      {/* MEN */}
      <div className="progress-row">

        <div className="label">
          <div className="icon male">♂</div>
          <span>Men joined</span>
        </div>

        <span className="count blue">{menCount} / 50</span>

      </div>

      <div className="progress-bar">
        <div
          className="progress-fill blue"
          style={{ width: `${menPercent}%` }}
        ></div>
      </div>

      <div className="spots">
        {total} / 100 spots filled
      </div>

    </div>
  );
}

export default UserCounter;