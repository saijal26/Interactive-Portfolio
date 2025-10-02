const text = "Aspiring Data Analyst";
let index = 0;

function typing() {
  if (index < text.length) {
    document.querySelector(".typing-text").textContent += text.charAt(index);
    index++;
    setTimeout(typing, 80);
  }
}
typing();

gsap.from("#home h1", { duration: 1.5, y: -50, opacity: 0 });
gsap.from("#home p", { duration: 1.5, y: 50, opacity: 0, delay: 0.5 });
gsap.from("nav", { duration: 1, y: -60, opacity: 0 });


let controller = new ScrollMagic.Controller();

document.querySelectorAll("section").forEach((sec) => {
  new ScrollMagic.Scene({
    triggerElement: sec,
    triggerHook: 0.8
  })
  .on("enter", function () {
    gsap.from(sec, { opacity: 0, y: 50, duration: 1 });
  })
  .addTo(controller);
});