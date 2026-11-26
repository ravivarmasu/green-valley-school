const STORAGE_KEY = "greenValleyTeachers";

// DEFAULT 30 TEACHERS
const defaultTeachers = [
  { id: 1, name: "Arun", subject: "Mathematics", qualification: "M.Sc., B.Ed." },
  { id: 2, name: "Priya", subject: "Science", qualification: "M.Sc., B.Ed." },
  { id: 3, name: "Kumar", subject: "English", qualification: "M.A., B.Ed." },
  { id: 4, name: "Divya", subject: "Computer Science", qualification: "M.C.A., B.Ed." },
  { id: 5, name: "Ramesh", subject: "Physics", qualification: "M.Sc., B.Ed." },
  { id: 6, name: "Meena", subject: "Chemistry", qualification: "M.Sc., B.Ed." },
  { id: 7, name: "Suresh", subject: "Biology", qualification: "M.Sc., B.Ed." },
  { id: 8, name: "Kavitha", subject: "Tamil", qualification: "M.A., B.Ed." },
  { id: 9, name: "Vijay", subject: "Social Science", qualification: "M.A., B.Ed." },
  { id: 10, name: "Anitha", subject: "Mathematics", qualification: "M.Sc., B.Ed." },
  { id: 11, name: "Teacher Eleven", subject: "English", qualification: "M.A., B.Ed." },
  { id: 12, name: "Teacher Twelve", subject: "Science", qualification: "M.Sc., B.Ed." },
  { id: 13, name: "Teacher Thirteen", subject: "Computer Science", qualification: "M.C.A., B.Ed." },
  { id: 14, name: "Teacher Fourteen", subject: "Mathematics", qualification: "M.Sc., B.Ed." },
  { id: 15, name: "Teacher Fifteen", subject: "Tamil", qualification: "M.A., B.Ed." },
  { id: 16, name: "Teacher Sixteen", subject: "Physics", qualification: "M.Sc., B.Ed." },
  { id: 17, name: "Teacher Seventeen", subject: "Chemistry", qualification: "M.Sc., B.Ed." },
  { id: 18, name: "Teacher Eighteen", subject: "Biology", qualification: "M.Sc., B.Ed." },
  { id: 19, name: "Teacher Nineteen", subject: "Social Science", qualification: "M.A., B.Ed." },
  { id: 20, name: "Teacher Twenty", subject: "English", qualification: "M.A., B.Ed." },
  { id: 21, name: "Teacher Twenty One", subject: "Mathematics", qualification: "M.Sc., B.Ed." },
  { id: 22, name: "Teacher Twenty Two", subject: "Science", qualification: "M.Sc., B.Ed." },
  { id: 23, name: "Teacher Twenty Three", subject: "Computer Science", qualification: "M.C.A., B.Ed." },
  { id: 24, name: "Teacher Twenty Four", subject: "Tamil", qualification: "M.A., B.Ed." },
  { id: 25, name: "Teacher Twenty Five", subject: "Physics", qualification: "M.Sc., B.Ed." },
  { id: 26, name: "Teacher Twenty Six", subject: "Chemistry", qualification: "M.Sc., B.Ed." },
  { id: 27, name: "Teacher Twenty Seven", subject: "Biology", qualification: "M.Sc., B.Ed." },
  { id: 28, name: "Teacher Twenty Eight", subject: "Social Science", qualification: "M.A., B.Ed." },
  { id: 29, name: "Teacher Twenty Nine", subject: "English", qualification: "M.A., B.Ed." },
  { id: 30, name: "Teacher Thirty", subject: "Computer Science", qualification: "M.C.A., B.Ed." }
];

export function getTeachers() {
  try {
    const savedTeachers = localStorage.getItem(STORAGE_KEY);

    if (savedTeachers !== null) {
      const parsedTeachers = JSON.parse(savedTeachers);

      if (Array.isArray(parsedTeachers)) {
        return parsedTeachers;
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTeachers));
    return defaultTeachers;
  } catch (error) {
    console.error("Error loading teachers:", error);
    return defaultTeachers;
  }
}

export function saveTeachers(teachers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));

    // Notify the Home Page that teacher data has changed
    window.dispatchEvent(new Event("teachersUpdated"));
  } catch (error) {
    console.error("Error saving teachers:", error);
    alert("Unable to save teacher details.");
  }
}

export default defaultTeachers;