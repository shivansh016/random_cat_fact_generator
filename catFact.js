let btn = document.querySelector("button");
let url = "https://catfact.ninja/fact";
let audioFile = new Audio("bubbleSound.mp3");

btn.addEventListener("click",async ()=>{
    
    let para = document.getElementById("factPara");
    try{
        audioFile.currentTime = 0;
     audioFile.play();
    audioFile.volume= .5;
        let res = await axios.get(url);
        let fact = res.data.fact;
        para.innerText = fact;
    }catch(e){
        console.log("some error caught  : ", e);
        para.innerText = "some error in server!";
    }
})