const reveals = document.querySelectorAll(".reveal");

function revealElements(){

    reveals.forEach((element)=>{

        const windowHeight = window.innerHeight;
        const top = element.getBoundingClientRect().top;

        if(top < windowHeight - 100){
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();

document.querySelectorAll(".skill .bar div").forEach(bar=>{

    const width = bar.style.width;

    bar.style.width="0";

    setTimeout(()=>{
        bar.style.width=width;
        bar.style.transition="2s";
    },300);

});