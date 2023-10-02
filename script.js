let minusBtn = document.getElementById("minus-btn");
let count = document.getElementById("count");
let plusBtn = document.getElementById("plus-btn");

let countNum = 0;
count.innerHTML = countNum;

//minus function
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

//plus function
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
            count.innerHTML = countNum;
          }, 100); 
    }
});





