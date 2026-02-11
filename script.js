const cigs = document.querySelectorAll(".cig");
const box = document.getElementById("box");
const sectionView = document.getElementById("section-view");
const sectionContent = document.getElementById("section-content");
const backBtn = document.getElementById("backBtn");

cigs.forEach(cig => {
    cig.addEventListener("click", () => {
        const section = cig.getAttribute("data-section");

        box.style.display = "none";
        sectionView.style.display = "block";

        if(section === "music") {
            sectionContent.innerHTML = "<h1>MUSIC</h1><p>Grunge. Miami nights. Cigarette smoke & synth bass.</p>";
            sectionView.style.background = "#111";
        }

        if(section === "modeling") {
            sectionContent.innerHTML = "<h1>MODELING</h1><p>Glossy. Barbie pink. Runway doll energy.</p>";
            sectionView.style.background = "#ffb6d9";
        }

        if(section === "acting") {
            sectionContent.innerHTML = "<h1>ACTING</h1><p>Cinematic. Black & white. Soft spotlight.</p>";
            sectionView.style.background = "#222";
        }

        if(section === "press") {
            sectionContent.innerHTML = "<h1>PRESS</h1><p>Features, interviews, magazine moments.</p>";
            sectionView.style.background = "#333";
        }

        if(section === "contact") {
            sectionContent.innerHTML = "<h1>CONTACT</h1><p>Booking & collaborations.</p>";
            sectionView.style.background = "#000";
        }
    });
});

backBtn.addEventListener("click", () => {
    sectionView.style.display = "none";
    box.style.display = "block";
});

