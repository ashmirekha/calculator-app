function append(num){
    document.getElementById("display").value+=num;
}
function backspace(){
    let number=document.getElementById("display");
    number.value=number.value.slice(0,-1);
}
function cleardisplay(){
    document.getElementById("display").value="";
}
function calculate(){
    let result=document.getElementById("display");
    try{
        result.value=eval(result.value);
    }
    catch{
        result.value="Error";
    }
}