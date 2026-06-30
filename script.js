/* ================================================================
   STAR FIELD
   ================================================================ */
(function(){
  const c=document.getElementById('stars')
  for(let i=0;i<180;i++){
    const s=document.createElement('div')
    const sz=Math.random()*2.5+0.5
    s.className='star'
    s.style.cssText=`width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;--d:${2+Math.random()*4}s;--delay:${Math.random()*5}s`
    c.appendChild(s)
  }
})()

/* ================================================================
   WELCOME + GREETING
   ================================================================ */
let playerName=''
const GREETINGS={morning:{icon:'☀️',msg:'Good morning'},afternoon:{icon:'🌤️',msg:'Good afternoon'},evening:{icon:'🌆',msg:'Good evening'},night:{icon:'🌙',msg:'Good night'}}

function getTimeGreet(){
  const h=new Date().getHours()
  if(h>=5&&h<12)return GREETINGS.morning
  if(h>=12&&h<17)return GREETINGS.afternoon
  if(h>=17&&h<21)return GREETINGS.evening
  return GREETINGS.night
}

function enterHub(){
  const val=document.getElementById('name-input').value.trim()
  if(!val){document.getElementById('name-input').style.borderColor='#ff6666';return}
  playerName=val
  document.getElementById('welcome').style.display='none'
  const g=getTimeGreet()
  const gbar=document.getElementById('greeting-bar')
  gbar.style.display='flex'
  document.getElementById('greet-text').textContent=`${g.icon} ${g.msg}, ${playerName}! Ready to play?`
  document.getElementById('hub').style.display='block'
  setInterval(()=>{document.getElementById('greet-time').textContent=new Date().toLocaleTimeString()},1000)
  document.getElementById('greet-time').textContent=new Date().toLocaleTimeString()
  drawSnakeIdle()
}

document.getElementById('name-input').addEventListener('keydown',e=>{if(e.key==='Enter')enterHub()})

/* ================================================================
   GAME NAVIGATION
   ================================================================ */
let currentGame=null
function openGame(id){
  document.querySelectorAll('.game-card').forEach(c=>c.classList.remove('active'))
  document.querySelectorAll('.game-panel').forEach(p=>p.classList.remove('active'))
  document.getElementById(id).classList.add('active')
  document.getElementById('back-bar').style.display='block'
  document.querySelector(`.game-card[onclick="openGame('${id}')"]`).classList.add('active')
  currentGame=id
  if(id==='snake'&&!snakeRunning)drawSnakeIdle()
  if(id==='ttt')initTTT()
  if(id==='memory')initMemory()
  if(id==='cricket')initCricket()
  if(id==='ludo')initLudo()
  if(id==='puzzle')initPuzzle()
  if(id==='sudoku')initSudoku('easy')
  if(id==='quiz')initQuiz()
  if(id==='scramble')initScramble()
  if(id==='math')initMath()
  if(id==='bikerace')initBikeRace()
  if(id==='carrace')initCarRace()
  if(id==='busride')initBusRide()
}

function goHome(){
  document.querySelectorAll('.game-panel').forEach(p=>p.classList.remove('active'))
  document.querySelectorAll('.game-card').forEach(c=>c.classList.remove('active'))
  document.getElementById('back-bar').style.display='none'
  clearInterval(snakeTimer)
  clearInterval(puzzleTimer)
  clearInterval(mathTimer)
  clearInterval(brTimer)
  clearInterval(crTimer)
  clearInterval(busTimer)
  snakeRunning=false;brRunning=false;crRunning=false;busRunning=false
  currentGame=null
}

/* ================================================================
   SNAKE
   ================================================================ */
const CELL=20,COLS=15,ROWS=15
let snake,dx,dy,nextDx,nextDy,sFood,snakeTimer,snakeRunning=false,snakeScore=0,snakeBest=0
const sc=document.getElementById('snakeCanvas'),sctx=sc.getContext('2d')

function startSnake(){
  clearInterval(snakeTimer)
  snake=[{x:7,y:7},{x:6,y:7},{x:5,y:7}]
  dx=1;dy=0;nextDx=1;nextDy=0;snakeScore=0
  document.getElementById('snake-score').textContent=0
  document.getElementById('snake-msg').textContent='Use arrow keys or buttons'
  placeSnakeFood();snakeRunning=true
  snakeTimer=setInterval(tickSnake,140)
}
function placeSnakeFood(){
  do{sFood={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*ROWS)}}
  while(snake.some(s=>s.x===sFood.x&&s.y===sFood.y))
}
function snakeDir(ddx,ddy){
  if(!snakeRunning)startSnake()
  if(ddx===1&&dx===-1||ddx===-1&&dx===1)return
  if(ddy===1&&dy===-1||ddy===-1&&dy===1)return
  nextDx=ddx;nextDy=ddy
}
function tickSnake(){
  dx=nextDx;dy=nextDy
  const head={x:snake[0].x+dx,y:snake[0].y+dy}
  if(head.x<0||head.x>=COLS||head.y<0||head.y>=ROWS||snake.some(s=>s.x===head.x&&s.y===head.y)){
    clearInterval(snakeTimer);snakeRunning=false
    document.getElementById('snake-msg').textContent=`Game over! Score: ${snakeScore}. Press New Game.`
    return
  }
  snake.unshift(head)
  if(head.x===sFood.x&&head.y===sFood.y){
    snakeScore++;document.getElementById('snake-score').textContent=snakeScore
    if(snakeScore>snakeBest){snakeBest=snakeScore;document.getElementById('snake-best').textContent=snakeBest}
    placeSnakeFood()
  }else snake.pop()
  drawSnake()
}
function drawSnake(){
  sctx.clearRect(0,0,sc.width,sc.height)
  snake.forEach((s,i)=>{
    sctx.fillStyle=i===0?'#6ee7f7':i%2===0?'#38bdf8':'#0ea5e9'
    sctx.beginPath();sctx.roundRect(s.x*CELL+1,s.y*CELL+1,CELL-2,CELL-2,4);sctx.fill()
    if(i===0){
      sctx.fillStyle='#fff'
      const ex=s.x*CELL+(dx===1?14:dx===-1?4:6),ey=s.y*CELL+(dy===1?14:dy===-1?4:6)
      sctx.beginPath();sctx.arc(ex,ey,2.5,0,Math.PI*2);sctx.fill()
      sctx.beginPath();sctx.arc(ex+(dy!==0?6:0),ey+(dy===0?6:0),2.5,0,Math.PI*2);sctx.fill()
    }
  })
  sctx.fillStyle='#f87171'
  sctx.beginPath();sctx.arc(sFood.x*CELL+CELL/2,sFood.y*CELL+CELL/2,CELL/2-2,0,Math.PI*2);sctx.fill()
  sctx.fillStyle='rgba(255,255,255,.4)'
  sctx.beginPath();sctx.arc(sFood.x*CELL+CELL/2-2,sFood.y*CELL+CELL/2-2,2,0,Math.PI*2);sctx.fill()
}
function drawSnakeIdle(){
  sctx.clearRect(0,0,sc.width,sc.height)
  sctx.fillStyle='#a8b8d8';sctx.font='14px system-ui';sctx.textAlign='center'
  sctx.fillText('Press New Game to start',sc.width/2,sc.height/2)
}
document.addEventListener('keydown',e=>{
  const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}
  if(m[e.key]){e.preventDefault();if(!snakeRunning)startSnake();snakeDir(...m[e.key])}
})

