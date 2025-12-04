
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('image-modal');
    modal.style.display = 'none';

    const viewButtons = document.querySelectorAll('.project-card .btn');
    const projectDetails = document.querySelectorAll('.project-details');

    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

           
            const projectCard = this.closest('.project-card');
            const projectName = projectCard.querySelector('h3').textContent.toLowerCase().replace(/\s+/g, '-');

            
            projectDetails.forEach(detail => {
                detail.classList.remove('active');
            });

            
            const targetDetails = document.getElementById(`${projectName}-details`);
            if (targetDetails) {
                targetDetails.classList.add('active');
                targetDetails.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    
    const backButtons = document.querySelectorAll('.back-to-projects');
    backButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const projectsSection = document.getElementById('projects');
            projectsSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    const modalImg = document.getElementById('modal-image');
    const closeBtn = document.getElementsByClassName('close')[0];

    const images = document.querySelectorAll('.project-media img');

    images.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
        });
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    const backToTopBtn = document.getElementById('back-to-top');

    let lastScrollTop = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        const scrollPosition = window.scrollY + window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        if (scrollPosition >= documentHeight - 100) { 
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        if (scrollTop > lastScrollTop) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
