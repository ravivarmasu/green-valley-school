
const students = [
  {
    id: 1,
    name: "Arun Kumar",
    department: "Computer Science",
    marks: [85, 90, 78, 95, 82]
  },
  {
    id: 2,
    name: "Priya Sharma",
    department: "Mathematics",
    marks: [90, 88, 92, 85, 89]
  },
  {
    id: 3,
    name: "Rahul Kumar",
    department: "Science",
    marks: [65, 70, 68, 75, 72]
  },
  {
    id: 4,
    name: "Divya Rani",
    department: "Computer Science",
    marks: [95, 92, 96, 98, 94]
  },
  {
    id: 5,
    name: "Vijay Anand",
    department: "Mathematics",
    marks: [55, 60, 58, 65, 62]
  },
  {
    id: 6,
    name: "Sneha Devi",
    department: "Science",
    marks: [78, 82, 75, 80, 85]
  },
  {
    id: 7,
    name: "Karthik Raj",
    department: "Computer Science",
    marks: [30, 45, 50, 40, 35]
  },
  {
    id: 8,
    name: "Meena Kumari",
    department: "Languages",
    marks: [88, 85, 90, 87, 92]
  },
  {
    id: 9,
    name: "Suresh Babu",
    department: "Science",
    marks: [40, 42, 38, 45, 41]
  },
  {
    id: 10,
    name: "Anitha Devi",
    department: "Mathematics",
    marks: [25, 30, 28, 35, 32]
  }
];

function StudentResult() {
  return (
    <div className="student-results">

      <h2>Student Examination Results</h2>

      {students.map((student) => {

        // Calculate total marks
        const total = student.marks.reduce(
          (sum, mark) => sum + mark,
          0
        );

        // Calculate average
        const average = total / student.marks.length;

        // Calculate result
        const result = student.marks.every(
          (mark) => mark >= 35
        ) ? "PASS" : "FAIL";

        // Calculate grade
        const grade =
          result === "FAIL" ? "F" :
          average >= 90 ? "A+" :
          average >= 80 ? "A" :
          average >= 70 ? "B" :
          average >= 60 ? "C" : "D";

        return (
          <div className="result-card" key={student.id}>

            <h2>Student {student.id}</h2>

            <h3>{student.name}</h3>

            <p>
              <strong>Department:</strong> {student.department}
            </p>

            <hr />

            <h4>Subject Marks</h4>

            <p>Mathematics: {student.marks[0]}</p>
            <p>Science: {student.marks[1]}</p>
            <p>English: {student.marks[2]}</p>
            <p>Computer: {student.marks[3]}</p>
            <p>Social Science: {student.marks[4]}</p>

            <hr />

            <h3>Total: {total} / 500</h3>

            <h3>Average: {average.toFixed(2)}%</h3>

            <h3>Grade: {grade}</h3>

            <h3 className={
              result === "PASS" ? "pass-result" : "fail-result"
            }>
              Result: {result}
            </h3>

          </div>
        );
      })}

    </div>
  );
}

export default StudentResult;
