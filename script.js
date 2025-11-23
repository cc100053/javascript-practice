const titletext = document.getElementById("title");
const titlebtn = document.getElementById("change-btn");
const countnum = document.getElementById("count");
const addbtn = document.getElementById("add-btn");
const resetbtn = document.getElementById("reset-btn");
const timertext = document.getElementById("timer");
const resultdisplay = document.getElementById("result-display");

let timeleft = 3;
let count = 0;
let istimerrunning = false;
let gametimer;

const prizes = [
            "特賞：海外旅行！",
            "1等：MacBook Pro",
            "2等：高級焼肉券",
            "3等：タワシ",
            "残念賞：ハズレ..."
        ]

function starttimer(){

    istimerrunning = true;

    gametimer = setInterval(function(){
        timeleft -= 1;
        timertext.innerText = "残り時間：" + timeleft;

        if (timeleft <= 0){
            clearInterval(gametimer);

            titletext.innerText = "時間切れ";
            titletext.style.color = "blue";
            addbtn.disabled = true;
        }
    }, 1000);
}

titlebtn.addEventListener("click", function(){
    console.log("titlebtn was pressed");

    titletext.innerText = "勉強してる";
    titletext.style.color = "red";
});

addbtn.addEventListener("click", function(){
    console.log("addbtn was pressed");

    if (istimerrunning == false){
        starttimer();
    }

    count += 1;

    countnum.innerText = count;

    if (count > 5){
        titletext.style.color = "green";
        titletext.innerText = "大当たり！くじの結果は：";

        const randomnum = Math.floor(Math.random()*prizes.length);

        resultdisplay.innerText = prizes[randomnum];

        addbtn.disabled = true;
        addbtn.innerText = "終了";

        clearInterval(gametimer);
        istimerrunning = false;
    }

});

resetbtn.addEventListener("click", function(){
    console.log("resetbtn was pressed");

    count = 0;
    timeleft = 3;

    countnum.innerText = count;
    timertext.innerText = "残り時間：" + timeleft;

    titletext.innerText = "こんにちは";
    titletext.style.color = "black";

    addbtn.innerText = "+1";
    addbtn.disabled = false;

    istimerrunning = false;

    resultdisplay.innerText = "";

});

