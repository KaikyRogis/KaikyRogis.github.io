import type { SiteCopy } from "../content";

export function Journey({ copy }: { copy: SiteCopy }) {
  const { journey } = copy;

  return (
    <section className="journey" id="journey">
      <h2 className="title">{journey.title}</h2>
      <div className="journey__jobs">
        {journey.jobs.map((job) => (
          <article key={job.role}>
            <p className="journey__period">{job.period}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="journey__place">{job.place}</p>
              <p>{job.text}</p>
            </div>
          </article>
        ))}
        <p className="journey__extra">{journey.extra}</p>
      </div>
      <div className="education">
        <div>
          <h3>{journey.educationTitle}</h3>
          <p className="education__degree">{journey.degree}</p>
          <p className="education__school">{journey.school}</p>
        </div>
        <div>
          <p>{journey.educationText}</p>
          <ul>
            {journey.courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
