// // suber smash icons link
// // https://www.ssbwiki.com/Category:Head_icons_(SSBU)
// // https://ssb.wiki.gallery/images/f/fe/KingDededeHeadSSBUWebsite.png 

// // team 1
// let minusBtn = document.getElementById("minus-btn");
// let count = document.getElementById("count");
// let plusBtn = document.getElementById("plus-btn");

// let countNum = 0;
// count.innerHTML = countNum;

// // team 2

// let minusBtn2 = document.getElementById("minus-btn2");
// let count2 = document.getElementById("count2");
// let plusBtn2 = document.getElementById("plus-btn2");

// let countNum2 = 0;
// count2.innerHTML = countNum2;

// // team 3

// let minusBtn3 = document.getElementById("minus-btn3");
// let count3 = document.getElementById("count3");
// let plusBtn3 = document.getElementById("plus-btn3");

// let countNum3 = 0;
// count3.innerHTML = countNum3;

// // team 4

// let minusBtn4 = document.getElementById("minus-btn4");
// let count4 = document.getElementById("count4");
// let plusBtn4 = document.getElementById("plus-btn4");

// let countNum4 = 0;
// count4.innerHTML = countNum4;


// //minus function team 1
// minusBtn.addEventListener("click", () => {
// 	countNum -= 1;
// 	count.innerHTML = countNum;
//     let update_value = document.getElementById("count").innerHTML;

//     if (update_value < 0) {
//         // https://sweetalert.js.org/docs/
//         swal("Invalid Value!", {
//             icon: "error",
//             button: false,
//         });
          
//         countNum = 0;
//         count.innerHTML = countNum;
//     }
// });

// //plus function team 1
// plusBtn.addEventListener("click", () => {
// 	countNum += 1;
// 	count.innerHTML = countNum;
//     let update_value = document.getElementById("count").innerHTML;
//     console.log(update_value);
//     sessionStorage.setItem("autosave", update_value);
//     console.log("autosave :"+update_value);

//     if (update_value >= 5) {
//         setTimeout(() => { 
                
//             swal("Winners!", {
//                 icon: "https://ssb.wiki.gallery/images/b/be/ROBHeadSSBUWebsite.png",
//                 button: false,
//             });   
//             countNum = 0;
//             countNum2 = 0;
//             countNum3 = 0;
//             countNum4 = 0;
//             count.innerHTML = countNum;
//             count2.innerHTML = countNum2;
//             count3.innerHTML = countNum3;
//             count4.innerHTML = countNum4;
//           }, 100); 
//     }
// });


// //minus function team 2
// minusBtn2.addEventListener("click", () => {
// 	countNum2 -= 1;
// 	count2.innerHTML = countNum2;
//     let update_value = document.getElementById("count2").innerHTML;

//     if (update_value < 0) {
//         // https://sweetalert.js.org/docs/
//         swal("Invalid Value!", {
//             icon: "error",
//             button: false,
//           });
        
//         countNum2 = 0;
//         count2.innerHTML = countNum2;

//     }
// });

// //plus function team 2
// plusBtn2.addEventListener("click", () => {
// 	countNum2 += 1;
// 	count2.innerHTML = countNum2;
//     let update_value = document.getElementById("count2").innerHTML;
//     console.log(update_value);

//     if (update_value >= 5) {
//         setTimeout(() => { 
                
//             swal("Winners!", {
//                 icon: "https://ssb.wiki.gallery/images/1/1e/HeroHeadSSBUWebsite.png",
//                 button: false,
//             });   
            
//             countNum = 0;
//             countNum2 = 0;
//             countNum3 = 0;
//             countNum4 = 0;
//             count.innerHTML = countNum;
//             count2.innerHTML = countNum2;
//             count3.innerHTML = countNum3;
//             count4.innerHTML = countNum4;
//           }, 100); 
//     }
// });


// //minus function team 3
// minusBtn3.addEventListener("click", () => {
// 	countNum3 -= 1;
// 	count3.innerHTML = countNum3;
//     let update_value = document.getElementById("count3").innerHTML;

//     if (update_value < 0) {
//         // https://sweetalert.js.org/docs/
//         swal("Invalid Value!", {
//             icon: "error",
//             button: false,
//           });
        
//         countNum3 = 0;
//         count3.innerHTML = countNum3;

