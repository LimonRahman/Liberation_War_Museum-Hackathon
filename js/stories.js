document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('story-form');
    const list = document.getElementById('stories-list');

    function loadStories() {
        list.innerHTML = '';
        const approved = JSON.parse(localStorage.getItem('lwm_stories_approved') || '[]');
        if (approved.length === 0) {
            const p = document.createElement('p');
            p.textContent = 'No approved stories yet.';
            list.appendChild(p);
            return;
        }
        approved.forEach(story => {
            const card = document.createElement('div');
            card.className = 'featured-card';
            card.style.padding = '16px';
            const h4 = document.createElement('h4');
            h4.textContent = story.title;
            const meta = document.createElement('p');
            meta.textContent = `by ${story.name}`;
            meta.style.color = 'var(--text-secondary)';
            const body = document.createElement('p');
            body.textContent = story.text;
            card.append(h4, meta, body);
            list.appendChild(card);
        });
    }

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('story-name').value.trim();
        const title = document.getElementById('story-title').value.trim();
        const text = document.getElementById('story-text').value.trim();
        if (!name || !title || !text) return alert('Please fill all fields');
        const pending = JSON.parse(localStorage.getItem('lwm_stories_pending') || '[]');
        pending.push({ name, title, text, submittedAt: Date.now() });
        localStorage.setItem('lwm_stories_pending', JSON.stringify(pending));
        form.reset();
        alert('Submitted! Your story will be visible after approval.');
    });

    // Simple local admin shortcut to approve all pending (for demo only)
    window.lwmApproveAll = function () {
        const pending = JSON.parse(localStorage.getItem('lwm_stories_pending') || '[]');
        const approved = JSON.parse(localStorage.getItem('lwm_stories_approved') || '[]');
        const next = approved.concat(pending);
        localStorage.setItem('lwm_stories_approved', JSON.stringify(next));
        localStorage.removeItem('lwm_stories_pending');
        loadStories();
        alert('All pending stories approved (demo).');
    };

    loadStories();
});


