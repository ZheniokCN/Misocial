import './assets/styles/tailwind.css'
import './assets/styles/style.sass'

const headerBlock = document.querySelector("header"),
    mainBlock = document.querySelector(".blueBack").offsetHeight-60,
    dark = document.querySelector(".dark-bg"),
    menu = document.querySelector(".light.menu"),
    burger = document.querySelector(".burger"),
    cancel = document.querySelector(".close")

window.addEventListener('scroll', function(e) {
    if(window.scrollY > mainBlock) {
        headerBlock.style.background = "rgba(109, 69, 225, 0.3)"
    } else {
        headerBlock.style.background = "transparent"
    }
})

burger.addEventListener("click", function () {
    menu.style.left = "0"
    dark.style.display = "block"
    cancel.style.display = "block"
    burger.style.display = "none"
})

function cancelBurger() {
    menu.style.left = "-100%"
    dark.style.display = "none"
    cancel.style.display = "none"
    burger.style.display = "block"
}

dark.addEventListener("click", cancelBurger);
cancel.addEventListener("click", cancelBurger);