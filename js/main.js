let sections = gsap.utils.toArray('.section');
let container = document.querySelector('.container');

gsap.to('.section', {
  xPercent: -100 * (sections.length - 1),
  scrollTrigger: {
    trigger: container,
    scrub: 1,
    pin: true,
    markers: true,
    end: `+=${container.offsetWidth}`,
  },
});
