const allLinks = document.querySelectorAll(".links-navbar a")
const servicesSlider = document.querySelector(".services-slider");
const serviceInCarousel = Array.from(document.querySelectorAll(".services-slider .service"));
const btnRight = document.querySelector(".right-btn");
const btnLeft = document.querySelector(".left-btn");
const copyrightYear = document.getElementById("copyright-year")

allLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        allLinks.forEach((l) => {
            l.classList.remove("active")
        })
        e.target.classList.add("active")
    })
})

servicesSlider.dir = "ltr";
servicesSlider.scrollLeft = 0;
const maxScroll = servicesSlider.scrollWidth - servicesSlider.clientWidth;

function autoplayScroll() {
    if (servicesSlider.scrollLeft > (maxScroll - 1)) {
        servicesSlider.scrollLeft -= maxScroll;
    } else {
        servicesSlider.scrollLeft += 2;
    }
}

let turnOnScroll = setInterval(autoplayScroll, 50);

serviceInCarousel.forEach((service) => {
    service.addEventListener("mouseover", () => {
        clearInterval(turnOnScroll);
    })
    service.addEventListener("mouseout", () => {
        return turnOnScroll = setInterval(autoplayScroll, 50);
    })
});

btnRight.addEventListener("click", () => {
    servicesSlider.scrollLeft += 300; 
});

btnLeft.addEventListener("click", () => {
    servicesSlider.scrollLeft -= 300;
});

copyrightYear.textContent = new Date().getFullYear()