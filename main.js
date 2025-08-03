const display = document.getElementById("display");


function appendToDisplay(input){
    display.value += input;

}
function clearDisplay(){
    display.value = "";

}
function oneClearDisplay(){
    const currentDisplay = display.value;
    if(currentDisplay.length>1){
        display.value = currentDisplay.slice(0,-1);

    }
    else{
        display.value =' ';
    }
}
function calculate(){
    try{
        display.value = eval(display.value)

    }
    catch (error){
        display.value = "Error"
    }
}