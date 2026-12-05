// Initialize Lucide Icons
    lucide.createIcons();

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Multi-language Switcher (FR / AR / EN)
    const translations = {
      fr: {
        nav_features: 'Fonctionnalités',
        nav_how: 'Comment ça marche',
        nav_preview: 'Aperçu Interactif',
        nav_cta: 'Découvrir',
        hero_badge: 'Propulsé par TintCheck Optical AI · Android 10+',
        hero_primary_btn: 'Découvrir les fonctionnalités',
        hero_secondary_btn: 'Comment ça marche',
        hero_title: 'Contrôlez la teinte de vos vitres avec <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-fuchsia-400">TintCheck.</span>',
        hero_desc: 'TintCheck transforme la caméra de votre smartphone en outil d’analyse d’image pour estimer la transmission lumineuse (<strong class="text-white font-semibold">VLT</strong>), examiner une estimation VLT et comparer vos vitres.',
      },
      en: {
        nav_features: 'Features',
        nav_how: 'How it works',
        nav_preview: 'Interactive Preview',
        nav_cta: 'Explore',
        hero_badge: 'Powered by TintCheck Optical AI · Android 10+',
        hero_primary_btn: 'Explore features',
        hero_secondary_btn: 'How it works',
        hero_title: 'Measure & verify window tint with <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-fuchsia-400">TintCheck.</span>',
        hero_desc: 'TintCheck turns your smartphone camera into an image-analysis tool to estimate Visible Light Transmission (<strong class="text-white font-semibold">VLT</strong>), review an estimated VLT value and compare car windows.',
      },
      ar: {
        nav_features: 'المميزات',
        nav_how: 'طريقة العمل',
        nav_preview: 'معاينة التطبيق',
        nav_cta: 'اكتشف',
        hero_badge: 'مدعوم بتحليل TintCheck الذكي · أندرويد 10+',
        hero_primary_btn: 'اكتشف المميزات',
        hero_secondary_btn: 'كيف يعمل التطبيق',
        hero_title: 'افحص نسبة تظليل زجاج سيارتك بدقة مع <span class="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-fuchsia-400">TintCheck.</span>',
        hero_desc: 'يحول تطبيق TintCheck كاميرا هاتفك إلى أداة لتحليل الصور وتقدير نسبة نفاذية الضوء (<strong class="text-white font-semibold">VLT</strong>) فوراً ومراجعة تقدير VLT ومقارنة الزجاج.',
      }
    };

    function setLanguage(lang) {
      const dict = translations[lang] || translations.fr;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

      // Update active language pill
      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('bg-violet-600', 'text-white');
        btn.classList.add('text-slate-400');
      });
      const activeLangBtn = document.getElementById(`lang-${lang}`);
      if (activeLangBtn) {
        activeLangBtn.classList.remove('text-slate-400');
        activeLangBtn.classList.add('bg-violet-600', 'text-white');
      }

      // Apply translations
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.innerHTML = dict[key];
        }
      });
    }

    // Interactive Phone Mockup Screen Switcher
    function switchPhoneScreen(screenName) {
      document.querySelectorAll('.phone-screen').forEach(el => {
        el.classList.add('hidden');
      });

      document.querySelectorAll('.screen-tab').forEach(btn => {
        btn.classList.remove('bg-violet-600', 'text-white', 'font-bold');
        btn.classList.add('text-slate-300', 'font-semibold');
      });

      const targetScreen = document.getElementById(`screen-${screenName}`);
      if (targetScreen) {
        targetScreen.classList.remove('hidden');
      }

      const activeTab = document.getElementById(`tab-${screenName}`);
      if (activeTab) {
        activeTab.classList.remove('text-slate-300', 'font-semibold');
        activeTab.classList.add('bg-violet-600', 'text-white', 'font-bold');
      }
    }
