import React, { useState } from 'react';
import "./StudentRegistration.css";

const COURSES = [
  "Frontend Development",
  "Backend Development",
  "UI/UX Design",
  "Data Analytics",
  "Digital Marketing",
  "Cybersecurity",
];

export default function StudentRegistration() {
  const [studentName, setStudentName] = useState("");
  const [course, setCourse] = useState(COURSES[0]);
  const [students, setStudents] = useState([]);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = studentName.trim();

    if (!cleanName) {
      setNotice("Please enter the student's name.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: cleanName,
      course,
    };

    setStudents((currentStudents) => [newStudent, ...currentStudents]);
    setStudentName("");
    setCourse(COURSES[0]);
    setNotice(`${cleanName} has been registered successfully.`);
  }

  function handleDelete(studentId) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId)
    );
    setNotice("Student record deleted.");
  }

  return (
    <div className="registration-app">
      <header className="registration-header">
        <div className="registration-brand">
          <span className="registration-logo">MT</span>
          <div>
            <strong>MorrowTee Academy</strong>
            <span>Student services</span>
          </div>
        </div>
        <span className="header-status"><span /> Registration workspace</span>
      </header>

      <main className="registration-main">
        <section className="registration-intro">
          <p className="reg-eyebrow">STUDENT MANAGEMENT</p>
          <h1>Make room for<br /><em>what’s next.</em></h1>
          <p className="reg-intro-copy">
            Register students, assign their courses and keep your class list
            organized in one simple workspace.
          </p>
          <div className="registration-stat">
            <span className="stat-number">{students.length.toString().padStart(2, "0")}</span>
            <span className="stat-label">Registered students<br />in this session</span>
          </div>
        </section>

        <section className="registration-content">
          <form className="student-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div>
                <p className="reg-eyebrow">NEW RECORD</p>
                <h2>Student registration</h2>
              </div>
              <span className="form-step">01 / 01</span>
            </div>

            <label htmlFor="student-name">Student full name</label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
              placeholder="e.g. Amina Yusuf"
              maxLength={80}
            />

            <label htmlFor="student-course">Select course</label>
            <select
              id="student-course"
              value={course}
              onChange={(event) => setCourse(event.target.value)}
            >
              {COURSES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            <button className="register-button" type="submit">
              Register student <span aria-hidden="true">↗</span>
            </button>
            {notice && <p className="registration-notice" role="status">{notice}</p>}
          </form>

          <section className="student-list-section" aria-label="Registered students">
            <div className="list-heading">
              <div>
                <p className="reg-eyebrow">CLASS DIRECTORY</p>
                <h2>Registered students</h2>
              </div>
              <span className="student-count">{students.length} total</span>
            </div>

            {students.length === 0 ? (
              <div className="registration-empty">
                <div className="empty-symbol">＋</div>
                <h3>Your class list starts here.</h3>
                <p>Register a student using the form above. Their record will appear here.</p>
              </div>
            ) : (
              <div className="student-list">
                {students.map((student, index) => (
                  <article className="student-row" key={student.id}>
                    <div className="student-index">{String(students.length - index).padStart(2, "0")}</div>
                    <div className="student-details">
                      <strong>{student.name}</strong>
                      <span>{student.course}</span>
                    </div>
                    <button
                      className="remove-student"
                      type="button"
                      onClick={() => handleDelete(student.id)}
                      aria-label={`Delete ${student.name}`}
                      title="Delete student"
                    >
                      ×
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>

      <footer className="registration-footer">
        <span>MorrowTee Academy · Student registration demo</span>
        <span>Learning begins with one step.</span>
      </footer>
    </div>
  );
}