/* ================================================================
   TIC-TAC-TOE
   ================================================================ */
const WLINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
let tBoard,tOver,xW=0,oW=0,dW=0
function initTTT(){
  tBoard=Array(9).fill(null);tOver=false
  document.getElementById('ttt-status').textContent='Your turn (X)'
  const bd=document.getElementById('ttt-board');bd.innerHTML=''
  for(let i=0;i<9;i++){
    const c=document.createElement('div')
    c.className='ttt-cell';c.dataset.i=i
    c.onclick=()=>tttClick(i);bd.appendChild(c)
  }
}
function tttClick(i){if(tOver||tBoard[i])return;tPlace(i,'X');if(!tOver)setTimeout(tAI,350)}
function tPlace(i,p){
  tBoard[i]=p
  const c=document.querySelector(`[data-i="${i}"]`)
  c.textContent=p==='X'?'✕':'○';c.classList.add(p.toLowerCase(),'taken')
  const w=tCheck(p)
  if(w){
    w.forEach(idx=>document.querySelector(`[data-i="${idx}"]`).classList.add('win'))
    tOver=true
    if(p==='X'){xW++;document.getElementById('xw').textContent=xW;document.getElementById('ttt-status').textContent='🎉 You win!'}
    else{oW++;document.getElementById('ow').textContent=oW;document.getElementById('ttt-status').textContent='🤖 AI wins!'}
    return
  }
  if(tBoard.every(v=>v)){tOver=true;dW++;document.getElementById('dw').textContent=dW;document.getElementById('ttt-status').textContent="It's a draw!";return}
  const n=p==='X'?'O':'X';document.getElementById('ttt-status').textContent=n==='X'?'Your turn (X)':'AI thinking…'
}
function tCheck(p){for(const l of WLINES)if(l.every(i=>tBoard[i]===p))return l;return null}
function minimax(b,d,isMax){
  if(WLINES.some(l=>l.every(i=>b[i]==='O')))return 10-d
  if(WLINES.some(l=>l.every(i=>b[i]==='X')))return d-10
  if(b.every(v=>v))return 0
  let best=isMax?-Infinity:Infinity
  for(let i=0;i<9;i++){if(!b[i]){b[i]=isMax?'O':'X';const s=minimax(b,d+1,!isMax);b[i]=null;best=isMax?Math.max(best,s):Math.min(best,s)}}
  return best
}
function tAI(){
  if(tOver)return;let best=-Infinity,move=-1
  for(let i=0;i<9;i++){if(!tBoard[i]){tBoard[i]='O';const s=minimax(tBoard,0,false);tBoard[i]=null;if(s>best){best=s;move=i}}}
  if(move!==-1)tPlace(move,'O')
}

/* ================================================================
   MEMORY
   ================================================================ */
const MEMOJIS=['🦊','🐬','🌸','⚡','🍄','🎸','🦋','🔮']
let mFlipped,mLocked,mMoves,mMatched
function initMemory(){
  mFlipped=[];mLocked=false;mMoves=0;mMatched=0
  document.getElementById('mem-moves').textContent=0;document.getElementById('mem-pairs').textContent=0
  document.getElementById('mem-status').textContent=''
  const pairs=shuffle([...MEMOJIS,...MEMOJIS])
  const bd=document.getElementById('mem-board');bd.innerHTML=''
  pairs.forEach(em=>{
    const card=document.createElement('div');card.className='mem-card';card.dataset.em=em
    card.innerHTML=`<div class="card-face card-front">?</div><div class="card-face card-back">${em}</div>`
    card.onclick=()=>memFlip(card,em);bd.appendChild(card)
  })
}
function memFlip(card,em){
  if(mLocked||card.classList.contains('flipped')||card.classList.contains('matched'))return
  card.classList.add('flipped');mFlipped.push({card,em})
  if(mFlipped.length===2){
    mMoves++;document.getElementById('mem-moves').textContent=mMoves;mLocked=true
    const[a,b]=mFlipped
    if(a.em===b.em){
      setTimeout(()=>{
        a.card.classList.add('matched');b.card.classList.add('matched')
        a.card.classList.remove('flipped');b.card.classList.remove('flipped')
        mMatched++;document.getElementById('mem-pairs').textContent=mMatched
        if(mMatched===MEMOJIS.length)document.getElementById('mem-status').textContent=`🎉 Done in ${mMoves} moves!`
        mFlipped=[];mLocked=false
      },500)
    }else{
      setTimeout(()=>{
        a.card.classList.remove('flipped');b.card.classList.remove('flipped')
        mFlipped=[];mLocked=false
      },900)
    }
  }
}

/* ================================================================
   CRICKET
   ================================================================ */
let cRuns,cWickets,cBalls,cTarget,cInning,cOver,cOvers
function initCricket(){
  cRuns=0;cWickets=0;cBalls=0;cTarget=null;cInning=1;cOver=[];cOvers=[]
  document.getElementById('your-runs').textContent=0
  document.getElementById('your-wkts').textContent='Wickets: 0/5'
  document.getElementById('target-runs').textContent='—'
  document.getElementById('ai-wkts').textContent='Overs: 0.0'
  document.getElementById('ball-result').textContent='●'
  document.getElementById('cricket-status').textContent='You bat first! Pick a shot.'
  document.getElementById('over-dots').innerHTML=''
  // AI bats first to set target
  let aiRuns=0,aiW=0
  for(let b=0;b<30;b++){
    const r=Math.random()
    if(r<.15)aiW++
    else aiRuns+=[0,1,2,3,4,6][Math.floor(Math.random()*6)]
    if(aiW>=5)break
  }
  cTarget=aiRuns+1
  document.getElementById('target-runs').textContent=cTarget
  document.getElementById('cricket-status').textContent=`Chase ${cTarget} in 5 overs!`
}
function playShot(choice){
  if(cWickets>=5||cBalls>=30){return}
  const chance=Math.random()
  let result
  if(choice===6&&chance<.35)result='W'
  else if(choice===4&&chance<.2)result='W'
  else if(chance<.12)result='W'
  else{
    const possible=[0,choice,choice===6?6:choice-1]
    result=possible[Math.floor(Math.random()*possible.length)]
    if(result<0)result=0
  }
  cBalls++
  const el=document.getElementById('ball-result')
  el.className='ball-result flash'
  setTimeout(()=>el.className='ball-result',500)
  if(result==='W'){
    cWickets++
    el.textContent='❌ OUT!'
    const dot=makeDot('W')
    dot.textContent='W';dot.classList.add('wicket')
    cOver.push(dot)
  }else{
    cRuns+=result
    el.textContent=result===0?'●':result===4?'4️⃣':result===6?'6️⃣':result
    const dot=makeDot(result)
    dot.textContent=result===0?'·':result;dot.classList.add('run'+Math.min(result,4))
    cOver.push(dot)
  }
  document.getElementById('your-runs').textContent=cRuns
  document.getElementById('your-wkts').textContent=`Wickets: ${cWickets}/5`
  document.getElementById('ai-wkts').textContent=`Overs: ${Math.floor(cBalls/6)}.${cBalls%6}`
  const od=document.getElementById('over-dots')
  od.innerHTML='';cOver.forEach(d=>od.appendChild(d))
  if(cBalls%6===0){cOvers.push([...cOver]);cOver=[]}
  checkCricketEnd()
}
function makeDot(v){const d=document.createElement('div');d.className='dot';return d}
function checkCricketEnd(){
  if(cRuns>=cTarget){
    document.getElementById('cricket-status').textContent=`🏆 You win! ${cRuns}/${cWickets} (${Math.floor(cBalls/6)}.${cBalls%6} ov)`
    return
  }
  if(cWickets>=5||cBalls>=30){
    const diff=cTarget-cRuns
    document.getElementById('cricket-status').textContent=`😞 You lost by ${diff} runs. (${cRuns}/${cWickets})`
  }
}

