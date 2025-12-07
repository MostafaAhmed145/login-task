

let lastName = document.querySelector(".lastName")
let ferstName = document.querySelector(".ferstName")
let usrAge = document.querySelector(".usrAge")
let btn = document.querySelector(".btn")


function getUserData(e) {
    e.preventDefault()

    let regxName = /^[a-zA-Z]{3,15}$/



    function validateField(input , regx ) {
         if (regx.test(input.value)) {
            return true
         }

         else {
            
            input.style.outline = "1px solid red"
            setTimeout(()=>{
           input.style.outline = "none"
        } , 4000)

        return false
         }
    }

    let validFerst = validateField(lastName , regxName)
    let validLast = validateField(ferstName , regxName)



  


    if (Number(usrAge.value) >= 18 && Number(usrAge.value) < 70) {
        console.log("tmaaaaaaaaaaaaaaaaaaam");
    }else{
        console.log("moshtmaaaaaaaamggggggggggggggggggggggggggggggg");
        usrAge.style.outline = "1px solid red"
        
        setTimeout(()=>{
           usrAge.style.outline = "none"
        } , 4000)
    }


    if ( validFerst && validLast && (Number(usrAge.value) >= 18 && Number(usrAge.value) < 70) ) {
        console.log("klo tmam ya ghale");
        window.location.href = "https://google.com";
        
    }else{
        console.log("hokha");
        
    }

    
}

btn.addEventListener("click" , getUserData)

console.log("mostafa ahmed hassan mohammed");


