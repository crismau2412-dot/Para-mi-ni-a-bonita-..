onload = () =>{
    document.body.classList.remove("container");
};
window.addEventListener("load", () => {
    const audio = document.getElementById("bg-music");
    if (audio) {
        audio.play().catch(() => {
            document.addEventListener("click", () => audio.play(), { once: true});
        });
     }
});    