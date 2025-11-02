// Charger les données des cours
let courses = [];

// Fonction pour charger les données des cours
async function loadCoursesData() {
    try {
        // Charger le fichier courses-data.js
        const script = document.createElement('script');
        script.src = 'courses-data.js';
        document.head.appendChild(script);

        // Attendre que le script soit chargé
        await new Promise((resolve) => {
            script.onload = resolve;
        });

        // Les données sont maintenant disponibles dans la variable globale 'courses'
        displayCourses();
    } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
    }
}

// Fonction pour afficher les cours sur la page d'accueil
function displayCourses() {
    const recentCoursesContainer = document.getElementById('recent-courses');
    const allCoursesContainer = document.getElementById('all-courses');

    if (!recentCoursesContainer && !allCoursesContainer) return;

    // Afficher les 3 cours les plus récents sur la page d'accueil
    if (recentCoursesContainer) {
        const recentCourses = courses.slice(-3).reverse();
        recentCoursesContainer.innerHTML = recentCourses.map(course => `
            <div class="course-card">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <a href="course.html?id=${course.id}">Voir le Cours</a>
            </div>
        `).join('');
    }

    // Afficher tous les cours sur la page courses.html
    if (allCoursesContainer) {
        allCoursesContainer.innerHTML = courses.map(course => `
            <div class="course-card">
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <a href="course.html?id=${course.id}">Voir le Cours</a>
            </div>
        `).join('');
    }
}

// Fonction pour charger un cours spécifique
function loadCourse() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('id'));

    if (!courseId) return;

    // Charger les données des cours d'abord
    loadCoursesData().then(() => {
        const course = courses.find(c => c.id === courseId);

        if (course) {
            document.getElementById('course-title').textContent = course.title;
            document.getElementById('course-title-display').textContent = course.title;
            document.getElementById('course-video').src = course.videoUrl;
            document.getElementById('course-description').innerHTML = `<p>${course.description}</p>`;

            const linksList = document.getElementById('course-links-list');
            linksList.innerHTML = course.links.map(link =>
                `<li><a href="${link.url}" target="_blank">${link.name}</a></li>`
            ).join('');
        } else {
            document.querySelector('main').innerHTML = '<p>Cours non trouvé.</p>';
        }
    });
}

// Initialiser la page
document.addEventListener('DOMContentLoaded', function() {
    // Si on est sur une page de cours individuelle
    if (window.location.pathname.includes('course.html')) {
        loadCourse();
    } else {
        // Charger les données pour les pages d'accueil et liste des cours
        loadCoursesData();
    }
});