"use strict";
/*    JavaScript 7th Edition
      Chapter 10
      Project 10-01

      Project to create a drag and drop jigsaw puzzle
      Author: Akiko Kushida
      Date:   11/11/25   

      Filename: project10-01.js
*/

// Reference to the puzzle board
let puzzleBoard = document.getElementById("puzzleBoard");
// Counter for the zIndex style of each puzzle piece
let zCounter = 1;
// Array of integers from 1 to 48
let intList = new Array(48);
// pointerX and pointerY will contain the initial coordinates of the pointerX
// pieceX and pieceY will contain the initial coordinates of a puzzle piece
let pointerX, pointerY, pieceX, pieceY;

// Sort the integers from 1 to 48 in random order
for (let i = 0; i < 48 ; i++) {
   intList[i] = i+1;
}
intList.sort(function() {
   return 0.5 - Math.random();
});

// generate randomly-sorted puzzle pieces
for (let i = 0; i < 48; i++) {
   let piece = document.createElement("img");
   piece.src = "piece" + intList[i] + ".png";
   let rowNum = Math.ceil((i+1)/8);
   let colNum = (i + 1) - (rowNum - 1)*8;
   piece.style.top = (rowNum - 1)*98 + 7 + "px";
   piece.style.left = (colNum - 1)*98 + 7 + "px";
   piece.draggable = false; // override the default draggability of images
   puzzleBoard.appendChild(piece);      
}

// Node list representing the puzzle pieces
let pieces = document.querySelectorAll("div#puzzleBoard img");

let activePiece = null;

function bringToFront(piece) {
zCounter += 1;
piece.style.zIndex = String(zCounter);
}

function startDrag(e) {
activePiece = e.target;
bringToFront(activePiece);
pointerX = e.clientX;
pointerY = e.clientY;
pieceX = parseFloat(activePiece.style.left);
pieceY = parseFloat(activePiece.style.top);
activePiece.setPointerCapture(e.pointerId);
document.addEventListener("pointermove", drag);
document.addEventListener("pointerup", endDrag);
}

function drag(e) {
if (!activePiece) return;
let dx = e.clientX - pointerX;
let dy = e.clientY - pointerY;
activePiece.style.left = pieceX + dx + "px";
activePiece.style.top = pieceY + dy + "px";
}

function endDrag(e) {

if (!activePiece) return;
activePiece.releasePointerCapture(e.pointerId);

document.removeEventListener("pointermove", drag);

document.removeEventListener("pointerup", endDrag);

let match = activePiece.src.match(/piece(\d+)\.png/);


if (match) {

let num = parseInt(match[1], 10);

let correctRow = Math.ceil(num / 8);

let correctCol = num - (correctRow - 1) * 8;
let correctTop = (correctRow - 1) * 98 + 7;
let correctLeft = (correctCol - 1) * 98 + 7;
let curTop = parseFloat(activePiece.style.top);

let curLeft = parseFloat(activePiece.style.left);

if (Math.abs(curTop - correctTop) < 15 && Math.abs(curLeft - correctLeft) < 15) {

activePiece.style.top = correctTop + "px";
activePiece.style.left = correctLeft + "px";
activePiece.style.pointerEvents = "none";

}
}
activePiece = null;
}

pieces.forEach(function(piece) {

piece.style.position = "absolute";
piece.addEventListener("pointerdown", startDrag);
});
