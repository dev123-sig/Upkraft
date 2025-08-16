import React from "react";
import "./UpcomingLessonsTable.css";

const lessons = [
  { date: "21 July", time: "2:00 - 3:00 PM", course: "Introduction to Piano", student: "Eunice Robel & Arnold Hayes" },
  { date: "22 July", time: "4:00 - 5:00 PM", course: "Finger Warmups", student: "Eunice Robel & Arnold Hayes" },
  { date: "23 July", time: "3:00 - 4:00 PM", course: "Simple Chords", student: "Eunice Robel & Arnold Hayes" },
  { date: "24 July", time: "5:00 - 6:00 PM", course: "Rhythm Basics", student: "Eunice Robel & Arnold Hayes" },
  { date: "25 July", time: "2:00 - 3:00 PM", course: "Simple Melodies", student: "Eunice Robel & Arnold Hayes" },
  { date: "26 July", time: "7:00 - 8:00 PM", course: "Treble & Bass Clef", student: "Eunice Robel & Arnold Hayes" },
  { date: "27 July", time: "4:00 - 5:00 PM", course: "Finger Warmups", student: "Eunice Robel & Arnold Hayes" },
];

const UpcomingLessonsTable = () => (
  <div className="lessons-table-card">
    <div className="lessons-table-header">
      <h4>Upcoming Lessons</h4>
      <a href="#" className="view-all">View All</a>
    </div>
    <table className="lessons-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Time</th>
          <th>Course</th>
          <th>Student Name</th>
        </tr>
      </thead>
      <tbody>
        {lessons.map((lesson, i) => (
          <tr key={i}>
            <td>{lesson.date}</td>
            <td>{lesson.time}</td>
            <td>{lesson.course}</td>
            <td>{lesson.student}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UpcomingLessonsTable;
