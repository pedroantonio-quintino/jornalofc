/**
 * Jornal 3º Ano CH - JavaScript Moderno (versão limpa, sem repetições)
 * Funcionalidades: Carrossel (quantos itens quiser), grade de notícias (12 itens), dropdown mobile, menu ativo
 */

// ========== DADOS DO CARROSSEL ==========
// 👇👇👇 COLOQUE AQUI AS IMAGENS QUE VOCÊ QUER NO CARROSSEL (SUBSTITUA AS URLs ABAIXO) 👇👇👇
const carouselItems = [
    {
        img: "https://www.gizmodo.com.br/app/uploads/2025/06/Ler-a-Mente.png",  // URL da imagem 1
        journalist: "Pedro Antonio",
        link: "Jornal 2ch/ia.html",
        title: "A Mente Humana na Era da IA",
        summary: "Amor virtual, empregos e o risco de aniquilação global."
    },
    {
        img: "https://cdn.borainvestir.b3.com.br/2025/08/14122046/o-dolar-pode-voltar-a-r-2-entenda-a-queda-da-moeda-e-as-perspectivas.jpg.webp",  // URL da imagem 2
        journalist: "Thaina Rodrigues",
        link: "Jornal 2ch/dolar.html",
        title: "O Dólar em Declínio?",
        summary: "Crise nos EUA e avanço do BRICS ameaçam a hegemonia da moeda."
    },
    {
  img: "https://blog.etiquetaunica.com.br/wp-content/uploads/2024/04/o-simbolo-da-versace-e-o-seu-impacto-no-mercado-de-luxo-040424-2.jpg",
          journalist: "Catarina Vasconcelos",
        link: "Jornal 2ch/versace.html",
        title: "A Nova Era da Versace",
        summary: "Grupo Prada adquire marca e novo diretor criativo."
    },
    {

  img: "https://institucional.upis.br/blog/wp-content/uploads/2020/01/turismo-no-brasil-tudo-sobre-historia-economia-oito-tipos.jpg",
          journalist: "Kethlen Ferreira",
        link: "Jornal 2ch/turismo.html",
        title: "Turismo econômico no Brasil",
        summary: "Roteiros acessíveis que valorizam a cultura local."
    },
    {
  img: "https://canalve.com.br/wp-content/uploads/2024/09/BYD_Yuan_Pro01_0001-scaled.webp",
          journalist: "Pedro Arguejes",
        link: "Jornal 2ch/comercio.html",
        title: "BYD ultrapassa Toyota",
        summary: "Montadora chinesa conquista 8,86% do varejo brasileiro."
    },
    {
  img: "https://conteudo.imguol.com.br/c/esporte/89/2023/05/12/apostas-esportivas-manipulacao-de-resultados-no-futebol-aposta-bet-1683936495213_v2_4x3.jpg",
          journalist: "Gabriela Andrade",
        link: "Jornal 2ch/bet.html",
        title: "Impacto das apostas esportivas",
        summary: "Bilionário, mas causa vício e endividamento."
    },
    {
  img: "https://static.ndmais.com.br/2025/05/trump-vs-harvard-entenda-o-conflito-entre-o-presidente-dos-eua-e-a-universidadedeelite-banco-de-imagens-wikimedia-commons-1300x731.jpg",
          journalist: "Ana Beatriz Baptista",
        link: "Jornal 2ch/trump.html",
        title: "EUA vs Harvard",
        summary: "Governo Trump tenta banir estudantes estrangeiros."
    },
    {
  img: "https://lh4.googleusercontent.com/YPg_3auHXp8eEFAMW4ZB6fgNnP4-1Yfk5zz55BYAySl5GRARPn28df6vWfb04dCMLIWzcxqjIPZA7wtLkJ_NHZ74hqWlTGNc2kMJt_UYbgO3aCbg_cc5m9CCUq3qv3DiGJj9gp4FS5ly",
          journalist: "Luis Quintino, Lernardo Herinque e Ana Julia",
        link: "Jornal 2ch/flav.html",
        title: "Força e superação na ginástica",
        summary: "Flávia Saraiva e Averie Mitchell inspiram resiliência."
    },
    {
  img: "https://prefeitura.sp.gov.br/documents/34276/0/WhatsApp+Image+2025-05-24+at+20.37.06.jpeg/e4b868a6-e241-385e-11b4-5862a51a8689?t=1748129895577",
          journalist: "Douglas Ramos",
        link: "Jornal 2ch/musica.html",
        title: "Virada Cultural 2025",
        summary: "20 anos de música e desafios de organização."
    },
    {
      img: "Jornal 2ch/media/llogo.jpeg",
          journalist: "Miguel Pena",
        link: "Jornal 2ch/karate.html",
        title: " Gênese do karate e kobudo, do berço ao mundo",
        summary: ""
    }
    // 👆👆👆 ADICIONE OU REMOVA ITENS AQUI (não esqueça da vírgula entre eles) 👆👆👆
];

