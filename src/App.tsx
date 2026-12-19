import FieldNotes from "../field-notes/FieldNotes";
import { MosquitoHero } from "./experiences/mosquito-hero/MosquitoHero";
import { InterestSignup } from "./InterestSignup";

const questions = [
  "Why does one person get every bite?",
  "What actually helps—and what just feels like it does?",
  "Can we understand the problem before reaching for a solution?",
];

function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`wordmark${footer ? " footer-mark" : ""}`} href="#top" aria-label="The Mosquito Project home">
      <span className="mark" aria-hidden="true">M</span>
      <span>THE MOSQUITO<br />PROJECT</span>
    </a>
  );
}

function Hero() {
  return (
    <section className="hero tmp-hero" id="top" aria-labelledby="hero-title">
      <FieldNotes />
      <div className="hero-copy">
        <h1 id="hero-title"><em>The</em><span> Mosquito </span><em>Project</em></h1>
        <p className="hero-tagline">Something is buzzing.</p>
        <InterestSignup />
      </div>
      <MosquitoHero />
    </section>
  );
}

function Manifesto() {
  return (
    <section className="manifesto" id="why" aria-labelledby="manifesto-title">
      <div className="section-label"><span>THE IDEA</span><span>01 — 03</span></div>
      <div className="manifesto-grid">
        <h2 id="manifesto-title">It’s a problem<br />we’ve <span>normalised.</span></h2>
        <div className="manifesto-text">
          <p>The late-night search. The familiar buzz. The racket by the bedside. Somehow, this tiny insect has become part of the household routine.</p>
          <p>We’re here to look at the mosquito problem with fresh eyes: through science, curiosity and a willingness to question what we take for granted.</p>
          <a className="text-link" href="#questions">Start with a question <span aria-hidden="true">↘</span></a>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="questions" id="questions" aria-labelledby="questions-title">
      <div className="questions-head"><p className="eyebrow">A FEW THINGS WORTH ASKING</p><h2 id="questions-title">Okay, but<br /><em>why us?</em></h2></div>
      <div className="question-list">
        {questions.map((question, index) => (
          <article key={question}>
            <span>{String(index + 1).padStart(2, "0")}</span><p>{question}</p><b aria-hidden="true">↗</b>
          </article>
        ))}
        <p className="list-note">No easy answers. Better questions are a good place to start.</p>
      </div>
    </section>
  );
}

function Invitation() {
  return (
    <section className="invite" id="invite" aria-labelledby="invite-title">
      <div className="invite-stamp" aria-hidden="true">THE<br />PEOPLE’S<br />MOSQUITO<br />PROJECT</div>
      <p className="eyebrow">YOUR TURN</p>
      <h2 id="invite-title">What’s your most<br /><em>mosquito moment?</em></h2>
      <p className="invite-copy">The one that made you laugh, lose sleep, or question the laws of nature. Bring it up with the people who’ll get it.</p>
      <a className="button button-dark" href="https://wa.me/?text=Small%20insect.%20Big%20problem.%20What%E2%80%99s%20your%20most%20mosquito%20moment%3F" target="_blank" rel="noopener noreferrer">Start a conversation <span aria-hidden="true">↗</span></a>
      <p className="small-note">A question for your family group. You’re welcome.</p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Wordmark footer />
      <p>Rethinking the mosquito problem<br />through science, curiosity &amp; experimentation.</p>
      <span className="footer-tag">SMALL INSECT. BIG PROBLEM. <span>© 2026</span></span>
    </footer>
  );
}

export default function App() {
  return <><main id="top"><Hero /><Manifesto /><Questions /><Invitation /></main><Footer /></>;
}
