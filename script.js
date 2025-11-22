var btn = document.querySelector("#btn")
var box = document.querySelector("#box")
var body = document.querySelector("body")

btn.addEventListener("click",function(){
     var c1 = Math.floor(Math.random()*255)
     var c2 = Math.floor(Math.random()*255)
     var c3 = Math.floor(Math.random()*255)

     var c4 = Math.floor(Math.random()*255)
     var c5 = Math.floor(Math.random()*255)
     var c6 = Math.floor(Math.random()*255)

     box.style.backgroundColor = `RGB(${c1},${c2},${c3})`
     body.style.backgroundColor =  `RGB(${c4},${c5},${c6})`
     
    
})
