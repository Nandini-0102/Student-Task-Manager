function About() {
  return (
    <div className="page-container">
      <h1>About Student Task Manager</h1>

      <div className="about-section">
        <h2>Project Overview</h2>
        <p>
          Student Task Manager is a starter productivity application built for the RepoRevive
          90-minute development sprint. It provides a centralized place for students to track
          assignments, examinations, projects, learning goals, and personal tasks.
        </p>

        <h2>Problem Statement</h2>
        <p>
          Students often track coursework, exam dates, project milestones, and daily reminders
          across separate apps and notes. This project aims to unify those workflows into one
          simple interface.
        </p>

        <h2>Starter Status</h2>
        <p>
          This repository intentionally ships with basic layout, navigation, and sample data.
          Core task persistence, filtering, editing, deletion, validation, and dynamic statistics
          are left incomplete with TODO markers for sprint participants.
        </p>
      </div>
    </div>
  );
}

export default About;
