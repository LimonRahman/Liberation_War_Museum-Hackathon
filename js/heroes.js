document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('hero-modal');
    const modalContent = modal?.querySelector('.modal-content');
    const closeBtn = document.getElementById('modal-close');

    const titleEl = document.getElementById('modal-title');
    const photoEl = document.getElementById('modal-photo');
    const bioEl = document.getElementById('modal-bio');
    const storyEl = document.getElementById('modal-story');
    const contributionEl = document.getElementById('modal-contribution');

    const heroesData = {
        1: {
            name: 'Hero Name',
            role: 'Freedom Fighter',
            photo: 'images/hero-placeholder.jpg',
            bio: 'Brief biography about the hero and early life.',
            story: 'A memorable story of bravery during the Liberation War.',
            contribution: 'Key contributions to the cause of independence.'
        },
        2: {
            name: 'Heroine Name',
            role: 'Martyred Intellectual',
            photo: 'images/hero-placeholder.jpg',
            bio: 'Background and life of the heroine.',
            story: 'Inspiring account of sacrifice and courage.',
            contribution: 'Notable works and legacy.'
        }
    };

    function openModal(heroId) {
        const data = heroesData[heroId];
        if (!data || !modal) return;
        titleEl.textContent = `${data.name} — ${data.role}`;
        photoEl.src = data.photo;
        bioEl.textContent = data.bio;
        storyEl.textContent = data.story;
        contributionEl.textContent = data.contribution;
        modal.style.display = 'flex';
        requestAnimationFrame(() => {
            if (modalContent) {
                modalContent.style.opacity = '1';
                modalContent.style.transform = 'translateY(0)';
            }
        });
    }

    function closeModal() {
        if (!modal) return;
        if (modalContent) {
            modalContent.style.opacity = '0';
            modalContent.style.transform = 'translateY(20px)';
        }
        setTimeout(() => {
            modal.style.display = 'none';
        }, 200);
    }

    document.querySelectorAll('.hero-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.getAttribute('data-hero-id');
            openModal(id);
        });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});


