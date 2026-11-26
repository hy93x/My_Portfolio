//nav bar
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
};


//the hero section
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Backend Developer', 'AI Videographer', 'Social-media Manager', 'Graphics Designer'],
    typeSpeed: 80,
    backSpeed: 80,
    backDelay: 1200,
    loop: true
});

//the about and hero section
document.querySelectorAll('.readMoreBtn').forEach(btn => {
    btn.addEventListener('click', function () {
        const parent = this.parentElement;
        const more = parent.querySelector('.moreText');
        more.classList.toggle('show');
        this.textContent =
            more.classList.contains('show') ? 'Show Less' : 'Read More';
    })
});



// the contact section for backend

const form = document.getElementById("contactForm");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    statusText.textContent = "Sending...";

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    try {
        const res = await fetch("http://localhost:7000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        statusText.textContent = result.message;

        if (res.ok) {
            form.reset();
        }

    } catch (error) {
        console.error(error);
        statusText.textContent = "Failed to connect to the backend.";
    }
});
