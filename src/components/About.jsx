import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about card">
      <h1 className="about-title">Welcome to Your Cheerful Productivity Hub</h1>
      <p className="about-lead">
        Stay on top of your day with a friendly Todo list, visualize deadlines on the
        Calendar, and capture thoughts or journal entries in Notes & Diary. Everything is
        saved locally on your device for privacy and speed.
      </p>
      <ul className="about-highlights">
        <li><span className="badge">Todos</span> Plan, complete, and celebrate progress.</li>
        <li><span className="badge">Calendar</span> See upcoming tasks at a glance.</li>
        <li><span className="badge">Notes & Diary</span> Jot quick notes or reflect daily.</li>
      </ul>
      <p className="about-cta">Pick a tab above to get started. Have a great day!</p>
    </section>
  );
};

export default About;


