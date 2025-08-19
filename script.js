// Локализация
const translations = {
    ru: {
        "hero.title": "Изучи Git легко",
        "hero.subtitle": "Освой систему контроля версий за 5 минут",
        "hero.button": "Начать изучение",
        
        "whatIsGit.title": "Что такое Git?",
        "whatIsGit.description": "Git — это как машина времени для вашего кода. Он сохраняет каждое изменение, позволяет вернуться к любой версии и работать в команде без конфликтов.",
        "whatIsGit.feature1.title": "Сохраняет историю",
        "whatIsGit.feature1.desc": "Каждое изменение записывается с датой и автором",
        "whatIsGit.feature2.title": "Командная работа",
        "whatIsGit.feature2.desc": "Несколько человек могут работать над одним проектом",
        "whatIsGit.feature3.title": "Ветки",
        "whatIsGit.feature3.desc": "Создавайте параллельные версии для новых функций",
        
        "howToStart.title": "Как начать",
        "howToStart.description": "Всего 3 простых шага, чтобы начать использовать Git",
        "howToStart.step1.title": "Скачай Git",
        "howToStart.step1.desc": "Перейди на git-scm.com и скачай для своей системы",
        "howToStart.step2.title": "Настрой профиль",
        "howToStart.step2.desc": "Укажи свое имя и email для коммитов",
        "howToStart.step3.title": "Создай репозиторий",
        "howToStart.step3.desc": "Инициализируй Git в папке с проектом",
        
        "commands.title": "Самые нужные команды",
        "commands.description": "Эти 6 команд покроют 90% ваших потребностей в Git",
        "commands.status.desc": "Показывает текущее состояние репозитория",
        "commands.add.desc": "Добавляет файлы для коммита",
        "commands.commit.desc": "Сохраняет изменения с сообщением",
        "commands.push.desc": "Отправляет изменения на сервер",
        "commands.pull.desc": "Скачивает изменения с сервера",
        "commands.checkout.desc": "Переключается между ветками или отменяет изменения",
        
        "examples.title": "Примеры из жизни",
        "examples.description": "Реальные ситуации и как Git поможет их решить",
        "examples.problem1.title": "Проблема: Сломал проект, ничего не работает!",
        "examples.problem1.desc": "Внес изменения, и теперь приложение крашится. Нужно быстро вернуться к рабочей версии.",
        "examples.problem2.title": "Ситуация: Начинаю работу над новой функцией",
        "examples.problem2.desc": "Хочу добавить новую фичу, но не хочу портить основной код, пока не закончу.",
        "examples.problem3.title": "Ситуация: Работаю в команде",
        "examples.problem3.desc": "Коллега внес изменения в проект. Нужно получить его обновления и поделиться своими.",
        "examples.solution": "Решение:",
        
        "github.title": "Работа с GitHub",
        "github.description": "GitHub — это облачное хранилище для ваших Git-репозиториев",
        "github.upload.title": "Загрузить проект",
        "github.upload.step1": "Создайте репозиторий на GitHub",
        "github.upload.step2": "Подключите локальный проект:",
        "github.clone.title": "Скачать проект",
        "github.clone.desc": "Чтобы скачать существующий проект с GitHub:",
        "github.tip.title": "💡 Совет:",
        "github.tip.desc": "После клонирования вы можете сразу начинать работать с проектом. Все настройки Git уже будут готовы!",
        
        "tips.title": "Полезные советы",
        "tips.description": "Эти советы сделают вашу работу с Git намного эффективнее",
        "tips.tip1.title": "Коммитьте чаще",
        "tips.tip1.desc": "Лучше сделать много маленьких коммитов, чем один большой. Так проще найти ошибки.",
        "tips.tip2.title": "Пишите понятные сообщения",
        "tips.tip2.desc": "Вместо \"фикс\" пишите \"Исправил ошибку с авторизацией\". Через месяц скажете спасибо.",
        "tips.tip3.title": "Используйте ветки",
        "tips.tip3.desc": "Для каждой новой функции создавайте отдельную ветку. Это безопасно и удобно.",
        "tips.tip4.title": "Делайте бэкапы",
        "tips.tip4.desc": "Регулярно пушьте код на GitHub. Жесткий диск может сломаться, а GitHub — нет.",
        "tips.tip5.title": "Проверяйте статус",
        "tips.tip5.desc": "Перед коммитом всегда запускайте git status. Убедитесь, что добавили нужные файлы.",
        "tips.tip6.title": "Изучайте постепенно",
        "tips.tip6.desc": "Начните с основных команд. Сложные функции освоите по мере необходимости.",
        
        "footer.title": "Остались вопросы?",
        "footer.subtitle": "Свяжитесь со мной в социальных сетях или изучите дополнительные материалы",
        "footer.author.name": "Мухаммадали Иззатуллаев",
        "footer.author.role": "Разработчик • Студент • Энтузиаст программирования",
        "footer.author.description": "Создаю полезные ресурсы для изучения программирования и помогаю новичкам освоить IT",
        "footer.resources.title": "Полезные ресурсы",
        "footer.resources.git_docs": "Официальная документация Git",
        "footer.resources.interactive": "Интерактивное изучение Git",
        "footer.about.title": "О проекте",
        "footer.about.created": "Создано в 2025",
        "footer.about.purpose": "Для изучающих Git",
        "footer.about.languages": "3 языка поддержки",
        "footer.support.title": "Поддержка",
        "footer.support.issues": "Сообщить об ошибке",
        "footer.support.suggestions": "Предложить улучшение",
        "footer.support.feedback": "Обратная связь приветствуется",
        "footer.copyright": "© 2025 Git за 5 минут. Сделано с ❤️ для изучающих программирование.",
        "footer.author_credit": "Разработано Мухаммадали Иззатуллаевым • Узбекистан, Навои"
    },
    
    uz: {
        "hero.title": "Git ni oson o'rgan",
        "hero.subtitle": "Versiya nazorat tizimini 5 daqiqada o'zlashtiring",
        "hero.button": "O'rganishni boshlash",
        
        "whatIsGit.title": "Git nima?",
        "whatIsGit.description": "Git - bu kodingiz uchun vaqt mashinasi kabi. U har bir o'zgarishni saqlaydi, har qanday versiyaga qaytish imkonini beradi va jamoada ishlashda konfliktlarsiz ishlash imkonini beradi.",
        "whatIsGit.feature1.title": "Tarixni saqlaydi",
        "whatIsGit.feature1.desc": "Har bir o'zgarish sana va muallif bilan qayd etiladi",
        "whatIsGit.feature2.title": "Jamoaviy ish",
        "whatIsGit.feature2.desc": "Bir nechta odam bir loyiha ustida ishlashi mumkin",
        "whatIsGit.feature3.title": "Shoxlar",
        "whatIsGit.feature3.desc": "Yangi funksiyalar uchun parallel versiyalar yarating",
        
        "howToStart.title": "Qanday boshlash",
        "howToStart.description": "Git dan foydalanishni boshlash uchun atigi 3 ta oddiy qadam",
        "howToStart.step1.title": "Git ni yuklab oling",
        "howToStart.step1.desc": "git-scm.com ga o'ting va o'z tizimingiz uchun yuklab oling",
        "howToStart.step2.title": "Profilni sozlang",
        "howToStart.step2.desc": "Commitlar uchun ismingiz va emailingizni kiriting",
        "howToStart.step3.title": "Repository yarating",
        "howToStart.step3.desc": "Loyiha papkasida Git ni ishga tushiring",
        
        "commands.title": "Eng kerakli buyruqlar",
        "commands.description": "Ushbu 6 ta buyruq Git dagi ehtiyojlaringizning 90% ini qoplaydi",
        "commands.status.desc": "Repository ning joriy holatini ko'rsatadi",
        "commands.add.desc": "Fayllarni commit uchun qo'shadi",
        "commands.commit.desc": "O'zgarishlarni xabar bilan saqlaydi",
        "commands.push.desc": "O'zgarishlarni serverga yuboradi",
        "commands.pull.desc": "Serverdan o'zgarishlarni yuklab oladi",
        "commands.checkout.desc": "Shoxlar orasida almashadi yoki o'zgarishlarni bekor qiladi",
        
        "examples.title": "Hayotdan misollar",
        "examples.description": "Haqiqiy vaziyatlar va Git ularni qanday hal qilishga yordam beradi",
        "examples.problem1.title": "Muammo: Loyihani buzib qo'ydim, hech narsa ishlamayapti!",
        "examples.problem1.desc": "O'zgarishlar kiritdim va endi ilova ishlamayapti. Tezda ishlaydigan versiyaga qaytish kerak.",
        "examples.problem2.title": "Vaziyat: Yangi funksiya ustida ishni boshlayman",
        "examples.problem2.desc": "Yangi funksiya qo'shmoqchiman, lekin tugallamaguncha asosiy kodni buzishni xohlamayman.",
        "examples.problem3.title": "Vaziyat: Jamoada ishlayman",
        "examples.problem3.desc": "Hamkasbim loyihaga o'zgarishlar kiritdi. Uning yangilanishlarini olish va o'zimnikini ulashish kerak.",
        "examples.solution": "Yechim:",
        
        "github.title": "GitHub bilan ishlash",
        "github.description": "GitHub - bu Git repositoriyalaringiz uchun bulutli xotira",
        "github.upload.title": "Loyihani yuklash",
        "github.upload.step1": "GitHub da repository yarating",
        "github.upload.step2": "Mahalliy loyihani ulang:",
        "github.clone.title": "Loyihani yuklab olish",
        "github.clone.desc": "GitHub dan mavjud loyihani yuklab olish uchun:",
        "github.tip.title": "💡 Maslahat:",
        "github.tip.desc": "Klonlashdan so'ng darhol loyiha bilan ishlashni boshlashingiz mumkin. Barcha Git sozlamalari tayyor bo'ladi!",
        
        "tips.title": "Foydali maslahatlar",
        "tips.description": "Ushbu maslahatlar Git bilan ishlashingizni ancha samarali qiladi",
        "tips.tip1.title": "Tez-tez commit qiling",
        "tips.tip1.desc": "Bitta katta commit o'rniga ko'plab kichik commitlar qilish yaxshi. Shunday xatoliklarni topish osonroq.",
        "tips.tip2.title": "Tushunarli xabarlar yozing",
        "tips.tip2.desc": "\"fix\" o'rniga \"Avtorizatsiya xatosini tuzatdim\" deb yozing. Bir oydan so'ng rahmat deyasiz.",
        "tips.tip3.title": "Shoxlardan foydalaning",
        "tips.tip3.desc": "Har bir yangi funksiya uchun alohida shox yarating. Bu xavfsiz va qulay.",
        "tips.tip4.title": "Zaxira nusxalar yarating",
        "tips.tip4.desc": "Muntazam ravishda kodni GitHub ga push qiling. Qattiq disk buzilishi mumkin, GitHub esa yo'q.",
        "tips.tip5.title": "Statusni tekshiring",
        "tips.tip5.desc": "Commit qilishdan oldin har doim git status ishga tushiring. Kerakli fayllarni qo'shganingizga ishonch hosil qiling.",
        "tips.tip6.title": "Asta-sekin o'rganing",
        "tips.tip6.desc": "Asosiy buyruqlardan boshlang. Murakkab funksiyalarni zarurat bo'yicha o'rganasiz.",
        
        "footer.title": "Savollar qoldimi?",
        "footer.subtitle": "Ijtimoiy tarmoqlarda men bilan bog'laning yoki qo'shimcha materiallarni o'rganing",
        "footer.author.name": "Muhammadali Izzatullayev",
        "footer.author.role": "Dasturchi • Talaba • Dasturlash ishqibozi",
        "footer.author.description": "Dasturlashni o'rganish uchun foydali resurslar yarataman va yangi boshlovchilarga IT ni o'rganishda yordam beraman",
        "footer.resources.title": "Foydali resurslar",
        "footer.resources.git_docs": "Git ning rasmiy hujjatlari",
        "footer.resources.interactive": "Git ni interaktiv o'rganish",
        "footer.about.title": "Loyiha haqida",
        "footer.about.created": "2025 yilda yaratilgan",
        "footer.about.purpose": "Git o'rganuvchilar uchun",
        "footer.about.languages": "3 til qo'llab-quvvatlash",
        "footer.support.title": "Qo'llab-quvvatlash",
        "footer.support.issues": "Xato haqida xabar berish",
        "footer.support.suggestions": "Yaxshilash taklif qilish",
        "footer.support.feedback": "Fikr-mulohaza xush kelibsiz",
        "footer.copyright": "© 2025 5 daqiqada Git. Dasturlashni o'rganuvchilar uchun ❤️ bilan yaratildi.",
        "footer.author_credit": "Muhammadali Izzatullayev tomonidan yaratilgan • O'zbekiston, Navoiy"
    },
    
    en: {
        "hero.title": "Learn Git Easily",
        "hero.subtitle": "Master version control in 5 minutes",
        "hero.button": "Start Learning",
        
        "whatIsGit.title": "What is Git?",
        "whatIsGit.description": "Git is like a time machine for your code. It saves every change, allows you to return to any version and work in a team without conflicts.",
        "whatIsGit.feature1.title": "Saves History",
        "whatIsGit.feature1.desc": "Every change is recorded with date and author",
        "whatIsGit.feature2.title": "Team Work",
        "whatIsGit.feature2.desc": "Multiple people can work on the same project",
        "whatIsGit.feature3.title": "Branches",
        "whatIsGit.feature3.desc": "Create parallel versions for new features",
        
        "howToStart.title": "How to Start",
        "howToStart.description": "Just 3 simple steps to start using Git",
        "howToStart.step1.title": "Download Git",
        "howToStart.step1.desc": "Go to git-scm.com and download for your system",
        "howToStart.step2.title": "Configure Profile",
        "howToStart.step2.desc": "Set your name and email for commits",
        "howToStart.step3.title": "Create Repository",
        "howToStart.step3.desc": "Initialize Git in your project folder",
        
        "commands.title": "Essential Commands",
        "commands.description": "These 6 commands will cover 90% of your Git needs",
        "commands.status.desc": "Shows current repository status",
        "commands.add.desc": "Adds files for commit",
        "commands.commit.desc": "Saves changes with a message",
        "commands.push.desc": "Sends changes to server",
        "commands.pull.desc": "Downloads changes from server",
        "commands.checkout.desc": "Switches between branches or undoes changes",
        
        "examples.title": "Real Life Examples",
        "examples.description": "Real situations and how Git helps solve them",
        "examples.problem1.title": "Problem: Broke the project, nothing works!",
        "examples.problem1.desc": "Made changes and now the app crashes. Need to quickly return to working version.",
        "examples.problem2.title": "Situation: Starting work on new feature",
        "examples.problem2.desc": "Want to add new feature but don't want to break main code until finished.",
        "examples.problem3.title": "Situation: Working in a team",
        "examples.problem3.desc": "Colleague made changes to project. Need to get their updates and share mine.",
        "examples.solution": "Solution:",
        
        "github.title": "Working with GitHub",
        "github.description": "GitHub is cloud storage for your Git repositories",
        "github.upload.title": "Upload Project",
        "github.upload.step1": "Create repository on GitHub",
        "github.upload.step2": "Connect local project:",
        "github.clone.title": "Download Project",
        "github.clone.desc": "To download existing project from GitHub:",
        "github.tip.title": "💡 Tip:",
        "github.tip.desc": "After cloning you can immediately start working with the project. All Git settings will be ready!",
        
        "tips.title": "Useful Tips",
        "tips.description": "These tips will make your work with Git much more efficient",
        "tips.tip1.title": "Commit Often",
        "tips.tip1.desc": "Better to make many small commits than one big one. Easier to find bugs.",
        "tips.tip2.title": "Write Clear Messages",
        "tips.tip2.desc": "Instead of \"fix\" write \"Fixed authorization bug\". You'll thank yourself in a month.",
        "tips.tip3.title": "Use Branches",
        "tips.tip3.desc": "Create separate branch for each new feature. It's safe and convenient.",
        "tips.tip4.title": "Make Backups",
        "tips.tip4.desc": "Regularly push code to GitHub. Hard drive can break, GitHub won't.",
        "tips.tip5.title": "Check Status",
        "tips.tip5.desc": "Always run git status before commit. Make sure you added needed files.",
        "tips.tip6.title": "Learn Gradually",
        "tips.tip6.desc": "Start with basic commands. Learn complex features as needed.",
        
        "footer.title": "Have Questions?",
        "footer.subtitle": "Contact me on social media or explore additional materials",
        "footer.author.name": "Muhammadali Izzatullaev",
        "footer.author.role": "Developer • Student • Programming Enthusiast",
        "footer.author.description": "I create useful resources for learning programming and help beginners master IT",
        "footer.resources.title": "Useful Resources",
        "footer.resources.git_docs": "Official Git Documentation",
        "footer.resources.interactive": "Interactive Git Learning",
        "footer.about.title": "About Project",
        "footer.about.created": "Created in 2025",
        "footer.about.purpose": "For Git learners",
        "footer.about.languages": "3 language support",
        "footer.support.title": "Support",
        "footer.support.issues": "Report an issue",
        "footer.support.suggestions": "Suggest improvement",
        "footer.support.feedback": "Feedback is welcome",
        "footer.copyright": "© 2025 Git in 5 Minutes. Made with ❤️ for programming learners.",
        "footer.author_credit": "Developed by Muhammadali Izzatullaev • Uzbekistan, Navoiy"
    }
};