/* ================================================================
   LUDO (simplified — 4 tokens per player, 1 human vs 1 AI)
   ================================================================ */
const LUDO_PATH=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]];
let lTokens,lTurn,lDice,lMessage
function initLudo(){
  lTurn=0;lDice=0
  lTokens={
    human:[{pos:-1,home:false},{pos:-1,home:false},{pos:-1,home:false},{pos:-1,home:false}],
    ai:[{pos:-1,home:false},{pos:-1,home:false},{pos:-1,home:false},{pos:-1,home:false}]
  }
  renderLudoBoard();updateLudoScores()
  document.getElementById('ludo-status').textContent=`Your turn! Roll the dice.`
}
function renderLudoBoard(){
  const bd=document.getElementById('ludo-board');bd.innerHTML=''
  for(let r=0;r<15;r++)for(let c=0;c<15;c++){
    const cell=document.createElement('div');cell.className='ludo-cell'
    cell.id=`lc-${r}-${c}`
    if((r<6&&c<6)||(r<6&&c>8)||(r>8&&c<6)||(r>8&&c>8))cell.style.background='#ffffff05'
    if(r<6&&c<6)cell.style.background='#ff444420'
    if(r<6&&c>8)cell.style.background='#4444ff20'
    if(r>8&&c<6)cell.style.background='#44ff4420'
    if(r>8&&c>8)cell.style.background='#ffff0020'
    if(r===7&&c===7){cell.style.background='#ffffff10';cell.textContent='⭐'}
    bd.appendChild(cell)
  }
  // Place tokens
  lTokens.human.forEach((t,i)=>{
    const cell=t.pos===-1?document.getElementById(`lc-${1+Math.floor(i/2)*2}-${1+(i%2)*2}`):
      t.home?document.getElementById('lc-7-7'):document.getElementById(`lc-${LUDO_PATH[t.pos%LUDO_PATH.length][0]}-${LUDO_PATH[t.pos%LUDO_PATH.length][1]}`)
    if(cell){const tok=document.createElement('div');tok.className='token';tok.style.background='#ef4444';tok.style.color='#fff';tok.textContent=i+1;tok.onclick=()=>moveToken('human',i);cell.appendChild(tok)}
  })
  lTokens.ai.forEach((t,i)=>{
    const cell=t.pos===-1?document.getElementById(`lc-${9+Math.floor(i/2)*2}-${9+(i%2)*2}`):
      t.home?document.getElementById('lc-7-7'):document.getElementById(`lc-${LUDO_PATH[(t.pos+26)%LUDO_PATH.length][0]}-${LUDO_PATH[(t.pos+26)%LUDO_PATH.length][1]}`)
    if(cell){const tok=document.createElement('div');tok.className='token';tok.style.background='#3b82f6';tok.style.color='#fff';tok.textContent=i+1;cell.appendChild(tok)}
  })
}
function rollDice(){
  if(lTurn!==0)return
  lDice=Math.floor(Math.random()*6)+1
  const faces=['','⚀','⚁','⚂','⚃','⚄','⚅']
  document.getElementById('dice-btn').textContent=faces[lDice]
  document.getElementById('ludo-status').textContent=`You rolled ${lDice}! Click a token to move.`
  if(lDice===6){
    // Auto bring out a token if all home
    const out=lTokens.human.filter(t=>t.pos===-1)
    if(out.length===4){lTokens.human[0].pos=0;renderLudoBoard();document.getElementById('ludo-status').textContent=`Rolled 6! Token entered. Roll again.`}
  }
}
function moveToken(player,idx){
  if(player!=='human'||lTurn!==0||lDice===0)return
  const t=lTokens.human[idx]
  if(t.pos===-1&&lDice===6){t.pos=0}
  else if(t.pos>=0){
    t.pos+=lDice
    if(t.pos>=LUDO_PATH.length){t.pos=LUDO_PATH.length-1;t.home=true}
  }
  lDice=0
  const wins=lTokens.human.filter(t=>t.home).length
  if(wins===4){renderLudoBoard();document.getElementById('ludo-status').textContent='🏆 You win!';updateLudoScores();return}
  lTurn=1;renderLudoBoard();updateLudoScores()
  setTimeout(aiLudoMove,800)
}
function aiLudoMove(){
  const d=Math.floor(Math.random()*6)+1
  const faces=['','⚀','⚁','⚂','⚃','⚄','⚅']
  document.getElementById('dice-btn').textContent=faces[d]
  const movable=lTokens.ai.filter(t=>!t.home&&(t.pos>=0||(d===6&&t.pos===-1)))
  if(movable.length>0){
    const t=movable[0]
    if(t.pos===-1)t.pos=0;else{t.pos+=d;if(t.pos>=LUDO_PATH.length){t.pos=LUDO_PATH.length-1;t.home=true}}
  }
  const wins=lTokens.ai.filter(t=>t.home).length
  lTurn=0;renderLudoBoard();updateLudoScores()
  if(wins===4){document.getElementById('ludo-status').textContent='🤖 AI wins!'}
  else document.getElementById('ludo-status').textContent=`Your turn! Roll the dice.`
}
function updateLudoScores(){
  const h=lTokens.human.filter(t=>t.home).length,a=lTokens.ai.filter(t=>t.home).length
  document.getElementById('ludo-scores').innerHTML=`<span class="stat">You: <strong>${h}/4 home</strong></span><span class="stat">AI: <strong>${a}/4 home</strong></span>`
}

/* ================================================================
   15-PUZZLE
   ================================================================ */
