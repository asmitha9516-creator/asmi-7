gsap.registerPlugin();

const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

tl.from(".navbar", {
  y: -100,
  opacity: 0,
  duration: 1.2
})

.from(".hero-text h1", {
  y: 120,
  opacity: 0,
  skewY: 8,
  duration: 1.5
}, "-=0.8")

.from(".hero-text p", {
  y: 60,
  opacity: 0,
  duration: 1.2
}, "-=1")

.from(".hero-text .btn", {
  scale: 0.5,
  opacity: 0,
  duration: 1,
  ease: "back.out(1.7)"
}, "-=0.8")

.from(".circle-wrapper", {
  scale: 0,
  rotate: 180,
  opacity: 0,
  duration: 2,
  ease: "elastic.out(1, 0.4)"
}, "-=1.5");
