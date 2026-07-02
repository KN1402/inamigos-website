document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sticky Navbar & Back to Top Button
    const header = document.getElementById("navbar");
    const backToTopBtn = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

        // Back to Top Button Visibility
        if (window.scrollY > 300) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    // Back to Top Functionality
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 2. Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // 3. Scroll Reveal Animation
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        let windowHeight = window.innerHeight;
        let elementVisible = 100;

        reveals.forEach((reveal) => {
            let elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            }
        });
    }
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // 4. Number Counter Animation for Stats
    const counters = document.querySelectorAll(".counter");
    let hasCounted = false; // Ensure it only happens once

    function runCounters() {
        counters.forEach(counter => {
            counter.innerText = '0';
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const c = +counter.innerText;
                const increment = target / 100; // adjust speed here

                if (c < target) {
                    counter.innerText = `${Math.ceil(c + increment)}`;
                    setTimeout(updateCounter, 20);
                } else {
                    // Add '+' sign at the end of number
                    counter.innerText = target.toLocaleString() + '+'; 
                }
            };
            updateCounter();
        });
    }

    // Trigger counters when impact section is in view
    const impactSection = document.querySelector(".impact-section");
    if(impactSection) {
        window.addEventListener('scroll', () => {
            const sectionPos = impactSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight;

            if(sectionPos < screenPos && !hasCounted) {
                runCounters();
                hasCounted = true;
            }
        });
    }
});