let pTiles,pMoves,puzzleTimer,pSecs,pSolved
function initPuzzle(){
  clearInterval(puzzleTimer);pMoves=0;pSecs=0;pSolved=false
  document.getElementById('p-moves').textContent=0
  document.getElementById('p-time').textContent='0s'
  document.getElementById('puzzle-status').textContent=''
  const nums=Array.from({length:16},(_,i)=>i)
  do{for(let i=15;i>0;i--){const j=Math.floor(Math.random()*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]]}}
  while(!isSolvable(nums)||isSolved(nums))
  pTiles=[...nums]
  renderPuzzle()
  puzzleTimer=setInterval(()=>{if(!pSolved){pSecs++;document.getElementById('p-time').textContent=pSecs+'s'}},1000)
}
function isSolvable(a){
  let inv=0;const arr=a.filter(v=>v!==0)
  for(let i=0;i<arr.length-1;i++)for(let j=i+1;j<arr.length;j++)if(arr[i]>arr[j])inv++
  const row=Math.floor(a.indexOf(0)/4)
  return(inv+row)%2===0
}
function isSolved(a){return a.every((v,i)=>v===(i===15?0:i+1))}
function renderPuzzle(){
  const bd=document.getElementById('puzzle-board');bd.innerHTML=''
  pTiles.forEach((v,i)=>{
    const t=document.createElement('div');t.className='p-tile'+(v===0?' empty':'')
    if(v!==0)t.textContent=v
    if(v!==0)t.onclick=()=>movePTile(i)
    bd.appendChild(t)
  })
}
function movePTile(i){
  const z=pTiles.indexOf(0)
  const adj=[i-1,i+1,i-4,i+4]
  if(adj.includes(z)&&!((i%4===0&&z===i-1)||(i%4===3&&z===i+1)));else if(!adj.includes(z))return
  if((i%4===0&&z===i-1)||(i%4===3&&z===i+1))return;
  [pTiles[i],pTiles[z]]=[pTiles[z],pTiles[i]]
  pMoves++;document.getElementById('p-moves').textContent=pMoves
  renderPuzzle()
  if(isSolved(pTiles)){pSolved=true;clearInterval(puzzleTimer);document.getElementById('puzzle-status').textContent=`🎉 Solved in ${pMoves} moves & ${pSecs}s!`}
}

/* ================================================================
   SUDOKU
   ================================================================ */
const EASY_PUZZLE='530070000600195000098000060800060003400803001700020006060000280000419005000080079'
const HARD_PUZZLE='800000000003600000070090200060005030004080070030001006006000050001605800000000000'
let sGrid,sGiven,sErrors
function initSudoku(diff){
  sErrors=0;document.getElementById('s-errors').textContent=0
  document.getElementById('sudoku-status').textContent=''
  const src=diff==='easy'?EASY_PUZZLE:HARD_PUZZLE
  sGrid=src.split('').map(Number)
  sGiven=sGrid.map(v=>v!==0)
  renderSudoku()
}
function renderSudoku(){
  const bd=document.getElementById('sudoku-board');bd.innerHTML=''
  sGrid.forEach((v,i)=>{
    const cell=document.createElement('input')
    cell.className='s-cell'+(sGiven[i]?' given':'')
    cell.maxLength=1;cell.value=v||''
    if(sGiven[i])cell.readOnly=true
    else{
      cell.addEventListener('input',()=>{
        const n=parseInt(cell.value)||0
        if(n<1||n>9){cell.value='';sGrid[i]=0;return}
        sGrid[i]=n
        if(!validMove(i,n)){sErrors++;document.getElementById('s-errors').textContent=sErrors;cell.classList.add('error')}
        else{cell.classList.remove('error')}
        if(sGrid.every((v,j)=>v&&validMove(j,v)))document.getElementById('sudoku-status').textContent='🎉 Solved!'
      })
    }
    bd.appendChild(cell)
  })
}
function validMove(i,v){
  const row=Math.floor(i/9),col=i%9
  for(let c=0;c<9;c++)if(c!==col&&sGrid[row*9+c]===v)return false
  for(let r=0;r<9;r++)if(r!==row&&sGrid[r*9+col]===v)return false
  const br=Math.floor(row/3)*3,bc=Math.floor(col/3)*3
  for(let r=br;r<br+3;r++)for(let c=bc;c<bc+3;c++)if(r!==row&&c!==col&&sGrid[r*9+c]===v)return false
  return true
}
function solveSudoku(){
  const g=[...sGrid]
  if(sudokuSolve(g)){sGrid=g;renderSudoku();document.getElementById('sudoku-status').textContent='💡 Hint revealed!'}
}
function sudokuSolve(g){
  const i=g.indexOf(0);if(i===-1)return true
  for(let n=1;n<=9;n++){g[i]=n;if(validMoveG(g,i,n)&&sudokuSolve(g))return true;g[i]=0}
  return false
}
function validMoveG(g,i,v){
  const row=Math.floor(i/9),col=i%9
  for(let c=0;c<9;c++)if(c!==col&&g[row*9+c]===v)return false
  for(let r=0;r<9;r++)if(r!==row&&g[r*9+col]===v)return false
  const br=Math.floor(row/3)*3,bc=Math.floor(col/3)*3
  for(let r=br;r<br+3;r++)for(let c=bc;c<bc+3;c++)if((r*9+c)!==i&&g[r*9+c]===v)return false
  return true
}

/* ================================================================
   QUIZ
   ================================================================ */
const QUESTIONS=[
  {q:'Which planet is closest to the Sun?',opts:['Venus','Mercury','Mars','Earth'],a:1},
  {q:'How many sides does a hexagon have?',opts:['5','6','7','8'],a:1},
  {q:'What is the chemical symbol for gold?',opts:['Go','Gd','Au','Ag'],a:2},
  {q:'Who painted the Mona Lisa?',opts:['Van Gogh','Picasso','Da Vinci','Raphael'],a:2},
  {q:'What is the largest ocean on Earth?',opts:['Atlantic','Indian','Arctic','Pacific'],a:3},
  {q:'In which year did World War II end?',opts:['1943','1944','1945','1946'],a:2},
  {q:'What is the square root of 144?',opts:['11','12','13','14'],a:1},
  {q:'Which country has the most natural lakes?',opts:['USA','Russia','Canada','Brazil'],a:2},
  {q:'What is the fastest land animal?',opts:['Lion','Leopard','Cheetah','Horse'],a:2},
  {q:'How many bones are in the adult human body?',opts:['196','206','216','226'],a:1},
]
let qIndex,qScore
function initQuiz(){qIndex=0;qScore=0;document.getElementById('q-score').textContent=0;showQuestion()}
function showQuestion(){
  if(qIndex>=QUESTIONS.length){document.getElementById('quiz-status').textContent=`🎉 Quiz done! Score: ${qScore}/${QUESTIONS.length}`;document.getElementById('quiz-game').style.opacity='.5';return}
  document.getElementById('quiz-status').textContent=''
  document.getElementById('quiz-game').style.opacity='1'
  const q=QUESTIONS[qIndex]
  document.getElementById('q-num').textContent=qIndex+1
  document.getElementById('q-fill').style.width=((qIndex+1)/QUESTIONS.length*100)+'%'
  document.getElementById('q-text').textContent=q.q
  const od=document.getElementById('q-opts');od.innerHTML=''
  q.opts.forEach((opt,i)=>{
    const b=document.createElement('button');b.className='quiz-opt';b.textContent=opt
    b.onclick=()=>answerQ(i,b,q.a)
    od.appendChild(b)
  })
}
function answerQ(i,btn,correct){
  document.querySelectorAll('.quiz-opt').forEach(b=>b.onclick=null)
  btn.classList.add(i===correct?'correct':'wrong')
  if(i!==correct)document.querySelectorAll('.quiz-opt')[correct].classList.add('correct')
  if(i===correct){qScore++;document.getElementById('q-score').textContent=qScore}
  qIndex++;setTimeout(showQuestion,1200)
}

/* ================================================================
   WORD SCRAMBLE
   ================================================================ */
