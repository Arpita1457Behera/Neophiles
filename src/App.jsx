import { useRef, useState } from "react";
import "./index.css";


function App() {
  const [name, setName] = useState("");
  const [page, setPage] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const scriptURL = "https://script.google.com/macros/s/AKfycbxk7opq7ZgccfJy86kxtZDQmshClHYU5Qvg50gtnm9gjkynGDeO3mD619IcGmfQFIg/exec";

  const noteMyName = async () => {
  try {
    const formData = new URLSearchParams();
    formData.append("name", name);

    await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    });

    alert(`Yay ${name}! Your name has been noted ✨`);
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong. Please try again.");
  }
};

  const handleSubmit = () => {
    if (name.trim() === "") {
      alert("Sweetheart, don't leave us wondering... tell us your name ✨");
      return;
    }

    setConfirmed(true);
    setPage(2);
  };


  return (
    <main className="app">
      <div className="stars"></div>
      <div className="stars stars2"></div>
      <div className="stars stars3"></div>

      {page === 1 && (
        <section className="welcome-card">
          <p className="eyebrow">✦ AN INVITATION AWAITS YOU ✦</p>

          <h1 className="neophiles-title">NEOPHILES</h1>

          <div className="divider"></div>

          <p className="small-text">Hey, sweetheart...</p>

          <h2>
            Would you please let us
            <br />
            know your name?
          </h2>

          <p className="subtitle">
            We believe every beautiful invitation should begin personally. ✨
          </p>

          <div className="input-container">
            <input
              type="text"
              placeholder="Your beautiful name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
            />

            <button onClick={handleSubmit}>
              Let me in <span>→</span>
            </button>
          </div>

          <p className="bottom-text">
            Something magical is waiting on the other side ✦
          </p>
        </section>
      )}

      {page === 2 && (
        <section className="dear-page">
          <p className="eyebrow">✦ SOMETHING SPECIAL FOR YOU ✦</p>

          <p className="dear-text">Dear</p>

          <h1 className="person-name">{name}</h1>

          <div className="divider"></div>

          <p className="welcome-line">
            We've been waiting for you...
          </p>

          <h2 className="invite-heading">
            You are officially invited to
          </h2>

          <h1 className="neophiles-title">
            NEOPHILES
          </h1>

          <p className="meaning">
            A celebration of new beginnings, beautiful chaos,
            unforgettable moments and the people who make
            college life extraordinary.
          </p>

          <button
            className="continue-btn"
            onClick={() => setPage(3)}
          >
            Take me there <span>→</span>
          </button>

          <p className="bottom-text">
            Your story with us is just beginning ✦
          </p>
        </section>
      )}

      {page === 3 && (
  <section className="event-page">
    <p className="eyebrow">✦ MARK YOUR CALENDAR ✦</p>

    <p className="event-intro">
      Dear <span>{name}</span>,
    </p>

    <h2 className="event-question">
      Are you ready for a night
      <br />
      you'll never forget?
    </h2>

    <div className="event-card">
      <div className="card-glow"></div>

      <p className="presenting">THE SENIORS PROUDLY PRESENT</p>

      <h1 className="event-title neophiles-title">NEOPHILES</h1>

      <p className="event-tagline">
        Where new beginnings turn into unforgettable memories.
      </p>

      <div className="event-line"></div>

      <div className="event-details">
        <div className="detail">
          <span className="detail-icon">✦</span>
          <div>
            <p className="detail-label">DATE</p>
            <h3>20th September 2026</h3>
          </div>
        </div>

        <div className="detail">
          <span className="detail-icon">◷</span>
          <div>
            <p className="detail-label">TIME</p>
            <h3>2:00 PM</h3>
          </div>
        </div>

        <div className="detail">
          <span className="detail-icon">⌖</span>
          <div>
            <p className="detail-label">VENUE</p>
            <h3>CONFERENCE HALL</h3>
          </div>
        </div>
      </div>

      <div className="dress-code">
        <p>✦ DRESS CODE ✦</p>
        <h3>KURTI ✨</h3>
        <span className="dress-tagline">
        Drape your elegance, bring your brightest smile.
        </span>
      </div>
    </div>

    <button
      className="explore-btn"
      onClick={() => setPage(4)}
    >
      What awaits me? <span>→</span>
    </button>

    <p className="bottom-text">
      This is just the beginning, {name} ✦
    </p>
  </section>
)}

{page === 4 && (
  <section className="experience-page">
    <p className="eyebrow">✦ A LITTLE SNEAK PEEK ✦</p>

    <p className="experience-greeting">
      Curious, <span>{name}</span>?
    </p>

    <h2 className="experience-heading">
      Here's what awaits you...
    </h2>

    <p className="experience-subtitle">
      One night. Endless energy. A thousand memories waiting to happen.
    </p>

    <div className="experience-grid">
      
      <div className="experience-card">
        <div className="card-number">01</div>
        <div className="experience-icon">♫</div>

        <h3>The Beats</h3>

        <p>
          Music that makes standing still
          completely impossible.
        </p>

        <span className="card-sparkle">✦</span>
      </div>

      <div className="experience-card">
        <div className="card-number">02</div>
        <div className="experience-icon">✦</div>

        <h3>The Moves</h3>

        <p>
          Bring your best moves,
          or invent some new ones.
        </p>

        <span className="card-sparkle">✦</span>
      </div>

      <div className="experience-card">
        <div className="card-number">03</div>
        <div className="experience-icon">♠</div>

        <h3>The Chaos</h3>

        <p>
          Games, surprises, laughter,
          and a little bit of madness.
        </p>

        <span className="card-sparkle">✦</span>
      </div>

      <div className="experience-card">
        <div className="card-number">04</div>
        <div className="experience-icon">⌁</div>

        <h3>The Memories</h3>

        <p>
          Moments you'll capture,
          remember, and probably laugh about later.
        </p>

        <span className="card-sparkle">✦</span>
      </div>

    </div>

    <button
      className="final-btn"
      onClick={() => setPage(5)}
    >
      Sounds exciting <span>→</span>
    </button>

    <p className="bottom-text">
      Trust us, {name}... you don't want to miss this ✦
    </p>
  </section>
)}

{page === 5 && (
  <section className="final-page">
    <div className="final-glow glow-one"></div>
    <div className="final-glow glow-two"></div>

    <p className="eyebrow">✦ ONE LAST QUESTION ✦</p>

    <p className="so-text">
      So, <span>{name}</span>...
    </p>

    <h2 className="final-heading">
      Will you be there?
    </h2>

    <div className="final-lines">
      <p>The lights will glow.</p>
      <p>The music will rise.</p>
      <p>The laughter will echo.</p>
      <p>And the memories will begin.</p>
    </div>

    <div className="final-divider"></div>

    <p className="final-message">
      We have saved you a place in the story.
    </p>

    <button
      className="yes-btn"
      onClick={() => setPage(6)}
    >
      I'LL BE THERE <span>✦</span>
    </button>

    <p className="final-small">
      We knew you'd say yes 😉
    </p>
  </section>
)}

  {page === 6 && (
  <section className="page final-page">

    <div className="final-card">

      <p className="eyebrow">✦ YAY, IT'S OFFICIAL! ✦</p>

      <h1>
        See you there, <span>{name}</span>! 💜
      </h1>

      <div className="small-line"></div>

      <p className="final-text">
        Your presence will make the night even more special.
      </p>

      <h2 className="neophiles-title">NEOPHILES</h2>

      <p className="final-subtitle">
        FRESHERS' CELEBRATION 2026
      </p>

      <div className="final-details">

        <div>
          <span>DATE : </span>
          <strong>20th September 2026</strong>
        </div>

        <div>
          <span>TIME : </span>
          <strong>2:00 PM</strong>
        </div>

        <div>
          <span>VENUE : </span>
          <strong>Conference Hall</strong>
        </div>

        <div>
          <span>DRESS CODE : </span>
          <strong>Kurti ✨</strong>
        </div>

      </div>

      <p className="final-quote">
        “Drape your elegance, bring your brightest smile.”
      </p>

      <p className="final-ending">
        Get ready for a night of laughter, memories
        <br />
        & new beginnings ✨
      </p>

      <button
        className="note-name-btn"
        onClick={noteMyName}
      >
        NOTE MY NAME ✦
      </button>

      <div className="final-footer">
        ✦ SEE YOU AT NEOPHILES ✦
      </div>

    </div>

  </section>
)}


    </main>
  );
}

export default App;