// Текущий язык
let currentLanguage = 'ru';

// Функция смены языка
function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Обновляем активную кнопку языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('bg-blue-500', 'text-white');
        btn.classList.add('text-gray-600', 'hover:bg-gray-100');
    });
    
    document.querySelector(`[data-lang="${lang}"]`).classList.remove('text-gray-600', 'hover:bg-gray-100');
    document.querySelector(`[data-lang="${lang}"]`).classList.add('bg-blue-500', 'text-white');
    
    // Обновляем все тексты
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Обновляем title страницы
    const titles = {
        ru: 'Git за 5 минут - Изучи Git легко',
        uz: '5 daqiqada Git - Git ni oson o\'rgan',
        en: 'Git in 5 Minutes - Learn Git Easily'
    };
    document.title = titles[lang];
    
    // Обновляем lang атрибут
    document.documentElement.lang = lang;
}

// Функция плавной прокрутки к секции
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Функция копирования кода
function copyCode(button) {
    const codeBlock = button.parentElement;
    const code = codeBlock.querySelector('code');
    const text = code.textContent || code.innerText;
    
    // Используем современный API Clipboard если доступен
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showCopySuccess(button);
        }).catch(() => {
            fallbackCopyTextToClipboard(text, button);
        });
    } else {
        fallbackCopyTextToClipboard(text, button);
    }
}

