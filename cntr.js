let count = Number(localStorage.getItem("count"));
let display = document.getElementById("display");
display.textContent=count
function inBtn(){
    count+=1
    display.textContent = count;
    localStorage.setItem("count",count);
}

function resBtn(){
    count=0;
    display.textContent = count
    localStorage.setItem("count",count)

}

function deBtn(){
    count-=1
    display.textContent=count;
    localStorage.setItem("count",count);
}