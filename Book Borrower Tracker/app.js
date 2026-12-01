import { book } from './book.js';
import { student } from './student.js';

console.log("===== BOOK BORROWER TRACKER =====");

console.log("----- BOOK DETAILS -----");
console.log(book.getBookInfo());

console.log("----- STUDENT DETAILS -----");
console.log(student.getEnrollmentDetails("1st Semester", "Main Campus"));