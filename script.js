gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText);

ScrollSmoother.create({
    smooth: 1.5,
    effects: true
});

function animatePage() {
    //Animações Hero

    gsap.from(".hero", {
        opacity: 0,
        duration: 1
    })

    gsap.from("picture:nth-child(2)", {
        y: 60,
        duration: 1
    })

    gsap.from("picture:nth-child(1)", {
        y: -60,
        duration: 1
    })

    //Animações Cities

    gsap.from(".card", {
        opacity: 0,
        filter: "blur(10px)",
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".card",
            start: "0% 80%",
            end: "100% 70%",
            scrub: true
        }
    })

    //Animações Footer

    gsap.from("footer", {
        y: "-30%",
        immediateRender: false,
        scrollTrigger: {
            trigger: "footer",
            end: "100% 100%",
            scrub: true,
            invalidateOnRefresh: true
        }
    })

    //Letras animadas

    const groupSplit = document.querySelectorAll(".text-split");

    groupSplit.forEach(singleText => {
        const split = SplitText.create(singleText, {
        tayp: "lines, words, chars",
        mask: "lines"
        });

        gsap.from(split.chars, {
        y: 40,
        duration: .3,
        stagger: .03,
        opacity: 0,
        scrollTrigger: {
            trigger: singleText,
        }
        });
    })
}

//preloader

const tl = gsap.timeline({
    onComplete(){
        animatePage()
        gsap.to("#preloader",{
            opacity: 0,
            display: "none"
        })
    }
});

tl.to("#preloader path",{
    duration: 1,
    strokeDashoffset: 0
})

tl.to("#preloader path",{
    fill: "rgb(168, 19, 19)",
    strokeDashoffset: 0,
    duration: .5
})

