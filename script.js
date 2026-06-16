let floatingdiv = document.querySelector(".floating-div");

document.addEventListener("mousemove", e => {
    floatingdiv.style.left = e.clientX + "px";
    floatingdiv.style.top = e.clientY + "px";
});

document.querySelectorAll(".hover-word").forEach(word => {
    const box = word.querySelector(".hover-images"),
          imgs = word.querySelectorAll("img");

    let timeouts = [];

    const layouts = [
        ["rotate(-8deg) translate(-15px,-10px)", 10],
        ["rotate(-3deg) translate(-5px,-5px)", 11],
        ["rotate(4deg) translate(8px,10px)", 12],
        ["rotate(0deg) translate(0,0)", 13]
    ];

    word.onmouseenter = () => {
        box.style.display = "block";

        imgs.forEach((img, i) => {
            timeouts.push(setTimeout(() => {
                img.style.display = "block";
                if (!layouts[i]) return;

                img.style.transform = layouts[i][0];
                img.style.zIndex = layouts[i][1];
            }, i * 170));
        });
    };

    word.onmouseleave = () => {
        timeouts.forEach(clearTimeout);
        timeouts = [];
        box.style.display = "none";

        imgs.forEach(img => {
            img.style.display = "none";
            img.style.transform = "none";
        });
    };
});

function hoverVideo(selector) {
    document.querySelectorAll(selector).forEach(el => {
        const vid = el.querySelector("video");

        el.onmouseenter = () => vid?.play();

        el.onmouseleave = () => {
            if (!vid) return;
            vid.pause();
            vid.currentTime = 0;
        };
    });
}

hoverVideo(".page5 .project");
hoverVideo(".page6-row");