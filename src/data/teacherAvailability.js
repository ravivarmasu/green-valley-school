
import { getTeachers } from "./teachers";

// New storage key to avoid using the old mismatched teacher records
const STORAGE_KEY = "greenValleyTeacherAvailability_v2";

export function getTeacherAvailability() {
  const teachers = getTeachers();

  let savedAvailability = [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      savedAvailability = JSON.parse(saved);
    }
  } catch (error) {
    console.error("Error loading teacher availability:", error);
  }

  if (!Array.isArray(savedAvailability)) {
    savedAvailability = [];
  }

  // Connect availability with actual teachers using their IDs
  const updatedTeachers = teachers.map((teacher) => {
    const existing = savedAvailability.find(
      (item) => String(item.id) === String(teacher.id)
    );

    return {
      ...teacher,
      role: teacher.subject,
      status: existing?.status || "Not Updated"
    };
  });

  return updatedTeachers;
}

export function saveTeacherAvailability(teachers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));

    window.dispatchEvent(
      new Event("teacherAvailabilityUpdated")
    );
  } catch (error) {
    console.error("Error saving teacher availability:", error);
  }
}

export function subscribeToAvailability(callback) {
  window.addEventListener("teacherAvailabilityUpdated", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(
      "teacherAvailabilityUpdated",
      callback
    );

    window.removeEventListener("storage", callback);
  };
}
