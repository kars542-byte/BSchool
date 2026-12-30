// Applies content published from /admin. If the API is unreachable, the static HTML stays.
(async function () {
    let content;
    try {
        const response = await fetch(window.BSCHOOL_API + '/api/bschool/content');
        if (!response.ok) return;
        content = await response.json();
    } catch {
        return;
    }

    if (content.banners) applyBanners(content.banners);
    if (content.matches) applyMatches(content.matches);
    if (content.show_tournament === false) {
        document.getElementById('tournament-cards').classList.add('hidden');
        ['vie', 'sab', 'zonas'].forEach(id => document.getElementById('tab-' + id).classList.add('hidden'));
        switchFixtureTab('bs');
    }

    function applyBanners(banners) {
        const sources = banners.map(b => window.bschoolImage(b.src));
        document.querySelectorAll('[data-banner-card]').forEach((card, i) => {
            const banner = banners[i];
            card.classList.toggle('hidden', !banner);
            if (!banner) return;
            const img = card.querySelector('img');
            img.onerror = null;
            img.src = sources[i];
            card.querySelector('span').textContent = banner.caption;
            card.onclick = () => openLightbox(sources[i], i + 1);
        });
        window.bschoolHeroImages = sources;
        const hero = document.getElementById('hero-bg');
        hero.onerror = null;
        hero.src = sources[0];
    }

    function applyMatches(matches) {
        document.getElementById('bs-matches').replaceChildren(...matches.map((match, i) => {
            const row = document.createElement('tr');
            if (i % 2 === 0) row.className = 'bg-brand-black/40';
            [
                [match.fecha, 'p-3 font-bold'],
                [match.hora, 'p-3 font-sport font-black text-brand-gold'],
                [match.cancha, 'p-3'],
                [match.categoria, 'p-3'],
                [match.partido, 'p-3 font-bold text-white'],
            ].forEach(([text, className]) => {
                const cell = row.insertCell();
                cell.className = className;
                cell.textContent = text;
            });
            return row;
        }));
    }
})();
