import { withBasePath } from "./basePath";

const FACULTY_PHOTOS = {
  debdeep: "/images/faculty/debdeep-mukhopadhyay.jpg",
  sarani: "/images/faculty/sarani-bhattacharya.jpg",
};

export function localFacultyPhoto(name) {
  const normalized = String(name || "").toLowerCase();
  if (normalized.includes("debdeep")) return withBasePath(FACULTY_PHOTOS.debdeep);
  if (normalized.includes("sarani")) return withBasePath(FACULTY_PHOTOS.sarani);
  return "";
}
