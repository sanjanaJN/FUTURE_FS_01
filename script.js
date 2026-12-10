// Typing animation for the home page hero section
const typingElement = document.getElementById("typing");

if (typingElement) {
    const roles = [
        "Computer Science Student",
        "Full Stack Web Development Intern",
        "Hackathon Enthusiast",
        "Bharatanatyam Classical Dancer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 50 : 90;

        if (!isDeleting && charIndex === currentRole.length) {
            delay = 1400;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 350;
        }

        setTimeout(typeEffect, delay);
    }

    typeEffect();
}

// Print / Save as PDF button on the Resume page
const printResumeBtn = document.getElementById("print-resume-btn");

if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
        window.print();
    });
}
