"use strict";
/*  JavaScript 7th Edition
    Chapter 10
    Project 10-04

    Chess Board Drag and Drop
    
      Author: Akiko Kushida
      Date:   11/11/25     

    Filename: project10-04.js
*/


// Page Objects

let pieces = document.getElementsByTagName("span");

let boardSquares = document.querySelectorAll("table#chessboard td");

let whiteBox = document.getElementById("whiteBox");

let blackBox = document.getElementById("blackBox");

for (let i = 0; i < pieces.length; i++) {


pieces[i].draggable = true;

pieces[i].addEventListener("dragstart", function(e) {

e.dataTransfer.setData("text/plain", e.target.id);

});
}

for (let i = 0; i < boardSquares.length; i++) {

boardSquares[i].addEventListener("dragover", function(e) {

e.preventDefault();
});

boardSquares[i].addEventListener("drop", function(e) {

e.preventDefault();


const pieceID = e.dataTransfer.getData("text/plain");

const movingPiece = document.getElementById(pieceID);

if (e.target.tagName === "TD") {

if (movingPiece.parentElement === e.target) {

if (movingPiece.className === "white") { whiteBox.appendChild(movingPiece); }

else { blackBox.appendChild(movingPiece); }

} else {

e.target.appendChild(movingPiece);
}

} else if (e.target.tagName === "SPAN") {

const occupyingPiece = e.target;

const square = occupyingPiece.parentElement;

square.appendChild(movingPiece);

if (occupyingPiece.className === "white") { whiteBox.appendChild(occupyingPiece); }
else { blackBox.appendChild(occupyingPiece); }

}
});
}