//     }
// });

// //plus function team 3
// plusBtn3.addEventListener("click", () => {
// 	countNum3 += 1;
// 	count3.innerHTML = countNum3;
//     let update_value = document.getElementById("count3").innerHTML;
//     console.log(update_value);

//     if (update_value >= 5) {
//         setTimeout(() => { 
                
//             swal("Winners!", {
//                 icon: "https://ssb.wiki.gallery/images/1/1d/Little_Mac_Palette_%28SSBU%29.png",
//                 button: false,
//             });   
            
//             countNum = 0;
//             countNum2 = 0;
//             countNum3 = 0;
//             countNum4 = 0;
//             count.innerHTML = countNum;
//             count2.innerHTML = countNum2;
//             count3.innerHTML = countNum3;
//             count4.innerHTML = countNum4;
//           }, 100); 
//     }
// });


//minus function team 4
// minusBtn4.addEventListener("click", () => {
// 	countNum4 -= 1;
// 	count4.innerHTML = countNum4;
//     let update_value = document.getElementById("count4").innerHTML;

//     if (update_value < 0) {
//         // https://sweetalert.js.org/docs/
//         swal("Invalid Value!", {
//             icon: "error",
//             button: false,
//           });
        
//         countNum4 = 0;
//         count4.innerHTML = countNum4;

//     }
// });

//plus function team 4
// plusBtn4.addEventListener("click", () => {
// 	countNum4 += 1;
// 	count4.innerHTML = countNum4;
//     let update_value = document.getElementById("count4").innerHTML;
//     console.log(update_value);

//     if (update_value >= 5) {
//         setTimeout(() => { 
                
//             swal("Winners!", {
//                 icon: "https://ssb.wiki.gallery/images/e/e3/IncineroarHeadSSBUWebsite.png",
//                 button: false,
//             });   
            
//             countNum = 0;
//             countNum2 = 0;
//             countNum3 = 0;
//             countNum4 = 0;
//             count.innerHTML = countNum;
//             count2.innerHTML = countNum2;
//             count3.innerHTML = countNum3;
//             count4.innerHTML = countNum4;
//           }, 100); 
//     }
// });


// Updated code.

// =============================
// CONFIG
// =============================
const WIN_SCORE = 5;

const teams = [
  {
    id: 1,
    icon: "https://ssb.wiki.gallery/images/b/be/ROBHeadSSBUWebsite.png",
    score: 0,
  },
  {
    id: 2,
    icon: "https://ssb.wiki.gallery/images/1/1e/HeroHeadSSBUWebsite.png",
    score: 0,
  },
  {
    id: 3,
    icon: "https://ssb.wiki.gallery/images/1/1d/Little_Mac_Palette_%28SSBU%29.png",
    score: 0,
  },
  {
    id: 4,
    icon: "https://ssb.wiki.gallery/images/e/e3/IncineroarHeadSSBUWebsite.png",
    score: 0,
  },
];

// =============================
// INIT
// =============================
teams.forEach((team) => {
  const minusBtn = document.getElementById(`minus-btn${team.id === 1 ? "" : team.id}`);
  const plusBtn = document.getElementById(`plus-btn${team.id === 1 ? "" : team.id}`);
  const countEl = document.getElementById(`count${team.id === 1 ? "" : team.id}`);

  countEl.textContent = team.score;

  minusBtn.addEventListener("click", () => updateScore(team, -1));
  plusBtn.addEventListener("click", () => updateScore(team, 1));
});

// =============================
// FUNCTIONS
// =============================

function updateScore(team, change) {
  team.score += change;

  if (team.score < 0) {
    team.score = 0;

    swal("Invalid Value!", {
      icon: "error",
      button: false,
    });

    return;
  }

  updateUI(team);

  if (team.score >= WIN_SCORE) {
    declareWinner(team);
  }
}

function updateUI(team) {
  const countEl = document.getElementById(`count${team.id === 1 ? "" : team.id}`);
  countEl.textContent = team.score;
}

function declareWinner(team) {
  setTimeout(() => {
    swal("Winners!", {
      icon: team.icon,
      button: false,
    });

    resetAllTeams();
  }, 100);
}

function resetAllTeams() {
  teams.forEach((team) => {
    team.score = 0;
    updateUI(team);
  });
}













