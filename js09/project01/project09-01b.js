"use strict";
/*    JavaScript 7th Edition
      Chapter 9
      Project 09-01

      Project to read field values from a query string
      Author: Kushida Akiko
      Date:   11/4/25
 

      Filename: project09-01b.js
*/

const query = location.search.slice(1).replace(/\+/g, " ");

const decoded = decodeURIComponent(query);

const cardFields = decoded.split("&");

for (const item of cardFields) {
const parts = item.split("=");
const name = parts[0];
const value = parts.slice(1).join("=");
const el = document.getElementById(name);
if (el) {
el.textContent = value;

}
}
