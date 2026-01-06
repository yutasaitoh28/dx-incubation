// モバイルメニューのトグル
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // メニューリンクをクリックしたらメニューを閉じる
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // ヘッダーのスクロール効果
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // スムーススクロール
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // スクロールアニメーション（フェードイン）
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('company-box')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                } else {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を監視
    const animateElements = document.querySelectorAll('.section-content, .mvv-item, .why-us-item, .case-item');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // 代表メッセージボックスのアニメーション（より洗練された）
    const companyBox = document.querySelector('.company-box');
    if (companyBox) {
        companyBox.style.opacity = '0';
        companyBox.style.transform = 'translateY(30px) scale(0.98)';
        companyBox.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(companyBox);
    }
    
    // 私たちについてセクションのアイテム（スタガードアニメーション）
    const aboutUsItems = document.querySelectorAll('.about-us-item');
    aboutUsItems.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`;
        observer.observe(el);
    });
    
    // ヒーローセクションのパララックス効果
    const heroBgText = document.querySelector('.hero-bg-text');
    const heroContent = document.querySelector('.hero-content');
    
    if (heroBgText && heroContent) {
        let ticking = false;
        
        function updateParallax() {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero');
            const heroHeight = heroSection ? heroSection.offsetHeight : 0;
            
            if (scrolled < heroHeight && window.innerWidth > 768) {
                // 背景テキストのパララックス効果（マウス追従と統合）
                const parallaxValue = scrolled * 0.3;
                // マウス追従効果と統合するため、ここではマウス追従関数で処理
                
                // コンテンツの微細なパララックス効果
                const contentParallax = scrolled * 0.1;
                heroContent.style.transform = `translateY(${contentParallax}px)`;
            } else if (scrolled < heroHeight) {
                // モバイルではパララックスのみ（中央配置を維持）
                const parallaxValue = scrolled * 0.3;
                heroBgText.style.transform = `translate(-50%, -50%) translateX(${parallaxValue * 0.1}px) translateY(${parallaxValue * 0.2}px) scale(1)`;
            }
            
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
        
        // マウス追従効果（デスクトップのみ）
        if (window.innerWidth > 768) {
            const hero = document.querySelector('.hero');
            let mouseX = 0;
            let mouseY = 0;
            let currentX = 0;
            let currentY = 0;
            
            hero.addEventListener('mousemove', function(e) {
                const rect = hero.getBoundingClientRect();
                mouseX = (e.clientX - rect.left - rect.width / 2) / rect.width;
                mouseY = (e.clientY - rect.top - rect.height / 2) / rect.height;
            });
            
            hero.addEventListener('mouseleave', function() {
                mouseX = 0;
                mouseY = 0;
            });
            
            function updateMouseFollow() {
                currentX += (mouseX - currentX) * 0.05;
                currentY += (mouseY - currentY) * 0.05;
                
                if (heroBgText && Math.abs(currentX) > 0.01 || Math.abs(currentY) > 0.01) {
                    const scrolled = window.pageYOffset;
                    const heroSection = document.querySelector('.hero');
                    const heroHeight = heroSection ? heroSection.offsetHeight : 0;
                    const parallaxValue = scrolled < heroHeight ? scrolled * 0.3 : heroHeight * 0.3;
                    
                    heroBgText.style.transform = `translate(-50%, -50%) translateX(${parallaxValue * 0.1 + currentX * 15}px) translateY(${parallaxValue * 0.2 + currentY * 15}px) scale(1)`;
                }
                
                requestAnimationFrame(updateMouseFollow);
            }
            
            updateMouseFollow();
        }
    }
    
    // ボタンのホバーエフェクト強化
    const heroButtons = document.querySelectorAll('.hero-cta .btn');
    heroButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // FAQアコーディオン機能
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');
            
            // 全てのFAQアイテムを閉じる（オプション：一つずつ開閉する場合はこの部分を削除）
            // document.querySelectorAll('.faq-item').forEach(item => {
            //     item.classList.remove('active');
            //     item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            // });
            
            // クリックしたアイテムをトグル
            if (isActive) {
                faqItem.classList.remove('active');
                this.setAttribute('aria-expanded', 'false');
            } else {
                faqItem.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 社員紹介スライダー機能
    const staffSlider = (function() {
        const sliderWrapper = document.querySelector('.staff-slider-wrapper');
        if (!sliderWrapper) return;

        const track = sliderWrapper.querySelector('.staff-slider-track');
        const cards = track.querySelectorAll('.staff-card');
        const prevBtn = sliderWrapper.querySelector('.staff-slider-btn-prev');
        const nextBtn = sliderWrapper.querySelector('.staff-slider-btn-next');
        
        if (!track || !cards.length) return;

        let currentIndex = 0;
        let cardsPerView = 3; // PCでは3枚
        let cardWidth = 0;
        let gap = 0;

        // カードの幅とギャップを計算
        function updateCardDimensions() {
            const container = sliderWrapper.querySelector('.staff-slider-container');
            const containerWidth = container.offsetWidth;
            const isMobile = window.innerWidth <= 768;
            
            if (isMobile) {
                cardsPerView = 1;
                gap = parseInt(getComputedStyle(track).gap) || 16;
                cardWidth = containerWidth;
            } else {
                cardsPerView = 3;
                gap = parseInt(getComputedStyle(track).gap) || 24;
                cardWidth = (containerWidth - gap * (cardsPerView - 1)) / cardsPerView;
            }

            // カードの幅を設定
            cards.forEach(card => {
                card.style.width = `${cardWidth}px`;
            });

            updateSlider();
        }

        // スライダーの位置を更新
        function updateSlider() {
            const translateX = -(currentIndex * (cardWidth + gap));
            track.style.transform = `translateX(${translateX}px)`;

            // ボタンの有効/無効を更新
            if (prevBtn) {
                prevBtn.disabled = currentIndex === 0;
            }
            if (nextBtn) {
                const maxIndex = Math.max(0, cards.length - cardsPerView);
                nextBtn.disabled = currentIndex >= maxIndex;
            }
        }

        // 前へ
        function slidePrev() {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        }

        // 次へ
        function slideNext() {
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSlider();
            }
        }

        // イベントリスナー
        if (prevBtn) {
            prevBtn.addEventListener('click', slidePrev);
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', slideNext);
        }

        // リサイズ時に再計算
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                updateCardDimensions();
            }, 100);
        });

        // 初期化
        updateCardDimensions();
    })();
});