const WORDS=[
  {w:'javascript',hint:'Programming language'},
  {w:'elephant',hint:'Large animal with trunk'},
  {w:'mountain',hint:'Natural high peak'},
  {w:'chocolate',hint:'Sweet brown treat'},
  {w:'keyboard',hint:'Typing device'},
  {w:'universe',hint:'All of space'},
  {w:'butterfly',hint:'Flying insect'},
  {w:'adventure',hint:'Exciting experience'},
  {w:'diamond',hint:'Precious stone'},
  {w:'pyramid',hint:'Egyptian monument'},
  {w:'rainbow',hint:'Colourful arc in sky'},
  {w:'thunder',hint:'Loud weather sound'},
]
let scScore=0,scStreak=0,scWord
function initScramble(){scScore=0;scStreak=0;document.getElementById('sc-score').textContent=0;document.getElementById('sc-streak').textContent=0;nextScramble()}
function nextScramble(){
  scWord=WORDS[Math.floor(Math.random()*WORDS.length)]
  document.getElementById('sc-word').textContent=scrambleStr(scWord.w)
  document.getElementById('sc-hint').textContent='💡 Hint: '+scWord.hint
  document.getElementById('sc-input').value=''
  document.getElementById('sc-result').textContent=''
  document.getElementById('sc-result').className='word-result'
  document.getElementById('sc-input').focus()
}
function scrambleStr(s){
  let a=s.split('')
  do{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
  while(a.join('')===s)
  return a.join('').toUpperCase()
}
function checkScramble(){
  const val=document.getElementById('sc-input').value.toLowerCase().trim()
  if(val===scWord.w){
    scScore++;scStreak++
    document.getElementById('sc-score').textContent=scScore
    document.getElementById('sc-streak').textContent=scStreak
    document.getElementById('sc-result').textContent='✅ Correct!'
    document.getElementById('sc-result').className='word-result correct'
    setTimeout(nextScramble,900)
  }
}

/* ================================================================
   MATH RUSH
   ================================================================ */
let mScore=0,mStreak=0,mAnswer,mathTimer,mTime
function initMath(){
  clearInterval(mathTimer);mScore=0;mStreak=0;mTime=15
  document.getElementById('m-score').textContent=0
  document.getElementById('m-streak').textContent=0
  document.getElementById('m-time').textContent=15
  document.getElementById('m-result').textContent=''
  nextMath()
  mathTimer=setInterval(()=>{
    mTime--;document.getElementById('m-time').textContent=mTime
    if(mTime<=0){clearInterval(mathTimer);document.getElementById('m-result').textContent=`⏰ Time's up! Score: ${mScore}`;document.getElementById('m-result').className='math-result wrong';document.getElementById('math-input').disabled=true}
  },1000)
}
function nextMath(){
  document.getElementById('math-input').value=''
  document.getElementById('m-result').textContent=''
  document.getElementById('math-input').disabled=false
  const ops=['+','-','×']
  const op=ops[Math.floor(Math.random()*ops.length)]
  let a,b
  if(op==='+'){a=Math.floor(Math.random()*50)+1;b=Math.floor(Math.random()*50)+1;mAnswer=a+b}
  else if(op==='-'){a=Math.floor(Math.random()*50)+20;b=Math.floor(Math.random()*a)+1;mAnswer=a-b}
  else{a=Math.floor(Math.random()*12)+1;b=Math.floor(Math.random()*12)+1;mAnswer=a*b}
  document.getElementById('m-eq').textContent=`${a} ${op} ${b} = ?`
  document.getElementById('math-input').focus()
}
function checkMath(){
  const val=parseInt(document.getElementById('math-input').value)
  if(val===mAnswer){
    mScore++;mStreak++;mTime=Math.min(mTime+3,30)
    document.getElementById('m-score').textContent=mScore
    document.getElementById('m-streak').textContent=mStreak
    document.getElementById('m-result').textContent='✅ +3s bonus!'
    document.getElementById('m-result').className='math-result correct'
    document.getElementById('m-time').textContent=mTime
    setTimeout(nextMath,600)
  }
}

/* ================================================================
   BIKE RACE
   ================================================================ */
const brC=document.getElementById('bikeCanvas'),brX=brC.getContext('2d')
let brRunning=false,brTimer,brScore=0,brBest=0,brSpeed,brBike,brTraffic,brRoadY,brKeys={left:false,right:false},brFrame

const LANES=[70,130,190,250,310]  // 5 lane x-centers on 360px wide canvas

function initBikeRace(){clearInterval(brTimer);brRunning=false;drawBikeIdle()}
function drawBikeIdle(){
  const ctx=brX,cw=brC.width,ch=brC.height
  ctx.clearRect(0,0,cw,ch)
  drawBikeRoad(ctx,cw,ch,0)
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,cw,ch)
  ctx.fillStyle='#6ee7f7';ctx.font='bold 18px system-ui';ctx.textAlign='center'
  ctx.fillText('Press New Race to start!',cw/2,ch/2)
}

function startBikeRace(){
  clearInterval(brTimer);brRunning=true;brScore=0;brSpeed=2;brRoadY=0;brFrame=0
  brBike={x:180,y:400,w:30,h:50,lane:2}
  brTraffic=[]
  document.getElementById('br-score').textContent=0
  document.getElementById('br-speed').textContent='1x'
  document.getElementById('br-msg').textContent='Dodge the traffic!'
  brTimer=setInterval(tickBikeRace,16)
}

function brInput(dir,on){brKeys[dir]=on}

document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')brKeys.left=true;if(e.key==='ArrowRight')brKeys.right=true})
document.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')brKeys.left=false;if(e.key==='ArrowRight')brKeys.right=false})

function tickBikeRace(){
  brFrame++
  // Speed up every 200 frames
  if(brFrame%200===0){brSpeed=Math.min(brSpeed+0.4,6);document.getElementById('br-speed').textContent=brSpeed.toFixed(1)+'x'}
  // Move road
  brRoadY=(brRoadY+brSpeed*3)%80
  // Move bike
  if(brKeys.left&&brBike.x>LANES[0])brBike.x=Math.max(LANES[0],brBike.x-4)
  if(brKeys.right&&brBike.x<LANES[4])brBike.x=Math.min(LANES[4],brBike.x+4)
  // Spawn traffic
  if(brFrame%Math.max(40,80-brFrame/30)===0){
    const lane=LANES[Math.floor(Math.random()*LANES.length)]
    const type=['car','truck','van'][Math.floor(Math.random()*3)]
    brTraffic.push({x:lane,y:-60,type,color:['#ef4444','#3b82f6','#22c55e','#f59e0b','#a855f7'][Math.floor(Math.random()*5)]})
  }
  // Update traffic
  brTraffic.forEach(t=>t.y+=brSpeed*2.5)
  brTraffic=brTraffic.filter(t=>t.y<550)
  // Collision
  for(const t of brTraffic){
    if(Math.abs(t.x-brBike.x)<32&&Math.abs(t.y-brBike.y)<55){
      brRunning=false;clearInterval(brTimer)
      if(brScore>brBest){brBest=brScore;document.getElementById('br-best').textContent=brBest}
      document.getElementById('br-msg').textContent=`💥 Crash! Score: ${brScore}. Press New Race.`
      drawBikeFrame()
      return
    }
  }
  brScore++;document.getElementById('br-score').textContent=brScore
  drawBikeFrame()
}

