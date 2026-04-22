(() => {
    const USERNAME = 'fril08';
    const REPO_LIMIT = 6;

    const projectsContainer = document.getElementById('projectsContainer');
    const languageList = document.getElementById('languageList');

    const statRepos = document.getElementById('statRepos');
    const statStars = document.getElementById('statStars');
    const statUpdated = document.getElementById('statUpdated');

    const numberFormat = new Intl.NumberFormat('id-ID');

    const formatDate = (isoDate) => {
        if (!isoDate) return '-';
        return new Date(isoDate).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const sanitize = (value) => String(value ?? '').replace(/[<>]/g, '');

    const setStats = (repos) => {
        if (!Array.isArray(repos) || repos.length === 0) {
            statRepos.textContent = '0';
            statStars.textContent = '0';
            statUpdated.textContent = '-';
            return;
        }

        const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
        const latestDate = repos
            .map((repo) => repo.updated_at)
            .filter(Boolean)
            .sort((a, b) => new Date(b) - new Date(a))[0];

        statRepos.textContent = numberFormat.format(repos.length);
        statStars.textContent = numberFormat.format(totalStars);
        statUpdated.textContent = formatDate(latestDate);
    };

    const aggregateLanguages = (repos) => {
        const languageCounter = {};

        repos.forEach((repo) => {
            if (!repo.language) return;
            languageCounter[repo.language] = (languageCounter[repo.language] || 0) + 1;
        });

        const entries = Object.entries(languageCounter)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 6);

        if (!entries.length) {
            languageList.innerHTML = '<p class="loading-text">Belum ada data bahasa.</p>';
            return;
        }

        const total = entries.reduce((sum, item) => sum + item.count, 0);

        languageList.innerHTML = entries
            .map((item) => {
                const percent = Math.round((item.count / total) * 100);
                return `
                    <div class="language-item">
                        <span class="language-item-name">${sanitize(item.name)}</span>
                        <div class="language-bar">
                            <div class="language-fill" style="width:${percent}%"></div>
                        </div>
                        <span class="language-percent">${percent}%</span>
                    </div>
                `;
            })
            .join('');
    };

    const repoCard = (repo) => {
        const description = sanitize(repo.description || 'Repository project dari GitHub.');
        const language = sanitize(repo.language || 'Unknown');
        const stars = numberFormat.format(repo.stargazers_count || 0);
        const forks = numberFormat.format(repo.forks_count || 0);

        return `
            <article class="project-card reveal show">
                <h3 class="project-title">${sanitize(repo.name)}</h3>
                <p class="project-description">${description}</p>
                <div class="project-meta">
                    <span><i class="fas fa-code"></i> ${language}</span>
                    <span><i class="fas fa-star"></i> ${stars}</span>
                    <span><i class="fas fa-code-branch"></i> ${forks}</span>
                </div>
                <div class="project-tech">
                    <span class="tech-tag">${language}</span>
                    ${repo.private ? '<span class="tech-tag">Private</span>' : '<span class="tech-tag">Public</span>'}
                    <span class="tech-tag">Updated ${formatDate(repo.updated_at)}</span>
                </div>
                <div class="project-links">
                    <a class="project-link" href="${repo.html_url}" target="_blank" rel="noreferrer">Repo</a>
                    ${repo.homepage ? `<a class="project-link" href="${repo.homepage}" target="_blank" rel="noreferrer">Demo</a>` : '<span class="project-link">No Demo</span>'}
                </div>
            </article>
        `;
    };

    const renderFallback = (message) => {
        projectsContainer.innerHTML = `
            <article class="project-card reveal show">
                <h3 class="project-title">Gagal memuat data GitHub</h3>
                <p class="project-description">${sanitize(message)}</p>
                <div class="project-links">
                    <a class="project-link" href="https://github.com/${USERNAME}?tab=repositories" target="_blank" rel="noreferrer">Buka GitHub</a>
                </div>
            </article>
        `;
        languageList.innerHTML = '<p class="loading-text">Data bahasa belum tersedia.</p>';
        setStats([]);
    };

    const fetchRepos = async () => {
        try {
            const response = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, {
                headers: { Accept: 'application/vnd.github+json' }
            });

            if (!response.ok) {
                throw new Error(`GitHub API error (${response.status})`);
            }

            const repos = await response.json();
            const validRepos = repos
                .filter((repo) => !repo.fork)
                .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

            const featuredRepos = validRepos.slice(0, REPO_LIMIT);

            if (!featuredRepos.length) {
                renderFallback('Belum ada repository publik yang bisa ditampilkan.');
                return;
            }

            projectsContainer.innerHTML = featuredRepos.map(repoCard).join('');
            setStats(validRepos);
            aggregateLanguages(validRepos);
        } catch (error) {
            renderFallback(error.message || 'Terjadi kesalahan saat mengambil data GitHub.');
        }
    };

    fetchRepos();
})();
