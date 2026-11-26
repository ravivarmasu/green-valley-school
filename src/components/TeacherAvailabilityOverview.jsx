
import { useEffect, useState } from "react";

import {
  getTeacherAvailability,
  subscribeToAvailability
} from "../data/teacherAvailability";

function TeacherAvailabilityOverview() {
  const [teachers, setTeachers] = useState(getTeacherAvailability);

  useEffect(() => {
    return subscribeToAvailability(() => {
      setTeachers(getTeacherAvailability());
    });
  }, []);

  return (
    <section className="teacher-availability-overview">
      <h2>Our Teacher Availability</h2>
      <p>Check the latest availability of our teachers.</p>

      <div className="availability-grid">
        {teachers.map((teacher) => (
          <div className="availability-card" key={teacher.id}>
            <h3>{teacher.name}</h3>
            <p>{teacher.role}</p>

            <span>
              Status: {teacher.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeacherAvailabilityOverview;