function drawBikeRoad(ctx,cw,ch,ry){
  // Sky gradient
  const sky=ctx.createLinearGradient(0,0,0,ch*0.35)
  sky.addColorStop(0,'#0a0e2a');sky.addColorStop(1,'#1a2a4a')
  ctx.fillStyle=sky;ctx.fillRect(0,0,cw,ch*0.35)
  // Road
  ctx.fillStyle='#1a1a2e';ctx.fillRect(30,ch*0.3,cw-60,ch*0.75)
  // Road edges
  ctx.strokeStyle='#ffffff30';ctx.lineWidth=3
  ctx.strokeRect(30,ch*0.3,cw-60,ch*0.75)
  // Lane dashes
  ctx.strokeStyle='#ffffff40';ctx.lineWidth=2;ctx.setLineDash([30,20])
  ;[95,155,215,275].forEach(lx=>{
    ctx.beginPath();ctx.moveTo(lx,ch*0.3);ctx.lineTo(lx,ch);ctx.stroke()
  })
  ctx.setLineDash([])
  // Road markings scroll
  ctx.strokeStyle='#ffffff20';ctx.lineWidth=4;ctx.setLineDash([40,30])
  ctx.beginPath();ctx.moveTo(cw/2,ry-80);ctx.lineTo(cw/2,ch+ry);ctx.stroke()
  ctx.setLineDash([])
  // Roadside scenery
  for(let y=ry%120-120;y<ch+120;y+=120){
    ctx.fillStyle='#1a3a10';ctx.fillRect(0,y,28,60)
    ctx.fillStyle='#2d5a1a';ctx.beginPath();ctx.arc(14,y,22,0,Math.PI*2);ctx.fill()
    ctx.fillStyle='#1a3a10';ctx.fillRect(cw-28,y,28,60)
    ctx.fillStyle='#2d5a1a';ctx.beginPath();ctx.arc(cw-14,y,22,0,Math.PI*2);ctx.fill()
  }
}

function drawVehicle(ctx,x,y,type,color){
  const w=type==='truck'?36:28,h=type==='truck'?65:45
  ctx.fillStyle=color
  ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,5);ctx.fill()
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-w/2+4,y-h/2+6,w-8,8)
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(x-w/2+4,y+h/2-14,w-8,8)
  // Wheels
  ctx.fillStyle='#111'
  ;[[-w/2-3,-h/3],[w/2-1,-h/3],[-w/2-3,h/3-5],[w/2-1,h/3-5]].forEach(([wx,wy])=>{
    ctx.beginPath();ctx.ellipse(x+wx,y+wy,5,7,0,0,Math.PI*2);ctx.fill()
  })
  // Headlights
  ctx.fillStyle='#fffde7'
  ctx.beginPath();ctx.arc(x-w/2+5,y-h/2+4,4,0,Math.PI*2);ctx.fill()
  ctx.beginPath();ctx.arc(x+w/2-5,y-h/2+4,4,0,Math.PI*2);ctx.fill()
}

function drawBike(ctx,x,y){
  // Body
  ctx.fillStyle='#f97316'
  ctx.beginPath();ctx.roundRect(x-12,y-22,24,36,4);ctx.fill()
  // Fairing
  ctx.fillStyle='#fb923c'
  ctx.beginPath();ctx.roundRect(x-10,y-26,20,14,6);ctx.fill()
  // Wheels
  ctx.fillStyle='#333'
  ctx.beginPath();ctx.arc(x,y-18,9,0,Math.PI*2);ctx.fill()
  ctx.beginPath();ctx.arc(x,y+16,10,0,Math.PI*2);ctx.fill()
  ctx.strokeStyle='#666';ctx.lineWidth=1.5
  ctx.beginPath();ctx.arc(x,y-18,9,0,Math.PI*2);ctx.stroke()
  ctx.beginPath();ctx.arc(x,y+16,10,0,Math.PI*2);ctx.stroke()
  // Rider helmet
  ctx.fillStyle='#6ee7f7'
  ctx.beginPath();ctx.arc(x,y-28,9,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='rgba(0,0,0,.25)'
  ctx.beginPath();ctx.arc(x+2,y-28,5,0,Math.PI);ctx.fill()
}

function drawBikeFrame(){
  const ctx=brX,cw=brC.width,ch=brC.height
  ctx.clearRect(0,0,cw,ch)
  drawBikeRoad(ctx,cw,ch,brRoadY)
  brTraffic.forEach(t=>drawVehicle(ctx,t.x,t.y,t.type,t.color))
  drawBike(ctx,brBike.x,brBike.y)
  // HUD
  ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(8,8,120,30);ctx.beginPath();ctx.roundRect(8,8,120,30,6);ctx.fill()
  ctx.fillStyle='#6ee7f7';ctx.font='bold 14px system-ui';ctx.textAlign='left'
  ctx.fillText(`Score: ${brScore}`,16,28)
}

/* ================================================================
   CAR RACE
   ================================================================ */
const crC=document.getElementById('carCanvas'),crX=crC.getContext('2d')
let crRunning=false,crTimer,crScore=0,crBest=0,crLap=1,crCar,crRivals,crGems,crRoadY2,crSpd,crFrame2,crKeys={left:false,right:false}

const CR_LANES=[80,160,240,310]

function initCarRace(){clearInterval(crTimer);crRunning=false;drawCarIdle()}
function drawCarIdle(){
  const ctx=crX,cw=crC.width,ch=crC.height
  ctx.clearRect(0,0,cw,ch);drawCarRoad(ctx,cw,ch,0)
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,cw,ch)
  ctx.fillStyle='#22d3ee';ctx.font='bold 18px system-ui';ctx.textAlign='center'
  ctx.fillText('Press New Race to start!',cw/2,ch/2)
}

function startCarRace(){
  clearInterval(crTimer);crRunning=true;crScore=0;crLap=1;crSpd=2.5;crRoadY2=0;crFrame2=0
  crCar={x:160,y:400,w:34,h:56}
  crRivals=[];crGems=[]
  document.getElementById('cr-score').textContent=0;document.getElementById('cr-lap').textContent=1
  document.getElementById('cr-msg').textContent='Race! Dodge rivals, collect 💎'
  crTimer=setInterval(tickCarRace,16)
}

function crInput(dir,on){crKeys[dir]=on}
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')crKeys.left=true;if(e.key==='ArrowRight')crKeys.right=true})
document.addEventListener('keyup',e=>{if(e.key==='ArrowLeft')crKeys.left=false;if(e.key==='ArrowRight')crKeys.right=false})

