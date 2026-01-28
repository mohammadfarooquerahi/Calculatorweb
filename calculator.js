let mainDisplay = document.querySelector(".CalMainDisplay");
let buttons = document.querySelectorAll("button");
let history= document.querySelector(".CalHistory");

let mainText = "";
let textarray = Array.from(buttons);
textarray.forEach(button =>{
    button.addEventListener("click" , (e) =>{
        if(e.target.innerHTML == "="){
            mainText = eval(mainText.replace("%" ,"/100"));
            mainDisplay.value = mainText;
            history.value = mainText; 
            // let equation = mainText;
            // history.value += equation + " = " + mainText + "\n";
        }
        else if(e.target.innerHTML == "CLR"){
            mainText = "";
            mainDisplay.value = mainText;
            history.value = "";
        }
        else if(e.target.innerHTML == "DEL"){
            mainText = mainText.substring(0 , mainText.length-1);
            mainDisplay.value = mainText;
        }
        else{
            mainText += e.target.innerHTML;
            mainDisplay.value = mainText;
        }
    })
})