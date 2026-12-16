export function initializeHeader() {
    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const hoverZone = document.querySelector(".header-hover-zone");

    if (!header || !main) {
        return;
    }

    let isHoveringHeader = false;

    function updateHeader() {
        const mainTop = main.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;

        if (mainTop <= headerBottom) {
            if (!isHoveringHeader) {
                header.classList.add("header-hidden");
                header.classList.remove("header-visible");
            }
        } else {
            header.classList.remove("header-hidden");
            header.classList.add("header-visible");
        }
    }

    if (hoverZone) {
        hoverZone.addEventListener("mouseenter", () => {
            isHoveringHeader = true;
            header.classList.remove("header-hidden");
            header.classList.add("header-visible");
        });

        hoverZone.addEventListener("mouseleave", () => {
            isHoveringHeader = false;
            updateHeader();
        });
    }

    window.addEventListener("scroll", updateHeader);

    header.addEventListener("mouseenter", () => {
        isHoveringHeader = true;
        header.classList.remove("header-hidden");
        header.classList.add("header-visible");
    });

    header.addEventListener("mouseleave", () => {
        isHoveringHeader = false;
        updateHeader();
    });

    updateHeader();
}
