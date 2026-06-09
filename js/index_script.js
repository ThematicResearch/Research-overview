document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. GitHubリポジトリURLの定義（一括管理）
    // ==========================================
    const githubUsername = "ThematicResearch"; // ← ここを変更してください
    
    const repositoryUrls = {
        "GEE_GUI": `https://github.com/${githubUsername}/GEE_GUI`,
        "Tiff_Loader": `https://github.com/${githubUsername}/Tiff_Loader`, // 例としてのリポジトリ名
    };

    // ボタンのクリックイベント設定
    const repoButtons = document.querySelectorAll('.repo-btn');
    repoButtons.forEach(button => {
        button.addEventListener('click', () => {
            const repoKey = button.getAttribute('data-repo');
            const targetUrl = repositoryUrls[repoKey];
            
            if (targetUrl) {
                // 新しいタブでリポジトリを開く
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
            } else {
                console.error(`URLが見つかりません: ${repoKey}`);
            }
        });
    });


    // ==========================================
    // 2. スムーススクロール（既存機能）
    // ==========================================
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // ==========================================
    // 3. スクロール時のフェードイン（既存機能）
    // ==========================================
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));
});