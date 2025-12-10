"use strict";
/*    JavaScript 7th Edition
      Chapter 9
      Project 09-03

      Project to retrieve date of last visit from web storage and mark new article
      Author: Akiko Kushida
      Date:   11/4/25

      Filename: project09-03.js
*/

/* Page Objects */

let lastVisitDate = document.getElementById("lastVisitDate");
let articleDates = document.getElementsByClassName("posttime");

if (localStorage.sbloggerVisit) {

const storedLastDate = localStorage.getItem("sbloggerVisit");

lastVisitDate.textContent = storedLastDate;

const lastDate = new Date(storedLastDate);

for (const item of articleDates) {
const articleDate = new Date(item.textContent);
if (articleDate > lastDate) {
item.innerHTML += " <strong>new</strong>";
}
}

} else {

lastVisitDate.textContent = "Welcome to SBlogger!";

for (const item of articleDates) {
item.innerHTML += " <strong>new</strong>";
}

}

const currentDate = new Date("9/12/2024");

localStorage.setItem("sbloggerVisit", currentDate.toLocaleDateString());


