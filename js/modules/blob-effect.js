export function initializeBlobEffect() {
    const revealImage = document.getElementById("revealImage");
    const hero = document.querySelector(".hero");

    if (!revealImage || !hero) {
        return;
    }

    let idleOffset = 0;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let blobX = mouseX;
    let blobY = mouseY;
    let previousMouseX = mouseX;
    let previousMouseY = mouseY;
    let velocity = 0;
    let rotation = 0;
    let direction = 0;
    let stretchX = 1;
    let stretchY = 1;

    document.addEventListener("mousemove", (event) => {
        const dx = event.clientX - previousMouseX;
        const dy = event.clientY - previousMouseY;

        velocity = Math.sqrt(dx * dx + dy * dy);
        direction = Math.atan2(dy, dx);
        mouseX = event.clientX;
        mouseY = event.clientY;
        previousMouseX = mouseX;
        previousMouseY = mouseY;
    });

    function animateBlob() {
        blobX += (mouseX + Math.sin(idleOffset) * 8 - blobX) * 0.028;
        blobY += (mouseY + Math.cos(idleOffset * 0.7) * 6 - blobY) * 0.028;

        const time = Date.now() * 0.001;
        rotation += velocity * 0.0015;
        stretchX += ((1 + velocity * 0.012) - stretchX) * 0.08;
        stretchY += ((1 - velocity * 0.004) - stretchY) * 0.08;
        velocity *= 0.92;

        const breathing = 1 + Math.sin(time * 0.5) * 0.08;
        const pulse1 = 1 + Math.sin(time * 1.2) * 0.08 + velocity * 0.0008;
        const pulse2 = 1 + Math.cos(time * 1.1) * 0.10;
        const pulse3 = 1 + Math.sin(time * 1.5) * 0.08;

        idleOffset += 0.01;
        const orbit1X = Math.cos(time + rotation + direction) * 65;
        const orbit1Y = Math.sin(time + rotation + direction) * 45;
        const orbit2X = Math.cos((-time * 0.8) + rotation * 0.6) * 85;
        const orbit2Y = Math.sin((-time * 0.8) + rotation * 0.6) * 65;
        const orbit3X = Math.cos(time * 1.4 + rotation) * 40;
        const orbit3Y = Math.sin(time * 1.4 + rotation) * 35;

        const noise1 = Math.sin(time * 2.5) * 25;
        const noise2 = Math.cos(time * 2.1) * 22;
        const noise3 = Math.sin(time * 3.3) * 18;
        const noise4 = Math.cos(time * 2.8) * 30;

        const mask = `
            radial-gradient(
                ellipse ${(150 + noise1) * pulse1 * breathing * stretchX}px ${(140 + noise2) * pulse1 * breathing * stretchY}px
                at ${blobX}px ${blobY}px,
                black 0%, black 48%, rgba(0,0,0,.8) 75%, transparent 100%
            ),
            radial-gradient(
                circle ${70 + noise3}px
                at ${blobX + orbit1X}px ${blobY + orbit1Y}px,
                black 0%, rgba(0,0,0,.8) 72%, transparent 100%
            ),
            radial-gradient(
                circle ${55 + noise4}px
                at ${blobX + orbit2X}px ${blobY + orbit2Y}px,
                black 0%, rgba(0,0,0,.8) 70%, transparent 100%
            ),
            radial-gradient(
                circle ${35 + noise3 * 0.3}px
                at ${blobX + orbit3X}px ${blobY + orbit3Y}px,
                black 0%, rgba(0,0,0,.8) 65%, transparent 100%
            ),
            radial-gradient(
                circle 18px at ${blobX + orbit1X * 1.7}px ${blobY + orbit1Y * 1.5}px,
                black 0%, transparent 100%
            ),
            radial-gradient(
                circle 12px at ${blobX - orbit2X * 1.4}px ${blobY - orbit2Y * 1.2}px,
                black 0%, transparent 100%
            ),
            radial-gradient(
                circle 24px at ${blobX + orbit3X * 2}px ${blobY + orbit3Y * 1.5}px,
                black 0%, transparent 100%
            )
        `;

        revealImage.style.maskImage = mask;
        revealImage.style.webkitMaskImage = mask;

        requestAnimationFrame(animateBlob);
    }

    animateBlob();

    window.addEventListener("scroll", () => {
        const scroll = window.scrollY;
        const opacity = Math.max(1 - scroll / 800, 0);
        const scale = 1 + scroll * 0.00012;

        hero.style.opacity = opacity;
        hero.style.transform = `scale(${scale})`;
        hero.style.filter = `blur(${scroll / 250}px)`;
    });
}
