// team 1
let minusBtn = document.getElementById("minus-btn");
let count = document.getElementById("count");
let plusBtn = document.getElementById("plus-btn");

let countNum = 0;
count.innerHTML = countNum;

// team 2

let minusBtn2 = document.getElementById("minus-btn2");
let count2 = document.getElementById("count2");
let plusBtn2 = document.getElementById("plus-btn2");

let countNum2 = 0;
count2.innerHTML = countNum2;

//minus function team 1
minusBtn.addEventListener("click", () => {
	countNum -= 1;
	count.innerHTML = countNum;
    let update_value = document.getElementById("count").innerHTML;

    if (update_value < 0) {
        // https://sweetalert.js.org/docs/
        swal("Invalid Value!", {
            icon: "error",
            button: false,
          });
          
        countNum = 0;
        count.innerHTML = countNum;
    }
});

//plus function team 1
plusBtn.addEventListener("click", () => {
	countNum += 1;
	count.innerHTML = countNum;
    let update_value = document.getElementById("count").innerHTML;
    console.log(update_value);

    if (update_value >= 5) {
        setTimeout(() => { 
                
            swal("Winners!", {
                icon: "success",
                button: false,
            });   
            countNum = 0;
            countNum2 = 0;
            count.innerHTML = countNum;
            count2.innerHTML = countNum2;
          }, 100); 
    }
});


//minus function team 2
minusBtn2.addEventListener("click", () => {
	countNum2 -= 1;
	count2.innerHTML = countNum2;
    let update_value = document.getElementById("count2").innerHTML;

    if (update_value < 0) {
        // https://sweetalert.js.org/docs/
        swal("Invalid Value!", {
            icon: "error",
            button: false,
          });
        
        countNum2 = 0;
        count2.innerHTML = countNum2;

    }
});

//plus function team 2
plusBtn2.addEventListener("click", () => {
	countNum2 += 1;
	count2.innerHTML = countNum2;
    let update_value = document.getElementById("count2").innerHTML;
    console.log(update_value);

    if (update_value >= 5) {
        setTimeout(() => { 
                
            swal("Winners!", {
                icon: "success",
                button: false,
            });   
            
            countNum = 0;
            countNum2 = 0;
            count.innerHTML = countNum;
            count2.innerHTML = countNum2;
          }, 100); 
    }
});


//random number






