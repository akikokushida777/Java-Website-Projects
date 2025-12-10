"use strict";
/*  JavaScript 7th Edition
    Chapter 10
    Project 10-03

    Boulder Cycling Directions
      Author: Akiko Kushida
      Date:   11/11/25  

    Filename: project10-03.js
*/


function showMap() {
   
   // Page objects
   let bikeMap = document.getElementById("bikeMap");
   let bikeDirections = document.getElementById("bikeDirections");
   let startingPoint = document.getElementById("startingPoint");
   let endingPoint = document.getElementById("endingPoint");   


 let bikeFind = new google.maps.DirectionsService();

 let bikeDraw = new google.maps.DirectionsRenderer();

 let Boulder = new google.maps.LatLng(40.01753, -105.26496);

 let myMap = new google.maps.Map(bikeMap, { zoom: 12, center: Boulder });

 bikeDraw.setMap(myMap);

 bikeDraw.setPanel(bikeDirections);

 startingPoint.addEventListener("change", drawRoute);

 endingPoint.addEventListener("change", drawRoute);

 function drawRoute() {



 if (startingPoint.selectedIndex !== 0 && endingPoint.selectedIndex !== 0) {



 let bikeRoute = {

 origin: startingPoint.value,

 destination: endingPoint.value,

 travelMode: google.maps.TravelMode.BICYCLING

 };

 bikeFind.route(bikeRoute, function (result, status) {

 if (status === "OK") {

 bikeDraw.setDirections(result);

 } else {



 bikeDirections.textContent = "Directions Unavailable: " + status;

 }

 });
 }

 }
}

window.showMap = showMap;
