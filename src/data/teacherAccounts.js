
import { getTeachers } from "./teachers";

const STORAGE_KEY = "greenValleyTeacherAccounts";

const teacherNumbers = [
  "one", "two", "three", "four", "five",
  "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen",
  "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
  "twenty-one", "twenty-two", "twenty-three", "twenty-four",
  "twenty-five", "twenty-six", "twenty-seven", "twenty-eight",
  "twenty-nine", "thirty"
];

export function getTeacherAccounts() {
  const teachers = getTeachers();

  let accounts = [];

  try {
    accounts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    accounts = [];
  }

  const updatedAccounts = teachers.map((teacher, index) => {
    const existing = accounts.find(
      (account) => String(account.teacherId) === String(teacher.id)
    );

    return {
      teacherId: teacher.id,
      name: teacher.name,
      loginId: teacherNumbers[index] || `teacher${index + 1}`,
      password: existing?.password || "123"
    };
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAccounts));

  return updatedAccounts;
}

export function loginTeacher(loginId, password) {
  const accounts = getTeacherAccounts();

  return accounts.find(
    (account) =>
      account.loginId.toLowerCase() === loginId.trim().toLowerCase() &&
      account.password === password
  ) || null;
}
