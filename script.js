// Load data from JSON
let hospitalData = {};

// Fetch JSON data
async function loadData() {
    try {
        const response = await fetch('data.json');
        hospitalData = await response.json();
        renderServices();
        renderTechnology();
        renderDoctors();
        populateDepartments();
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Render Services
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    hospitalData.services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <div class="service-icon">${service.icon}</div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
        `;
        grid.appendChild(card);
    });
}

// Render Technology
function renderTechnology() {
    const grid = document.getElementById('techGrid');
    hospitalData.technology.forEach(tech => {
        const card = document.createElement('div');
        card.className = 'tech-card';
        card.innerHTML = `
            <div class="tech-icon">${tech.icon}</div>
            <h3>${tech.name}</h3>
            <p>${tech.description}</p>
        `;
        grid.appendChild(card);
    });
}

// Render Doctors
function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    hospitalData.doctors.forEach(doctor => {
        const card = document.createElement('div');
        card.className = 'doctor-card';
        card.innerHTML = `
            <div class="doctor-image">
                <img src="${doctor.image}" alt="${doctor.name}" loading="lazy">
            </div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <div class="doctor-specialty">${doctor.specialty}</div>
                <div class="doctor-experience">${doctor.experience}</div>
                <p>${doctor.description}</p>
                <div class="doctor-contact">
                    <a href="#appointment" class="btn btn-primary">Book Appointment</a>
                    <a href="tel:${doctor.phone}" class="btn btn-secondary">Call</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Populate Department Dropdown
function populateDepartments() {
    const select = document.getElementById('department');
    hospitalData.services.forEach(service => {
        const option = document.createElement('option');
        option.value = service.name.toLowerCase();
        option.textContent = service.name;
        select.appendChild(option);
    });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Form Submission
const form = document.getElementById('appointmentForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        department: document.getElementById('department').value,
        symptoms: document.getElementById('symptoms').value,
        timestamp: new Date().toISOString()
    };

    console.log('Appointment Booked:', formData);
    
    // Show success message
    alert(`✅ Success! Your consultation is scheduled for ${formData.date} at ${formData.time}. You will receive a confirmation email at ${formData.email}.`);
    
    form.reset();
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Set minimum date for appointment
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Header scroll effect
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(10, 14, 39, 0.95)';
        header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.background = 'rgba(10, 14, 39, 0.8)';
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Initialize
loadData();