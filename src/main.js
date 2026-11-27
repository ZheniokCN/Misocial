import './assets/styles/tailwind.css'
import './assets/styles/style.sass'

const headerBlock = document.querySelector("header"),
    mainBlock = document.querySelector(".blueBack").offsetHeight-60
window.addEventListener('scroll', function(e) {
    if(window.scrollY > mainBlock) {
        headerBlock.style.background = "rgba(109, 69, 225, 0.6)"
    } else {
        headerBlock.style.background = "transparent"
    }
})