// ========== DADOS DA GRADE DE NOTÍCIAS (ÚLTIMAS NOTÍCIAS) ==========
// 👇👇👇 AS IMAGENS ABAIXO SÃO PARA OS CARDS DA GRADE (TAMBÉM FÁCIL DE TROCAR) 👇👇👇
const newsGridItems = [
    { img: "https://www.aguasustentavel.org.br/images/blog/1_6.png", link: "Jornal 2ch/bioma.html", title: "Plastisfera: Novo Bioma Oceânico", summary: "Poluição plástica cria ecossistema marinho que desafia a humanidade.", journalist: "Isabelli Camacho" },
    { img: "https://www.publishnews.com.br/estaticos/uploads/2025/04/XlV85Y44HNl6YUj04GurcOAd6kgIJXqjcV92ybt21k6B0ZOc4Khrvwu76C8mQgs2Ii7qprRXuu4Os2K9.jpg", link: "Jornal 2ch/literatura.html", title: "Festival Poesia no Centro", summary: "Evento reuniu 90 poetas e atraiu milhares em SP.", journalist: "Sabrina Santos" },
    { img: "https://img.freepik.com/vetores-gratis/ilustracao-de-silhueta-de-ginasta-de-design-plano_23-2149492686.jpg?semt=ais_hybrid&w=740&q=80", link: "Jornal 2ch/flav.html", title: "Força e superação na ginástica", summary: "Flávia Saraiva e Averie Mitchell inspiram resiliência.", journalist: "Luis Quintino, Leonardo Henrique e Ana Julia" },
    { img: "https://img.odcdn.com.br/wp-content/uploads/2024/08/DOLPHIN-MINI-051-1024x683.jpg", link: "Jornal 2ch/comercio.html", title: "BYD ultrapassa Toyota", summary: "Montadora chinesa conquista 8,86% do varejo brasileiro.", journalist: "Pedro Arguejes" },
    { img: "https://midias.jb.com.br/_midias/jpg/2025/03/21/a_expansao_da_bet_nacional_no_brasil_impulsiona_o_mercado_de_apostas_esportivas_trazendo_crescimento_economico_mas_tambem_desafios_e_riscos_regulatorios-1021282.jpg", link: "Jornal 2ch/bet.html", title: "Impacto das apostas esportivas", summary: "Bilionário, mas causa vício e endividamento.", journalist: "Gabriela Andrade" },
    { img: "https://static.ndmais.com.br/2025/05/trump-vs-harvard-entenda-o-conflito-entre-o-presidente-dos-eua-e-a-universidadedeelite-banco-de-imagens-wikimedia-commons-1300x731.jpg", link: "Jornal 2ch/trump.html", title: "EUA vs Harvard", summary: "Governo Trump tenta banir estudantes estrangeiros.", journalist: "Ana Beatriz Baptista" },
    { img: "https://www.lexaround.me/wp-content/uploads/2021/11/VERSACE-IL-MARCHIO-E-DI-MODA-AVV-SILVIA-DI-VIRGILIO-LEX-AROUND-ME-MILANO.jpg", link: "Jornal 2ch/versace.html", title: "Nova era da Versace", summary: "Marca renova com Prada e novo diretor.", journalist: "Catarina Vasconcelos" },
    { img: "https://cdn.panrotas.com.br/portal-panrotas-statics/media-files-cache/414510/ec630d308a3fd62923acde4ca2f8c28f1910114677311a9e485775k/0,168,2560,1528/1206,720,0.31/0/default.jpg", link: "Jornal 2ch/turismo.html", title: "Turismo econômico", summary: "Roteiros acessíveis que valorizam cultura local.", journalist: "Kethlen Ferreira" },
    { img: "https://s2-cbn.glbimg.com/aNTvRgqPQkDDmCYke52KGdyClX0=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_d975fad146a14bbfad9e763717b09688/internal_photos/bs/2023/I/e/EWNEeoRAKP1SCrRbFyVw/2023-30e-coletiva-sepultura-sp-3796-1-.jpg", link: "Jornal 2ch/musica.html", title: "Virada Cultural 2025", summary: "20 anos de música e desafios de organização.", journalist: "Douglas Ramos" },
    { img: "https://clickpetroleoegas.com.br/wp-content/uploads/2025/07/IA-namorar-uma-IA-romance-saude-mental-e-possivel-namorar-uma-IA.jpg", link: "Jornal 2ch/ia.html", title: "IA: amor virtual e risco global", summary: "Impactos profundos da inteligência artificial.", journalist: "Pedro Antonio" },
    { img: "https://img.odcdn.com.br/wp-content/uploads/2025/05/shutterstock_2153620181-1920x1080.jpg", link: "Jornal 2ch/gripe.html", title: "Gripe aviária no Brasil", summary: "Surto acende alerta e afeta economia bilionária.", journalist: "Julia Salustiano" }
];

