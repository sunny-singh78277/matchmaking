import React from "react";
import "./LandingPage.css";
import UserCounter from "./UserCounter";
import { useNavigate } from "react-router-dom";


function LandingPage() {
    const navigate  = useNavigate();
  return (
    <div className="landing">

      {/* HERO */}
      <section className="hero">
        <h1>AlgoMatch</h1>
        <h2>AI Matchmaking Experiment</h2>
        <p>
          No swiping. No endless profiles. Our algorithm finds compatible people
          and connects them through Instagram.
        </p>

        <button className="join-btn" onClick={()=>{
            navigate("/join")
        }}>
          Join the Experiment
        </button>
       <br></br>
        <img
          src="/matching.png"
          alt="matching"
          className="hero-image"
        />
      </section>

      {/* HOW IT WORKS */}
      <section className="how">
        <h2>How It Works</h2>
        <p className="subtitle">Three simple steps to find your match</p>

        <div className="steps">

          <div className="step-card">
            <img src="/exam.png"></img>
            <h3>Step 1</h3>
            <h4>Fill the form</h4>
            <p>Tell us about yourself, your interests and what you're looking for.</p>
          </div>

          <div className="step-card">
             <img src="/puzzle.png"></img>
            <h3>Step 2</h3>
            <h4>AI finds compatibility</h4>
            <p>Our algorithm compares profiles and finds compatible matches.</p>
          </div>

          <div className="step-card">
             <img src="/social.png"></img>
            <h3>Step 3</h3>
            <h4>Connect on Instagram</h4>
            <p>If a match is found we send the person's Instagram ID.</p>
          </div>

        </div>
      </section>

      {/* COUNTER */}
      <UserCounter />

      {/* OFFER */}
      <section className="offer">
        <h2>Early Adopter Reward</h2>

        <div className="offer-card">

          <span className="badge">LIMITED OFFER</span>

          <h3>
            The first 100 users will receive free premium access for 1 year
          </h3>

          <ul>
            <li>Unlimited match requests</li>
            <li>Priority matchmaking</li>
            <li>Early access to new features</li>
          </ul>

        </div>
      </section>

    </div>
  );
}

export default LandingPage;