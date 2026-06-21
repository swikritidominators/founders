// Smooth fade-in animation

window.addEventListener("load", () => {

    const sections = document.querySelectorAll(
        ".hero, .timeline-section, .roles, .gallery, .thankyou"
    );

    sections.forEach((section, index) => {

        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";

        setTimeout(() => {
            section.style.transition = "all 1s ease";
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }, index * 300);

    });

});

// Image click preview
const images = document.querySelectorAll(".gallery img");

images.forEach(img => {
    img.addEventListener("click", () => {
        window.open(img.src, "_blank");
    });
});