// ========== CLASSE DO CARROSSEL (MODERNA, COM SWIPE E AUTOPLAY) ==========
class ModernCarousel {
    constructor(track, items) {
        this.track = track;
        this.items = items;
        this.currentIndex = 0;
        this.autoInterval = null;
        this.init();
    }
    init() {
        this.renderSlides();
        this.setupEvents();
        this.startAutoplay();
        this.createIndicators();
        this.updateCarousel();
        this.enableSwipe();
        console.log(`✅ Carrossel carregado com ${this.items.length} itens`);
    }
    renderSlides() {
        this.items.forEach(item => {
            const slide = document.createElement('div');
            slide.className = 'carousel-item';
            slide.innerHTML = `
                <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.src='https://placehold.co/1200x600?text=Imagem+Indisponível'">
                <div class="carousel-overlay">
                    <div class="journalist">Jornalista - ${item.journalist}</div>
                    <a href="${item.link}">
                        <h2>${item.title}</h2>
                        <p>${item.summary}</p>
                    </a>
                </div>
            `;
            this.track.appendChild(slide);
        });
    }
    setupEvents() {
        const prev = document.querySelector('.carousel-btn.prev');
        const next = document.querySelector('.carousel-btn.next');
        if (prev && next) {
            prev.addEventListener('click', () => { this.prev(); this.resetAutoplay(); });
            next.addEventListener('click', () => { this.next(); this.resetAutoplay(); });
            const viewport = document.querySelector('.carousel-viewport');
            if (viewport) {
                viewport.addEventListener('mouseenter', () => this.stopAutoplay());
                viewport.addEventListener('mouseleave', () => this.startAutoplay());
            }
        }
    }
    updateCarousel() {
        this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        this.updateIndicators();
    }
    next() { this.currentIndex = (this.currentIndex + 1) % this.items.length; this.updateCarousel(); }
    prev() { this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length; this.updateCarousel(); }
    startAutoplay() { if (this.autoInterval) clearInterval(this.autoInterval); this.autoInterval = setInterval(() => this.next(), 5000); }
    stopAutoplay() { if (this.autoInterval) clearInterval(this.autoInterval); }
    resetAutoplay() { this.stopAutoplay(); this.startAutoplay(); }
    createIndicators() {
        const container = document.querySelector('.carousel-indicators');
        if (!container) return;
        container.innerHTML = '';
        this.items.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('indicator');
            dot.addEventListener('click', () => { this.currentIndex = i; this.updateCarousel(); this.resetAutoplay(); });
            container.appendChild(dot);
        });
        this.dots = document.querySelectorAll('.indicator');
    }
    updateIndicators() { this.dots?.forEach((dot, i) => dot.classList.toggle('active', i === this.currentIndex)); }
    enableSwipe() {
        let startX = 0;
        const viewport = document.querySelector('.carousel-viewport');
        if (!viewport) return;
        viewport.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; this.stopAutoplay(); });
        viewport.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = endX - startX;
            if (Math.abs(diff) > 50) diff > 0 ? this.prev() : this.next();
            this.resetAutoplay();
        });
    }
}

