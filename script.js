/* Poster Slider */

const posters=["poster1.png","poster2.png"]

let currentPoster=0

const poster=document.getElementById("poster")

function updatePoster(){
poster.src=posters[currentPoster]
}

document.getElementById("next").onclick=()=>{
currentPoster=(currentPoster+1)%posters.length
updatePoster()
}

document.getElementById("prev").onclick=()=>{
currentPoster=(currentPoster-1+posters.length)%posters.length
updatePoster()
}

/* Poster Zoom */

poster.onclick=()=>{

const zoom=document.createElement("div")

zoom.style.position="fixed"
zoom.style.top="0"
zoom.style.left="0"
zoom.style.width="100%"
zoom.style.height="100%"
zoom.style.background="rgba(0,0,0,0.9)"
zoom.style.display="flex"
zoom.style.justifyContent="center"
zoom.style.alignItems="center"

const img=document.createElement("img")
img.src=poster.src
img.style.maxWidth="90%"
img.style.maxHeight="90%"

zoom.appendChild(img)

zoom.onclick=()=>zoom.remove()

document.body.appendChild(zoom)

}

/* Quiz */

const questions=[

{
q:"What is the Shape Memory Effect?",
options:[
"A material returning to original shape when heated",
"A metal melting",
"A magnetic reaction"
],
answer:0
},

{
q:"Which elements form Nitinol?",
options:[
"Nickel and Titanium",
"Aluminum and Copper",
"Iron and Carbon"
],
answer:0
},

{
q:"Where is Nitinol commonly used?",
options:[
"Medical stents",
"Wood construction",
"Glass manufacturing"
],
answer:0
},

{
q:"What property allows Nitinol to stretch and recover?",
options:[
"Superelasticity",
"Plasticity",
"Brittleness"
],
answer:0
},

{
q:"Where was Nitinol discovered?",
options:[
"Naval Ordnance Laboratory",
"NASA",
"MIT"
],
answer:0
}

]

let selected=questions.sort(()=>0.5-Math.random()).slice(0,3)

let current=0
let score=0

const quizDiv=document.getElementById("quiz")

function showQuestion(){

let q=selected[current]

quizDiv.innerHTML="<h3>"+q.q+"</h3>"

q.options.forEach((opt,i)=>{

let btn=document.createElement("button")

btn.className="quizBtn"
btn.innerText=opt

btn.onclick=()=>{

if(i===q.answer){
score++
btn.style.background="green"
}else{
btn.style.background="red"
}

setTimeout(()=>{
current++

if(current<3){
showQuestion()
}else{
showScore()
}

},800)

}

quizDiv.appendChild(btn)

})

}

function showScore(){
quizDiv.innerHTML="<h2>Quiz Completed</h2>"
document.getElementById("score").innerText="Score: "+score+" / 3"
}

showQuestion()