function tickCarRace(){
  crFrame2++
  if(crFrame2%300===0){crLap++;crSpd=Math.min(crSpd+0.5,8);document.getElementById('cr-lap').textContent=crLap}
  crRoadY2=(crRoadY2+crSpd*3)%100
  if(crKeys.left)crCar.x=Math.max(CR_LANES[0],crCar.x-4.5)
  if(crKeys.right)crCar.x=Math.min(CR_LANES[3],crCar.x+4.5)
  // Spawn rivals
  if(crFrame2%Math.max(45,90-crLap*8)===0){
    const colors=['#ef4444','#a855f7','#3b82f6','#10b981','#f59e0b']
    crRivals.push({x:CR_LANES[Math.floor(Math.random()*CR_LANES.length)],y:-70,color:colors[Math.floor(Math.random()*colors.length)],spd:crSpd*0.7+Math.random()*crSpd*0.5})
  }
  // Spawn gems
  if(crFrame2%120===0)crGems.push({x:CR_LANES[Math.floor(Math.random()*CR_LANES.length)],y:-30})
  crRivals.forEach(r=>r.y+=r.spd*2);crRivals=crRivals.filter(r=>r.y<560)
  crGems.forEach(g=>g.y+=crSpd*2);crGems=crGems.filter(g=>g.y<560)
  // Gem collect
  crGems=crGems.filter(g=>{
    if(Math.abs(g.x-crCar.x)<28&&Math.abs(g.y-crCar.y)<40){crScore+=10;document.getElementById('cr-score').textContent=crScore;return false}
    return true
  })
  // Collision with rivals
  for(const r of crRivals){
    if(Math.abs(r.x-crCar.x)<34&&Math.abs(r.y-crCar.y)<58){
      crRunning=false;clearInterval(crTimer)
      if(crScore>crBest){crBest=crScore;document.getElementById('cr-best').textContent=crBest}
      document.getElementById('cr-msg').textContent=`💥 Crash! Score: ${crScore}. Press New Race.`
      drawCarFrame();return
    }
  }
  crScore++;document.getElementById('cr-score').textContent=crScore
  drawCarFrame()
}

function drawCarRoad(ctx,cw,ch,ry){
  // Grandstand sky
  const sky=ctx.createLinearGradient(0,0,0,ch*0.28)
  sky.addColorStop(0,'#0f0a20');sky.addColorStop(1,'#1a0a3a')
  ctx.fillStyle=sky;ctx.fillRect(0,0,cw,ch*0.28)
  // Tarmac
  ctx.fillStyle='#111118';ctx.fillRect(50,ch*0.25,cw-100,ch)
  // Kerbs left & right
  for(let ky=ry%40-40;ky<ch+40;ky+=40){
    ctx.fillStyle=ky%80<40?'#ef4444':'#fff';ctx.fillRect(50,ky,15,40)
    ctx.fillStyle=ky%80<40?'#ef4444':'#fff';ctx.fillRect(cw-65,ky,15,40)
  }
  // Lane lines
  ctx.strokeStyle='#ffffff25';ctx.lineWidth=2;ctx.setLineDash([35,25])
  ;[120,200,280].forEach(lx=>{
    ctx.beginPath();ctx.moveTo(lx,ry-80);ctx.lineTo(lx,ch+ry);ctx.stroke()
  })
  ctx.setLineDash([])
  // Crowd stands
  const stand=ctx.createLinearGradient(0,0,0,ch*0.25)
  stand.addColorStop(0,'#1a0a3a');stand.addColorStop(1,'#2d1060')
  ctx.fillStyle=stand;ctx.fillRect(0,0,50,ch);ctx.fillRect(cw-50,0,50,ch)
  // Tiny crowd dots
  ctx.fillStyle='#ffffff30'
  for(let cy=0;cy<ch;cy+=12)for(let cx=2;cx<48;cx+=10){ctx.beginPath();ctx.arc(cx,cy,3,0,Math.PI*2);ctx.fill()}
  for(let cy=0;cy<ch;cy+=12)for(let cx=cw-48;cx<cw-2;cx+=10){ctx.beginPath();ctx.arc(cx,cy,3,0,Math.PI*2);ctx.fill()}
}

function drawRaceCar(ctx,x,y,color,isPlayer){
  const w=isPlayer?34:30,h=isPlayer?56:50
  ctx.fillStyle=color
  ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,6);ctx.fill()
  // Cockpit
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.roundRect(x-9,y-h/2+8,18,18,4);ctx.fill()
  // Spoiler
  ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(x-w/2,y+h/2-10,w,5)
  // Wheels
  ctx.fillStyle='#111'
  ;[[-w/2-4,-h/3],[w/2],[- w/2-4,h/3-5],[w/2]].forEach(()=>{})
  const wps=[[-w/2-4,y-h/3],[w/2-2,y-h/3],[-w/2-4,y+h/3-8],[w/2-2,y+h/3-8]]
  wps.forEach(([wx,wy])=>{ctx.beginPath();ctx.ellipse(wx+x,wy,5,8,0,0,Math.PI*2);ctx.fill()})
  if(isPlayer){
    // Glow under car
    const glow=ctx.createRadialGradient(x,y+h/2,0,x,y+h/2,30)
    glow.addColorStop(0,'#22d3ee40');glow.addColorStop(1,'transparent')
    ctx.fillStyle=glow;ctx.fillRect(x-30,y+h/2-10,60,20)
  }
}

function drawCarFrame(){
  const ctx=crX,cw=crC.width,ch=crC.height
  ctx.clearRect(0,0,cw,ch);drawCarRoad(ctx,cw,ch,crRoadY2)
  crGems.forEach(g=>{
    ctx.font='20px system-ui';ctx.textAlign='center';ctx.fillText('💎',g.x,g.y)
  })
  crRivals.forEach(r=>drawRaceCar(ctx,r.x,r.y,r.color,false))
  drawRaceCar(ctx,crCar.x,crCar.y,'#22d3ee',true)
  // HUD
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.roundRect(8,8,140,30,6);ctx.fill()
  ctx.fillStyle='#22d3ee';ctx.font='bold 13px system-ui';ctx.textAlign='left'
  ctx.fillText(`Score: ${crScore}  Lap: ${crLap}`,14,28)
}

/* ================================================================
   BUS RIDE
   ================================================================ */
const busC=document.getElementById('busCanvas'),busX=busC.getContext('2d')
let busRunning=false,busTimer,busScore=0,busPass=0,busDropped=0,busBus,busObstacles,busPickups,busRoadY3,busSpd,busFrame3,busKeys={left:false,right:false}

const BUS_LANES=[80,180,280]

function initBusRide(){clearInterval(busTimer);busRunning=false;drawBusIdle()}
function drawBusIdle(){
  const ctx=busX,cw=busC.width,ch=busC.height
  ctx.clearRect(0,0,cw,ch);drawBusRoad(ctx,cw,ch,0)
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(0,0,cw,ch)
  ctx.fillStyle='#facc15';ctx.font='bold 18px system-ui';ctx.textAlign='center'
  ctx.fillText('Press New Route to drive!',cw/2,ch/2)
}

function startBusRide(){
  clearInterval(busTimer);busRunning=true;busScore=0;busPass=0;busDropped=0
  busSpd=2;busRoadY3=0;busFrame3=0
  busBus={x:180,y:400,w:44,h:70}
  busObstacles=[];busPickups=[]
  document.getElementById('bus-pass').textContent=0
  document.getElementById('bus-dropped').textContent=0
  document.getElementById('bus-score').textContent=0
  document.getElementById('bus-msg').textContent='Drive safely! Pick up passengers!'
  busTimer=setInterval(tickBusRide,16)
}

function busInput(dir,on){busKeys[dir]=on}