// ========== FUNÇÃO PARA CRIAR A GRADE DE NOTÍCIAS ==========
function buildNewsGrid() {
    const grid = document.getElementById('newsGrid');
    if (!grid) {
        console.warn('Elemento #newsGrid não encontrado');
        return;
    }
    grid.innerHTML = '';
    newsGridItems.forEach(item => {
        const card = document.createElement('article');
        card.className = 'news-card';
        card.innerHTML = `
            <a href="${item.link}">
                <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="this.src='https://placehold.co/600x400?text=Sem+Imagem'">
                <div class="card-content">
                    <h4>${item.title}</h4>
                    <p class="summary">${item.summary}</p>
                    <p class="journalist">Jornalista - ${item.journalist}</p>
                </div>
            </a>
        `;
        grid.appendChild(card);
    });
    console.log(`✅ Grade de notícias carregada com ${newsGridItems.length} cards`);
}

// ========== DROPDOWN RESPONSIVO (MOBILE) ==========
function initDropdowns() {
    if (window.innerWidth > 768) return;
    const dropdownToggles = document.querySelectorAll('.dropdown > a');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const parentLi = toggle.parentElement;
            const menu = parentLi.querySelector('.dropdown-menu');
            if (!menu) return;
            if (menu.style.display === 'block') {
                menu.style.display = 'none';
            } else {
                document.querySelectorAll('.dropdown-menu').forEach(m => m.style.display = 'none');
                menu.style.display = 'block';
            }
        });
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu').forEach(m => m.style.display = 'none');
        }
    });
}

// ========== DESTAQUE DO MENU ATIVO (QUADRADINHO LARANJA) ==========
function setActiveMenuItem() {
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage || currentPage === '') currentPage = 'index.html';
    const menuLinks = document.querySelectorAll('.main-nav .nav-list a');
    menuLinks.forEach(link => {
        link.classList.remove('active');
        let linkHref = link.getAttribute('href');
        if (!linkHref) return;
        if (currentPage === 'index.html') {
            if (linkHref === '../index.html' || linkHref === 'index.html' || linkHref === '../' || linkHref === './') {
                link.classList.add('active');
            }
        } else if (linkHref === currentPage || linkHref.includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', () => {
    // Carrossel
    const track = document.querySelector('.carousel-track');
    if (track && carouselItems.length) {
        new ModernCarousel(track, carouselItems);
    } else {
        console.warn('Carrossel não iniciado: track não encontrado ou items vazio');
    }
    // Grade de notícias
    buildNewsGrid();
    // Dropdowns e menu ativo
    initDropdowns();
    setActiveMenuItem();
});
