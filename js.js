const state={
  max:10,
  number:0,
  score:10,
  attempts:0,
  history:[],
  gameOver:false,
  highscore:Number(localStorage.getItem("hs"))||0
};

const el={
  input:document.getElementById("input"),
  score:document.getElementById("score"),
  attempts:document.getElementById("attempts"),
  highscore:document.getElementById("highscore"),
  status:document.getElementById("status"),
  history:document.getElementById("history"),
  rangeText:document.getElementById("rangeText")
};

function init(){
  state.number=Math.floor(Math.random()*state.max)+1;
  state.score=10;
  state.attempts=0;
  state.history=[];
  state.gameOver=false;
  render();
}

function render(){
  el.score.textContent=state.score;
  el.attempts.textContent=state.attempts;
  el.highscore.textContent=state.highscore;
  el.rangeText.textContent=`Guess a number between 1 and ${state.max}`;
  el.history.innerHTML=state.history.map(n=>`<span>${n}</span>`).join("");
  el.input.disabled=state.gameOver;
}

function check(){
  if(state.gameOver) return;

  const g=Number(el.input.value);

  if(!g||g<1||g>state.max){
    setStatus("⚠️ Please enter a valid number within the range.","error");
    return;
  }

  state.attempts++;
  state.history.push(g);

  if(g===state.number){
    state.gameOver=true;
    setStatus("🎉 Perfect! You guessed the number correctly.","success");

    if(state.score>state.highscore){
      state.highscore=state.score;
      localStorage.setItem("hs",state.highscore);
    }

  }else{
    state.score--;
    setStatus(
      g < state.number 
        ? "📉 Too low — try a higher number." 
        : "📈 Too high — try a smaller number.",
      "error"
    );

    if(state.score<=0){
      state.gameOver=true;
      setStatus(`💀 Game over! The correct number was ${state.number}. Try again!`,"error");
    }
  }

  el.input.value="";
  render();
}

function setStatus(msg,cls){
  el.status.textContent=msg;
  el.status.className="status "+cls;
}

function reset(){
  init();
  setStatus("🔄 New game started! Make your first guess.","");
}

function hint(){
  if(state.gameOver) return;
  const h=state.number%2===0?"even":"odd";
  setStatus(`💡 Hint: The number is ${h}.`,"");
  state.score--;
  render();
}

/* EVENTS */
document.getElementById("check").onclick=check;
document.getElementById("reset").onclick=reset;
document.getElementById("hint").onclick=hint;

el.input.addEventListener("keydown",e=>{
  if(e.key==="Enter") check();
});

document.querySelectorAll(".diff-btn").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll(".diff-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    state.max=Number(btn.dataset.max);
    reset();
  };
});

init();