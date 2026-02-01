let display = document.querySelector(".box1");
let buttons = document.querySelectorAll("button");
let buttonsArray = Array.from(buttons);
let string='';
buttonsArray.forEach(btn=>{
    btn.addEventListener('click',(e)=>{
        if(e.target.innerHTML=='DEL'){
            string=string.substring(0,string.length-1);
            display.innerText=string;
        }else if(e.target.innerHTML =="C"){
            string='';
            display.innerText = string;

        }else if(e.target.innerHTML== "="){
            if(string !=""){
            string=eval(string);

            display.innerText=string;
            }
        }else{
            string += e.target.innerHTML;
            display.innerText=string;
        }
    });
});