// Резервный метод копирования
function fallbackCopyTextToClipboard(text, button) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-999999px';
    textarea.style.top = '-999999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess(button);
    } catch (err) {
        console.error('Ошибка копирования:', err);
    }
    
    document.body.removeChild(textarea);
}

// Показать успешное копирование
function showCopySuccess(button) {
    const originalText = button.innerHTML;
    const originalBackground = button.style.background;
    
    button.innerHTML = '<i class="fas fa-check"></i> Скопировано';
    button.style.background = '#28a745';
    button.style.opacity = '1';
    
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-copy"></i>';
        button.style.background = originalBackground || '#0366d6';
    }, 1500);
}

// Анимация появления элементов при прокрутке
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    const windowHeight = window.innerHeight;
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Устанавливаем русский язык по умолчанию
    changeLanguage('ru');
    
    // Инициализируем подсветку синтаксиса
    if (typeof hljs !== 'undefined') {
        hljs.highlightAll();
    }
    
    // Добавляем обработчик прокрутки для анимаций
    window.addEventListener('scroll', animateOnScroll);
    
    // Запускаем анимацию при загрузке
    animateOnScroll();
    
    // Добавляем плавные переходы для всех элементов
    document.querySelectorAll('.fade-in').forEach((element, index) => {
        element.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Добавляем обработчики для улучшения UX
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем эффект параллакса для героической секции
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.gradient-bg');
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Добавляем hover эффекты для карточек
    document.querySelectorAll('.shadow-lg').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Добавляем индикатор прогресса чтения
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.width = '0%';
    progressBar.style.height = '3px';
    progressBar.style.background = 'linear-gradient(90deg, #667eea, #764ba2)';
    progressBar.style.zIndex = '9999';
    progressBar.style.transition = 'width 0.3s ease';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
});
