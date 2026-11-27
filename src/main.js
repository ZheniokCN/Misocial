import './assets/styles/tailwind.css'
import './assets/styles/style.sass'

const headerBlock = document.querySelector("header"),
    mainBlock = document.querySelector(".blueBack").offsetHeight-60,
    arrow = document.querySelector(".arrow")

window.addEventListener('scroll', function(e) {
    if(window.scrollY > mainBlock) {
        headerBlock.style.background = "rgba(109, 69, 225, 0.3)"
    } else {
        headerBlock.style.background = "transparent"
    }
})

arrow.addEventListener('click', function(e) {
    window.scrollTo({ top: document.documentElement.scrollHeight * 0.33, behavior: "smooth" });
})