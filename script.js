var firstH1 = document.querySelector(".first")

var main = document.querySelector(".main")
var vd1 = document.querySelector(".vd1")

var nav = document.querySelector(".nav")
var hero = document.querySelector(".herodiv")

firstH1.addEventListener("mouseenter", function(){
  vd1.style.display = "initial"
  firstH1.style.color ="#fff"
})

firstH1.addEventListener("mouseleave", function(){
  vd1.style.display = "none"
  firstH1.style.color ="#000"

})


var firstH2 = document.querySelector(".second")

var vd2 = document.querySelector(".vd2")


firstH2.addEventListener("mouseenter", function(){
  vd2.style.display = "initial"
  firstH2.style.color ="#fff"

})

firstH2.addEventListener("mouseleave", function(){
  vd2.style.display = "none"
  firstH2.style.color ="#000"

})
var firstH3 = document.querySelector(".third")

var vd3 = document.querySelector(".vd3")


firstH3.addEventListener("mouseenter", function(){
  vd3.style.display = "initial"
  firstH3.style.color ="#fff"

})

firstH3.addEventListener("mouseleave", function(){
  vd3.style.display = "none"
  firstH3.style.color ="#000"

})
var firstH4 = document.querySelector(".fourth")

var vd4 = document.querySelector(".vd4")


firstH4.addEventListener("mouseenter", function(){
  vd4.style.display = "initial"
  firstH4.style.color ="#fff"

})

firstH4.addEventListener("mouseleave", function(){
  vd4.style.display = "none"
  firstH4.style.color ="#000"

})
var firstH5 = document.querySelector(".five")

var vd5 = document.querySelector(".vd5")


firstH5.addEventListener("mouseenter", function(){
  vd5.style.display = "initial"
  firstH5.style.color ="#fff"

})

firstH5.addEventListener("mouseleave", function(){
  vd5.style.display = "none"
  firstH5.style.color ="#000"

})


var body= document.querySelector("body")
var circle1 = document.querySelector(".circle1")
circle1.addEventListener("click",function(){
    var currentTheme= body.getAttribute("class")
    if(currentTheme == "light"){
      circle2.style.backgroundColor = "white"
      circle1.style.backgroundColor = "white"
      nav.style.borderColor = "white"
      hero.style.borderColor = "white"
     
    body.setAttribute("class","dark")

    }
    else{
        body.setAttribute("class","light")
}
})
var circle2 = document.querySelector(".circle2")
circle2.addEventListener("click",function(){
  var currentTheme= body.getAttribute("class")
  if(currentTheme == "dark"){
  body.setAttribute("class","light")
    circle2.style.backgroundColor = "white"
    circle1.style.backgroundColor = "white" 
  }
  else{
      body.setAttribute("class","light")

    }
})