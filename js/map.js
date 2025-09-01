document.addEventListener('DOMContentLoaded', () => {
    if (!window.L) return;
    const map = L.map('map').setView([23.685, 90.3563], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const locations = [
        {
            name: 'Savar National Memorial',
            coords: [23.9121, 90.2636],
            details: 'National Martyrs’ Memorial commemorating the sacrifices of 1971.'
        },
        {
            name: 'Lalmonirhat Battlefield',
            coords: [25.9172, 89.4456],
            details: 'Site of significant battles in the northern sector.'
        },
        {
            name: 'Chittagong Radio Broadcast',
            coords: [22.3569, 91.7832],
            details: 'Historic broadcast supporting the declaration of independence.'
        }
    ];

    locations.forEach(loc => {
        const marker = L.marker(loc.coords).addTo(map);
        marker.bindPopup(`<strong>${loc.name}</strong><br>${loc.details}`);
        marker.on('click', () => {
            // Could open a custom card; for now popup suffices
        });
    });
});


