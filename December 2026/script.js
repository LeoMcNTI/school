const button = document.querySelector('#flip');
const card = document.querySelector('#card');

document.getElementById("flip").addEventListener("click", () => {
    document.getElementById("card").classList.toggle("flipped");
});

document.getElementById("pull").addEventListener("click", () => {
    card.animate(
        [{transform: "scale(0.5)", opacity: 0},
         {transform: "scale(1)", opacity: 1}],
         {duration : 400, easing: "ease-out"}
    );
});

