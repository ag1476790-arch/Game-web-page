alert("Welcome To The Game");
let myscore=0;
let  compscore=0;
let Count=0;
let msg = document.getElementById("msg");
const myscorepara=document.querySelector("#myscore");
const compscorepara=document.querySelector("#compscore");
let count=document.getElementById("co");
const sw=((mw) =>{
    Count++;
    count.innerText=Count;
    if(mw){
        myscore++;
        myscorepara.innerText=myscore;
        console.log("You Win!!");
        msg.innerText="You Win";
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        console.log("You lose Computer Win!!");
        msg.innerText="You lose Computer Win!!";
        msg.style.backgroundColor="red";
    }
})

const comc=(() =>{
    const opt=["rock","paper","scissors"];
    const cal=Math.floor(Math.random()*3);
    return opt[cal];
    
})
const Game=((myc)  =>{
    console.log("my Choice:",myc);

    const compc=comc();
    console.log("Computer Choice:",compc);
    if(myc===compc){
        console.log("GAME IS DRAWN");
        msg.innerText="Draw";
        msg.style.backgroundColor="black";
        Count++;
        count.innerText=Count;
    }
    else{
        let mw=true;
        if(myc==="rock"){
            mw=compc==="scissors"? true:false;
        }
        else  if(myc==="paper"){
            mw=compc==="rock"? true:false;
        }
        else{
            mw=compc==="paper"? true:false;
        }
        sw(mw);
    }
})
const c1=document.querySelectorAll(".c1");
c1.forEach((c1)=>{
    console.log(c1);
    c1.addEventListener("click",() =>{
        const myc=c1.getAttribute("id")
        console.log("choice was clicked",myc);
        Game(myc);
        comc();
    })
})
let reset=document.getElementById("reset");
reset.addEventListener("click",()=>{
    myscore=0;
    compscore=0;
    myscorepara.innerText=myscore;
    compscorepara.innerText=compscore;
    msg.innerText="Let's Play";
    msg.style.backgroundColor="black";
    count.innerText="Count";
    Count=0;
    Game(myc);
    
})

