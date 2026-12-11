import React from "react";
import "./team.css";

const people = [
  {
    "name": "Lenka Tichavská",
    "role": "Enrollment Workflow Lead",
    "bio": "Maps how an enrollment question moves from the first conversation through document preparation and a human handoff.",
    "image": "/team-portraits/lenka-tichavska.jpg"
  },
  {
    "name": "Pavel Bùi",
    "role": "Information Design Lead",
    "bio": "Designs the checklist and summary views so people can find sources and see what needs follow-up.",
    "image": "/team-portraits/pavel-bui.jpg"
  },
  {
    "name": "Nina Krištofová",
    "role": "Product Operations Lead",
    "bio": "Defines how consent, unresolved questions, and handoff details stay visible across the workflow.",
    "image": "/team-portraits/nina-kristofova.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-enrollmentcompass" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Prague, Czechia</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the EnrollmentCompass team</Heading>
          <p>The perspectives behind EnrollmentCompass’s work on helping people prepare for a benefits enrollment conversation.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
