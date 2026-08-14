// ========== MENU RESPONSIVO ==========
function menu() {
  const nav = document.querySelector('nav');
  nav.classList.toggle('active');
}

// Fechar menu ao clicar em um link
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('nav a');
  const nav = document.querySelector('nav');
  const hamb = document.querySelector('.hamb');

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      // Fechar menu em mobile
      if (window.innerWidth <= 768) {
        nav.classList.remove('active');
      }
    });
  });

  // Fechar menu ao clicar fora dele
  document.addEventListener('click', function(event) {
    const isClickInsideNav = nav && nav.contains(event.target);
    const isClickOnHamb = hamb && hamb.contains(event.target);

    if (!isClickInsideNav && !isClickOnHamb && nav && nav.classList.contains('active')) {
      if (window.innerWidth <= 768) {
        nav.classList.remove('active');
      }
    }
  });

  // Ajustar ao redimensionar a tela
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      nav.classList.remove('active');
    }
  });
});

// ========== DADOS DE BOXES ==========
const items = [
  ['BOX 000', 'Artesanato'],
  ['BOX 103', 'Bijuterias e acessórios'],
  ['BOX 112', 'Produtos regionais'],
  ['BOX 215', 'Decoração'],
  ['BOX 326', 'Moda'],
  ['BOX 418', 'Lembranças'],
  ['BOX 509', 'Palha'],
  ['BOX 612', 'Arte'],
  ['BOX 701', 'Couros'],
  ['BOX 704', 'Artesanato'],
  ['BOX 728', 'Decoração'],
  ['BOX 805', 'Rendas e crochê'],
  ['BOX 115', 'Tecidos e panos'],
  ['BOX 210', 'Cerâmica'],
  ['BOX 320', 'Calçados'],
  ['BOX 425', 'Jóias artesanais'],
  ['BOX 515', 'Cestaria'],
  ['BOX 620', 'Esculturas'],
  ['BOX 710', 'Comidas típicas'],
  ['BOX 800', 'Bebidas regionais'],
  ['BOX 150', 'Bolsas e malas'],
  ['BOX 250', 'Quadros e painéis'],
  ['BOX 350', 'Utensílios de barro'],
  ['BOX 450', 'Bonecas de pano'],
  ['BOX 550', 'Plantas e flores'],
  ['BOX 650', 'Perfumaria natural'],
  ['BOX 750', 'Livros e publicações'],
  ['BOX 850', 'Acessórios diversos']
];

// ========== RENDERIZAR CARDS ==========
function render(data = items) {
  const cards = document.getElementById('cards');
  if (!cards) return;

  const images = [
    '1516939884455-1445c8652f83',
    '1528698827591-e19ccd7bc23d',
    '1523779917675-b6ed3a42a561',
    '1547925414-aba57c2a84d0',
    '1535632066927-ab7c9ab60908',
    '1540932239986-92a2fef318da',
    '1565193566173-7a0ee3dbe261',
    '1578749494546-b1962d96c520',
    '1505740420928-5e560c06d30e',
    '1460661419201-fd4cecdf8a8b'
  ];

  cards.innerHTML = data
    .map((item, i) => {
      const boxId = item[0].toLowerCase().replace(/\s+/g, '-');
      const imageId = images[i % images.length];
      return `
        <a class="card" href="detalhes-${boxId}.html">
          <img 
            src="https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=600&q=80" 
            alt="${item[0]}"
            loading="lazy"
          >
          <h3>${item[0]}</h3>
          <p>${item[1]}</p>
        </a>
      `;
    })
    .join('');
}

// ========== FILTRO DE BUSCA ==========
function filter() {
  const query = document.getElementById('q');
  if (!query) return;

  const searchTerm = query.value.toLowerCase();
  const filtered = items.filter(item =>
    item.join(' ').toLowerCase().includes(searchTerm)
  );

  render(filtered);
}

// Renderizar cards na página de boxes
render();

// ========== FORM DE CONTATO ==========
function send(e) {
  e.preventDefault();

  const msgElement = document.getElementById('msg');
  if (!msgElement) return;

  msgElement.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
  msgElement.classList.add('show');

  // Limpar formulário
  const form = e.target;
  if (form) {
    form.reset();
  }

  // Esconder mensagem após 5 segundos
  setTimeout(() => {
    msgElement.classList.remove('show');
  }, 5000);
}

// ========== INICIALIZAR PÁGINA ==========
document.addEventListener('DOMContentLoaded', function() {
  // Marcar link ativo baseado na página atual
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('nav a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('on');
    }
  });
});
