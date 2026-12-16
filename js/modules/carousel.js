import { projects } from "../data/projects.js";

export function initializeCarousel() {
    const projectImage = document.getElementById("projectImage");
    const projectTitle = document.getElementById("projectTitle");
    const projectDescription = document.getElementById("projectDescription");
    const projectInfo = document.querySelector(".project-info");
    const nextButton = document.querySelector(".next");
    const prevButton = document.querySelector(".prev");
    const currentNumber = document.getElementById("currentNumber");
    const totalNumber = document.getElementById("totalNumber");

    if (!projectImage || !projectTitle || !projectDescription || !projectInfo ||
        !nextButton || !prevButton || !currentNumber || !totalNumber) {
        return;
    }

    let currentProject = 0;
    let isAnimating = false;
    const animationDuration = 600;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    totalNumber.textContent = String(projects.length).padStart(2, "0");

    projectImage.src = projects[0].image;
    projectImage.alt = projects[0].title;
    projectTitle.textContent = projects[0].title;
    projectDescription.textContent = projects[0].description;
    currentNumber.textContent = "01";

    function changeProject(direction) {
        if (isAnimating) return;

        isAnimating = true;
        const duration = reducedMotion.matches ? 0 : animationDuration;
        const outgoingClass = direction === 1 ? "slide-out-left" : "slide-out-right";
        const incomingClass = direction === 1 ? "slide-in-right" : "slide-in-left";

        projectImage.classList.add(outgoingClass);
        projectInfo.classList.add("fade-out");

        setTimeout(() => {
            currentProject = (currentProject + direction + projects.length) % projects.length;
            const project = projects[currentProject];

            projectImage.src = project.image;
            projectImage.alt = project.title;
            projectTitle.textContent = project.title;
            projectDescription.textContent = project.description;
            currentNumber.textContent = String(currentProject + 1).padStart(2, "0");

            projectImage.style.transition = "none";
            projectInfo.style.transition = "none";
            projectImage.classList.remove(outgoingClass);
            projectImage.classList.add(incomingClass);
            projectInfo.classList.remove("fade-out");
            projectInfo.classList.add("fade-in");

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    projectImage.style.transition = "";
                    projectInfo.style.transition = "";
                    projectImage.classList.remove(incomingClass);
                    projectInfo.classList.remove("fade-in");

                    setTimeout(() => {
                        isAnimating = false;
                    }, duration);
                });
            });
        }, duration);
    }

    nextButton.addEventListener("click", () => changeProject(1));
    prevButton.addEventListener("click", () => changeProject(-1));

    document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") changeProject(1);
        if (event.key === "ArrowLeft") changeProject(-1);
    });
}
