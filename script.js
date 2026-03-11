document.addEventListener("DOMContentLoaded", () => {
  console.log(
    "💖 Página carregada com carinho! A mensagem é verdadeira: você é uma mãe maravilhosa.",
  );

  const heart = document.querySelector(".heart");
  const container = document.querySelector(".container");

  if (heart) {
    heart.addEventListener("click", () => {
      // Efeito visual ao clicar
      heart.style.transition =
        "all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      heart.style.transform = "rotate(-45deg) scale(1.5)";
      heart.style.filter = "brightness(1.5)";

      // Criar pequenos corações flutuantes
      createFloatingHearts();

      setTimeout(() => {
        heart.style.transform = "rotate(-45deg) scale(1)";
        heart.style.filter = "brightness(1)";
      }, 300);
    });
  }

  function createFloatingHearts() {
    for (let i = 0; i < 10; i++) {
      const smallHeart = document.createElement("div");
      smallHeart.innerHTML = "❤️";
      smallHeart.style.position = "absolute";
      smallHeart.style.left = "50%";
      smallHeart.style.top = "50%";
      smallHeart.style.fontSize = Math.random() * 20 + 10 + "px";
      smallHeart.style.pointerEvents = "none";
      smallHeart.style.zIndex = "5";

      const destinationX = (Math.random() - 0.5) * 400;
      const destinationY = (Math.random() - 0.5) * 400 - 100;

      container.appendChild(smallHeart);

      const animation = smallHeart.animate(
        [
          { opacity: 1, transform: "translate(-50%, -50%) scale(0)" },
          {
            opacity: 0,
            transform: `translate(${destinationX}px, ${destinationY}px) scale(1.5)`,
          },
        ],
        {
          duration: 1000 + Math.random() * 1000,
          easing: "ease-out",
        },
      );

      animation.onfinish = () => smallHeart.remove();
    }
  }
});
