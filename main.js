console.log("Hello World!");

const nameInputEl = document.getElementById("name");
const fatherNameInputEl = document.getElementById("fatherName");
const genderSelectEl = document.getElementById("gender");
const obtainedMarksInputEl = document.getElementById("obtainedMarks");
const totalMarksInputEl = document.getElementById("totalMarks");

const certicateEl = document.getElementById("certificate");

const formEl = document.getElementById("form");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const percentage =
    (obtainedMarksInputEl.value * 100) / totalMarksInputEl.value;

  certicateEl.innerHTML = `This is certify that <span>${
    nameInputEl.value
  }</span> ${genderSelectEl.value === "female" ? "D/O" : "S/O"} <span>${
    fatherNameInputEl.value
  }</span> has scored <span>${percentage}%</span> in Quiz Examination organized by <span>Inflection ORG</span>.`;
});