function tickBusRide(){
  busFrame3++
  if(busFrame3%300===0)busSpd=Math.min(busSpd+0.3,5)
  busRoadY3=(busRoadY3+busSpd*2.5)%90
  if(busKeys.left)busBus.x=Math.max(BUS_LANES[0],busBus.x-3.5)
  if(busKeys.right)busBus.x=Math.min(BUS_LANES[2],busBus.x+3.5)
  // Spawn obstacles (potholes / cones)
  if(busFrame3%Math.max(60,100-busFrame3/40)===0){
    const type=['pothole','cone','boulder'][Math.floor(Math.random()*3)]
    busObstacles.push({x:BUS_LANES[Math.floor(Math.random()*BUS_LANES.length)],y:-40,type})
  }
  // Spawn passengers
  if(busFrame3%85===0)busPickups.push({x:BUS_LANES[Math.floor(Math.random()*BUS_LANES.length)],y:-30,color:['#fbbf24','#34d399','#60a5fa','#f472b6'][Math.floor(Math.random()*4)]})
  busObstacles.forEach(o=>o.y+=busSpd*2);busObstacles=busObstacles.filter(o=>o.y<560)
  busPickups.forEach(p=>p.y+=busSpd*2)
  // Pickup passengers
  busPickups=busPickups.filter(p=>{
    if(Math.abs(p.x-busBus.x)<40&&Math.abs(p.y-busBus.y)<55){
      busPass++;busScore+=15
      document.getElementById('bus-pass').textContent=busPass
      document.getElementById('bus-score').textContent=busScore
      return false
    }
    if(p.y>560){busDropped++;document.getElementById('bus-dropped').textContent=busDropped;return false}
    return true
  })
  // Hit obstacle
  for(const o of busObstacles){
    if(Math.abs(o.x-busBus.x)<40&&Math.abs(o.y-busBus.y)<58){
      busRunning=false;clearInterval(busTimer)
      document.getElementById('bus-msg').textContent=`🚌 Accident! Passengers: ${busPass}, Score: ${busScore}`
      drawBusFrame();return
    }
  }
  busScore++;document.getElementById('bus-score').textContent=busScore
  drawBusFrame()
}

function drawBusRoad(ctx,cw,ch,ry){
  // City sky
  const sky=ctx.createLinearGradient(0,0,0,ch*0.3)
  sky.addColorStop(0,'#111827');sky.addColorStop(1,'#1f2d4a')
  ctx.fillStyle=sky;ctx.fillRect(0,0,cw,ch*0.3)
  // Buildings silhouettes
  const blds=[[0,40,80,ch*0.3],[40,50,60,ch*0.3],[260,45,80,ch*0.3],[300,35,60,ch*0.3],[130,55,50,ch*0.3]]
  blds.forEach(([bx,bh,bw])=>{ctx.fillStyle='#0d1520';ctx.fillRect(bx,ch*0.3-bh,bw,bh)})
  // Windows
  ctx.fillStyle='#fbbf2440'
  for(let by=8;by<ch*0.3-10;by+=14)for(let bx=5;bx<cw-10;bx+=16){if(Math.random()<0.3){ctx.fillRect(bx,by,6,8)}}
  // Road
  ctx.fillStyle='#1e1e2e';ctx.fillRect(30,ch*0.28,cw-60,ch)
  // Footpaths
  ctx.fillStyle='#2a2a3e';ctx.fillRect(0,ch*0.28,30,ch);ctx.fillRect(cw-30,ch*0.28,30,ch)
  // Road markings
  ctx.strokeStyle='#facc1530';ctx.lineWidth=3;ctx.setLineDash([40,30])
  ;[130,230].forEach(lx=>{ctx.beginPath();ctx.moveTo(lx,ry-80);ctx.lineTo(lx,ch+ry);ctx.stroke()})
  ctx.setLineDash([])
  // Bus stop signs
  for(let sy=ry%200-200;sy<ch+200;sy+=200){
    ctx.fillStyle='#facc15';ctx.fillRect(25,sy,8,30)
    ctx.fillStyle='#facc15';ctx.fillRect(16,sy,24,12);ctx.fillStyle='#111'
    ctx.font='bold 7px system-ui';ctx.textAlign='center';ctx.fillText('BUS',28,sy+9)
  }
}

function drawBusVehicle(ctx,x,y,w,h){
  // Body
  ctx.fillStyle='#facc15';ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,8);ctx.fill()
  // Windows row
  ctx.fillStyle='#93c5fd'
  for(let wx=-w/2+6;wx<w/2-10;wx+=16){ctx.fillRect(x+wx,y-h/2+6,12,10)}
  // Door
  ctx.fillStyle='#f59e0b';ctx.fillRect(x+w/2-14,y+h/4,12,h/4)
  // Windshield
  ctx.fillStyle='#bfdbfe';ctx.fillRect(x-w/2+4,y-h/2+4,w-8,14)
  // Wheels
  ctx.fillStyle='#111'
  ;[x-w/2-5,x+w/2-3].forEach(wx=>{
    ctx.beginPath();ctx.ellipse(wx,y-h/3,6,9,0,0,Math.PI*2);ctx.fill()
    ctx.beginPath();ctx.ellipse(wx,y+h/3-8,6,9,0,0,Math.PI*2);ctx.fill()
  })
  // Route sign
  ctx.fillStyle='#1e3a8a';ctx.fillRect(x-15,y-h/2-12,30,12)
  ctx.fillStyle='#fff';ctx.font='bold 8px system-ui';ctx.textAlign='center';ctx.fillText('ROUTE 42',x,y-h/2-3)
}

function drawObstacle(ctx,o){
  if(o.type==='pothole'){
    ctx.fillStyle='#111';ctx.beginPath();ctx.ellipse(o.x,o.y,20,12,0,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle='#ef4444';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(o.x,o.y,20,12,0,0,Math.PI*2);ctx.stroke()
    ctx.fillStyle='#ef444460';ctx.font='14px system-ui';ctx.textAlign='center';ctx.fillText('⚠️',o.x,o.y+6)
  }else if(o.type==='cone'){
    ctx.fillStyle='#f97316'
    ctx.beginPath();ctx.moveTo(o.x,o.y-20);ctx.lineTo(o.x-12,o.y+10);ctx.lineTo(o.x+12,o.y+10);ctx.closePath();ctx.fill()
    ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x-8,o.y-2);ctx.lineTo(o.x+8,o.y-2);ctx.stroke()
  }else{
    ctx.fillStyle='#6b7280';ctx.beginPath();ctx.arc(o.x,o.y,16,0,Math.PI*2);ctx.fill()
    ctx.fillStyle='#4b5563';ctx.font='20px system-ui';ctx.textAlign='center';ctx.fillText('🪨',o.x,o.y+7)
  }
}

function drawBusFrame(){
  const ctx=busX,cw=busC.width,ch=busC.height
  ctx.clearRect(0,0,cw,ch);drawBusRoad(ctx,cw,ch,busRoadY3)
  busPickups.forEach(p=>{
    ctx.fillStyle=p.color
    ctx.beginPath();ctx.arc(p.x,p.y,10,0,Math.PI*2);ctx.fill()
    ctx.font='16px system-ui';ctx.textAlign='center';ctx.fillText('🧑',p.x,p.y+6)
  })
  busObstacles.forEach(o=>drawObstacle(ctx,o))
  drawBusVehicle(ctx,busBus.x,busBus.y,busBus.w,busBus.h)
  // HUD
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.roundRect(8,8,180,30,6);ctx.fill()
  ctx.fillStyle='#facc15';ctx.font='bold 13px system-ui';ctx.textAlign='left'
  ctx.fillText(`👥 ${busPass}  Score: ${busScore}`,14,28)
}

/* ================================================================
   UTILS
   ================================================================ */
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]};return b}
