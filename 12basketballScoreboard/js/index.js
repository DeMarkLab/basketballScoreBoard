// JS basketball scoreboard
let boardPointsHome = document.getElementById('board-points-home');
boardPointsHome.textContent = 0
let boardPointsGuests = document.getElementById('board-points-guests');
boardPointsGuests.textContent = 0

let pointsHome = 0
let pointsGuests = 0
function plusOneHome(){
   pointsHome++

   boardPointsHome.textContent = pointsHome

}
function plusTwoHome(){
    pointsHome += 2

     boardPointsHome.textContent = pointsHome
}
function plusThreeHome(){
    pointsHome += 3

     boardPointsHome.textContent = pointsHome
}
function plusOneGuests(){
   pointsGuests++

   boardPointsGuests.textContent = pointsGuests

}
function plusTwoGuests(){
    pointsGuests += 2

    boardPointsGuests.textContent = pointsGuests
}
function plusThreeGuests(){
    pointsGuests += 3

    boardPointsGuests.textContent = pointsGuests
}

