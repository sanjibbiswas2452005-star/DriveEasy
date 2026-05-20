// Auth Toggle
function toggleAuth() {
    document.getElementById('login-form').classList.toggle('hidden');
    document.getElementById('signup-form').classList.toggle('hidden');
}

// Login logic
function handleLogin() {
    // In a real project, you'd validate credentials here
    document.getElementById('auth-page').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    window.scrollTo(0, 0);
}

// Logout logic
function handleLogout() {
    if (confirm("Are you sure you want to logout?")) {
        document.getElementById('main-content').classList.add('hidden');
        document.getElementById('auth-page').classList.remove('hidden');
    }
}

// Auto-fill car selection from the gallery
function bookNow(carName) {
    const carSelect = document.getElementById('carSelect');
    carSelect.value = carName;
    location.href = '#booking';
}

// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Booking Successful! Our team will contact you soon.");
    this.reset();
});

// Simple Scroll Animation Observer (Optional Polish)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.point, .car-card').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});