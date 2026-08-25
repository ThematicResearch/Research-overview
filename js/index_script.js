document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. メール設定JSONの非同期読み込み & リンク生成
    // ==========================================
    async function setupEventMailLink() {
        const eventLink = document.getElementById('event-mail-link');
        if (!eventLink) return;

        try {
            const response = await fetch('data/mail_config.json');
            if (!response.ok) {
                throw new Error("mail_config.json の読み込みに失敗しました。");
            }
            const data = await response.json();
            const config = data.event_mail;

            // 各パラメーターをURLエンコードしてmailto文字列を構築
            const to = encodeURIComponent(config.to);
            const cc = encodeURIComponent(config.cc);
            const subject = encodeURIComponent(config.subject);
            const body = encodeURIComponent(config.body);

            eventLink.href = `mailto:${to}?cc=${cc}&subject=${subject}&body=${body}`;
        } catch (error) {
            console.error("メール設定の読み込みエラー:", error);
        }
    }
    setupEventMailLink();


    
    // ==========================================
    // 2. GitHubリポジトリURLの定義（一括管理）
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
    // 3. スムーススクロール（既存機能）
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
    // 4. スクロール時のフェードイン（既存機能）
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