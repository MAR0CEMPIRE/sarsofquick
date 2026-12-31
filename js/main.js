
// 1. BASE DE DATOS DE LA CARTA 
const CARTA_DB = {
  picoteo: {
    tipo: 'grid',
    items: [
      {
        nombre: 'Pollo Malote',
        desc: 'Tiras de pollo crujientes, brutales, acompañadas de nuestra salsa taco.<br>El pecado empieza con el primer bocado.',
        precio: 7.90,
        img: 'imagenes/picoteo/pollo_malote.jpeg',
        fallback: '🍟'
      },
      {
        nombre: 'Chicken Bomb',
        desc: 'Crujientes y jugosos bocaditos, empanados al estilo sureño y con un toque de picante suave.',
        precio: 6.00,
        img: 'imagenes/picoteo/chicken_bomb.jpg',
        fallback: '🍟'
      },
      {
        nombre: 'Patatas Sarsof',
        desc: 'Cuidado que enganchan.<br>Para los que sabrán que el secreto está en el crujido.',
        precio: 5.00,
        img: 'imagenes/picoteo/patatas_sarsof.png',
        fallback: '🍟'
      },
      {
        nombre: 'Patatas Bravas',
        desc: 'Doradas y crujientes, acompañadas de nuestra salsa brava que te hará rebañar el plato.',
        precio: 5.00,
        img: 'imagenes/picoteo/patatas_bravas.png',
        fallback: '🍟'
      },
      {
        nombre: 'Alitas de Pollo Marinadas',
        desc: 'Jugosas, acompañadas con patatas fritas crujientes y nuestra exquisita salsa alioli.',
        precio: 7.90,
        img: 'imagenes/picoteo/alitas_pollo.png',
        fallback: '🍟'
      },
      {
        nombre: 'Racion de Patatas',
        desc: 'Deliciosas patatas fritas en su punto exacto, doradas por fuera y tiernas por dentro.',
        precio: 3.00,
        img: 'imagenes/picoteo/patatas.jpeg',
        fallback: '🍟'
      },
      {
        nombre: 'Calamares Especiales',
        desc: 'Tiernos aros de calamar con un rebozado extracrocante, doradoy y acompañados de nuestra suave salsa alioli. ¡Un clásico irresistible para picar!',
        precio: 7.90,
        img: 'imagenes/picoteo/calamares.jpeg',
        fallback: '🍟'
      },
      {
        nombre: 'Surtido Sarsof',
        desc: '(Alitas, chili cheese bites, palitos de mozzarella, patatas sarsof) Una mezcla de sabores que te explota la boca.<br>El combo que lo tiene todo.',
        precio: 8.90,
        img: 'imagenes/picoteo/surtido_sarsof.png',
        fallback: '🍟'
      },
      {
        nombre: 'Chili Cheese Bites',
        desc: 'Crujientes bocaditos rellenos de queso fundido y jalapeños, con un irresistible toque picante.',
        precio: 6.50,
        img: 'imagenes/picoteo/chilly_cheese.png',
        fallback: '🍟'
      },
      {
        nombre: 'Nuggets (8 unidades)',
        desc: 'Bocados de pollo tierno con un rebozado dorado y crujiente, perfectos para picar y compartir.',
        precio: 5.00,
        img: 'imagenes/picoteo/nuggets.png',
        fallback: '🍟'
      }
    ]
  },

  bocadillos: {
    tipo: 'grid',
    nota: 'Hazlo menú: bocadillo + patatas (8,90€) o menú completo con bebida (10,50€). Calamardo: 10,50€ con patatas / 12,00€ completo.',
    items: [
      {
        nombre: 'Corral',
        desc: 'Pechuga de pollo a la plancha, lechuga, cebolla caramelizada, tomate y salsa alioli.',
        precio: 7.20,
        img: 'imagenes/bocadillos/corral.jpeg',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'King',
        desc: 'La obra maestra de la casa. Tiernos dados de pechuga marinada hechos a la plancha, acompañados de tomate y cebolla caramelizados al fuego, con el toque fresco de las aceitunas verdes en rodajas. Todo fundido bajo un manto de queso y nuestra irresistible salsa cheddar cremosa en pan crujiente recién tostado.',
        precio: 7.20,
        img: 'imagenes/bocadillos/king.jpeg',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'El Campero Pro',
        desc: 'La obra maestra de la casa. Tiernos dados de pechuga marinada hechos a la plancha, acompañados de tomate y cebolla caramelizados al fuego, con el toque fresco de las aceitunas verdes en rodajas. Todo fundido bajo un manto de queso y nuestra irresistible salsa cheddar cremosa en pan crujiente recién tostado.',
        precio: 7.20,
        img: 'imagenes/bocadillos/campero.jpeg',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Chaplin',
        desc: 'Carne burger 100% vacuno, lechuga, tomate, cebolla caramelizada, queso y salsa barbacoa.',
        precio: 7.50,
        img: 'imagenes/bocadillos/chaplin.jpeg',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Calamardo',
        desc: 'Calamares especiales, alioli y salsa diablo.',
        precio: 8.20,
        img: 'imagenes/bocadillos/calamardo.jpeg',
        fallback: '🦑',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      },
      {
        nombre: 'Sarsof',
        desc: 'Pechuga de pollo marinada, cebolla a la plancha, repollo fresco, lombarda, tomate, queso y salsa samurái.',
        precio: 7.20,
        img: 'imagenes/bocadillos/sarsof.jpeg',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Vegetal',
        desc: 'Lechuga, huevo, atún, tomate, maíz, repollo, lombarda y fiambre de pavo.',
        precio: 6.90,
        img: 'imagenes/bocadillos/vegetal.jpeg',
        fallback: '🥬',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Brooklyn',
        desc: 'Queso, fiambre de pavo, pechuga de pollo a la plancha, patatas fritas y pimiento verde.',
        precio: 7.20,
        img: 'imagenes/bocadillos/brooklyn.png',
        fallback: '🥪',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Crispy Chicken',
        desc: 'Pollo crujiente, maíz, lechuga, repollo, tomate, lombarda, salsa cheddar y cebolla crunchy.',
        precio: 7.20,
        img: 'imagenes/bocadillos/crispy_chicken.jpeg',
        fallback: '🍗',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      }
    ]
  },

  hamburguesas: {
    tipo: 'grid',
    items: [
      {
        nombre: 'Veggie',
        desc: 'Hamburguesa 100% vegetal, cebolla, tomate, lechuga y pepinillo.',
        precio: 9.90,
        img: 'imagenes/hamburguesas/veggie.jpeg',
        fallback: '🌱',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      },
      {
        nombre: 'La Torre Sarsof',
        desc: 'Hamburguesa 100% vegetal, cebolla, tomate, lechuga y pepinillo.',
        precio: 9.90,
        img: 'imagenes/hamburguesas/veggie.jpeg',
        fallback: '🌱',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      },
      {
        nombre: 'Clásica',
        desc: 'Carne 100% ternera, queso, huevo frito, cebolla caramelizada, tomate, lechuga, pepinillo y salsa cheddar.',
        precio: 8.90,
        img: 'imagenes/hamburguesas/clasica.jpeg',
        fallback: '🍔',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      },
      {
        nombre: 'Mediterránea',
        desc: 'Hamburguesa de calamar, huevo, queso, cebolla, tomate, lechuga, pepinillo y salsa alioli.',
        precio: 8.40,
        img: 'imagenes/hamburguesas/mediterranea.jpeg',
        fallback: '🦑',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      },
      {
        nombre: 'Crunchy Chicken',
        desc: 'Carne de pollo crujiente, queso, huevo, cebolla crunchy, tomate, lechuga, pepinillo y salsa cheddar.',
        precio: 8.40,
        img: 'imagenes/hamburguesas/crunchy_chicken.jpeg',
        fallback: '🍗',
        chips: [{ label: '+ Patatas', price: 10.50 }, { label: 'Menú completo', price: 12.00 }]
      }
    ]
  },

  platos: {
    tipo: 'grid',
    items: [
      {
        nombre: 'Pollo Estilo Griego',
        desc: 'Ensalada, patatas fritas, huevo frito y salsa yogur.',
        precio: 10.50,
        img: 'imagenes/platos/griego.jpeg',
        fallback: '🍽️'
      },
      {
        nombre: 'Brochetas de Pollo',
        desc: 'Ensalada, patatas fritas, huevo frito y salsa yogur.',
        precio: 10.50,
        img: 'imagenes/platos/brochetas.jpeg',
        fallback: '🍽️'
      },
      {
        nombre: 'Calamares',
        desc: 'Ensalada, patatas fritas, huevo frito y salsa alioli.',
        precio: 10.50,
        img: 'imagenes/platos/calamares.jpeg',
        fallback: '🍽️'
      },
      {
        nombre: 'Crunchy Chicken',
        desc: 'Ensalada, patatas fritas, huevo frito, queso y salsa cóctel.',
        precio: 10.50,
        img: 'imagenes/platos/crunchy.jpeg',
        fallback: '🍗'
      },
      {
        nombre: 'Carne burger',
        desc: 'Ensalada, queso, huevo frito, patatas fritas y salsa barbacoa.',
        precio: 10.50,
        img: 'imagenes/platos/burger.jpeg',
        fallback: '🍔'
      },
      {
        nombre: 'Pollo a la plancha',
        desc: 'Ensalada, patatas fritas, huevo frito, queso y salsa alioli.',
        precio: 10.50,
        img: 'imagenes/platos/plancha.jpeg',
        fallback: '🍽️'
      }
    ]
  },

  tacos: {
    tipo: 'grid',
    items: [
      {
        nombre: 'El Crujido Galo',
        desc: 'Taco francés con patatas fritas y salsa de queso.',
        precio: 7.20,
        img: 'imagenes/tacos/crujido_galo.jpeg',
        fallback: '🌮',
        chips: [{ label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'El Smash',
        desc: 'Taco francés con carne smash, patatas fritas y salsa de queso.',
        precio: 7.20,
        img: 'imagenes/tacos/el_smash.png',
        fallback: '🌮',
        chips: [{ label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'El Mixt Smash',
        desc: 'Taco francés mixto smash con patatas fritas y salsa de queso.',
        precio: 7.50,
        img: 'imagenes/tacos/mixto.jpeg',
        fallback: '🌮',
        chips: [{ label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'The Cordon Monster',
        desc: 'Taco francés cordon bleu con patatas fritas y salsa de queso.',
        precio: 7.20,
        img: 'imagenes/tacos/cordonbleu.jpeg',
        fallback: '🌮',
        chips: [{ label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'El Suprem',
        desc: 'Taco francés supremo con patatas fritas y salsa de queso.',
        precio: 7.20,
        img: 'imagenes/tacos/suprem.jpeg',
        fallback: '🌮',
        chips: [{ label: 'Menú completo', price: 10.50 }]
      }
    ]
  },

  wraps: {
    tipo: 'grid',
    nota: 'Hazlo menú: wrap + patatas (8,90€) o menú completo con bebida (10,50€).',
    items: [
      {
        nombre: 'Vegetal',
        desc: 'Lechuga, tomate, lombarda, aceituna, repollo fresco, fiambre de pavo, cebolla, atún, mayonesa y huevo.',
        precio: 6.90,
        img: 'imagenes/wraps/vegetal.jpeg',
        fallback: '🌯',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Calamar',
        desc: 'Lechuga, tomate, lombarda, aceituna, repollo fresco, fiambre de pavo, cebolla, atún, mayonesa y huevo.',
        precio: 6.90,
        img: 'imagenes/wraps/calamar.jpeg',
        fallback: '🌯',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Carne',
        desc: 'Carne picada, queso, lechuga, repollo fresco, lombarda, cebolla, maíz, aceituna, salsa cheddar y mostaza suave.',
        precio: 7.50,
        img: 'imagenes/wraps/carne.jpeg',
        fallback: '🌯',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Crunchy Chicken',
        desc: 'Pechuga de pollo crujiente, queso, lechuga, aceituna, repollo fresco, lombarda, cebolla, salsa cheddar, samurái y maíz.',
        precio: 7.20,
        img: 'imagenes/wraps/crunchy.jpeg',
        fallback: 'BURRITO',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Griego',
        desc: 'Pollo estilo griego, fiambre de pavo, lechuga, lombarda, maíz, aceituna, cebolla, salsa cheddar y salsa de yogur.',
        precio: 7.20,
        img: 'imagenes/wraps/griego.jpeg',
        fallback: '🌯',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      },
      {
        nombre: 'Sarsof',
        desc: 'Pechuga de pollo marinada, lechuga, lombarda, maíz, aceituna, cebolla y salsa Sarsof.',
        precio: 7.20,
        img: 'imagenes/wraps/sarsof.jpeg',
        fallback: '🌯',
        chips: [{ label: '+ Patatas', price: 8.90 }, { label: 'Menú completo', price: 10.50 }]
      }
    ]
  },

  infantil: {
    tipo: 'grid',
    items: [
      {
        nombre: 'Alitas de pollo',
        desc: 'Alitas de pollo, patatas fritas, zumo o agua.',
        precio: 6.50,
        img: 'imagenes/infantil_alitas.jpg',
        fallback: '🍗'
      },
      {
        nombre: 'Hamburguesa',
        desc: 'Hamburguesa crunchy chicken o carne, patatas fritas, zumo o agua.',
        precio: 6.50,
        img: 'imagenes/infantil_hamburguesa.jpg',
        fallback: '🍔'
      },
      {
        nombre: 'Nuggets',
        desc: 'Nuggets, patatas fritas, zumo o agua.',
        precio: 6.50,
        img: 'imagenes/infantil_nuggets.jpg',
        fallback: '🍗'
      }
    ]
  },

  extras: {
    tipo: 'list',
    items: [
      { nombre: 'Queso', precio: 0.50 },
      { nombre: 'Fiambre de pavo', precio: 0.50 },
      { nombre: 'Salsa cheddar', precio: 0.50 },
      { nombre: 'Huevo', precio: 0.70 },
      { nombre: 'Atún', precio: 0.70 }
    ]
  },

  bebidas: {
    tipo: 'list',
    items: [
      { nombre: 'Agua', precio: 1.10 },
      { nombre: 'Aquarius', precio: 2.00 },
      { nombre: 'Kas', precio: 1.50 },
      { nombre: 'Coca-Cola', precio: 1.50 },
      { nombre: 'Tónica', precio: 2.00 },
      { nombre: 'Sprite', precio: 1.50 },
      { nombre: 'Zumo', precio: 1.80 }
    ]
  }
};

// Formatea números como 6.5 -> "6,50€"
const formatPrice = (num) => num.toFixed(2).replace('.', ',') + '€';

// 2. RENDERIZAR LA CARTA DESDE LA BASE DE DATOS

function renderizarCarta() {
  Object.entries(CARTA_DB).forEach(([categoria, data]) => {
    const panel = document.getElementById(`panel-${categoria}`);
    if (!panel) return;

    if (data.tipo === 'list') {
      panel.innerHTML = `
        <div class="menu-list">
          ${data.items.map(item => `
            <div class="menu-list-row">
              <b>${item.nombre}</b>
              <span class="menu-list-price">${formatPrice(item.precio)}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      const notaHTML = data.nota ? `<div class="menu-note">${data.nota}</div>` : '';
      const gridHTML = data.items.map(item => {
        const chipsHTML = item.chips && item.chips.length > 0
          ? `<div class="menu-item-chips">
              ${item.chips.map(chip => `
                <button type="button" class="menu-item-chip" data-price="${chip.price.toFixed(2)}">${chip.label}</button>
              `).join('')}
             </div>`
          : '';

        return `
          <div class="menu-item">
            <div class="menu-item-photo">
              <img src="${item.img}" alt="${item.nombre}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
              <span class="menu-item-photo-fallback">${item.fallback}</span>
              <div class="menu-item-price" data-base="${item.precio.toFixed(2)}">${formatPrice(item.precio)}</div>
            </div>
            <div class="menu-item-body">
              <div class="menu-item-header"><span class="menu-item-name">${item.nombre}</span></div>
              <p class="menu-item-desc">${item.desc}</p>
              ${chipsHTML}
            </div>
          </div>
        `;
      }).join('');

      panel.innerHTML = `${notaHTML}<div class="menu-item-grid">${gridHTML}</div>`;
    }
  });
}

renderizarCarta();

// 3. INTERACCIONES (Menú móvil, pestañas, horario, chips y año)

// Menú móvil
const menuToggleBtn = document.getElementById('menuToggleBtn');
const mainNav = document.getElementById('mainNav');

if (menuToggleBtn && mainNav) {
  menuToggleBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggleBtn.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Pestañas de la carta
const menuTabs = document.querySelectorAll('.menu-tab');
menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('is-active'));
    const targetPanel = document.getElementById('panel-' + tab.dataset.tab);
    if (targetPanel) targetPanel.classList.add('is-active');
  });
});

// Estado "Abierto ahora / Cerrado", según el horario real
function updateStatus() {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const t = (h, m) => h * 60 + m;
  let open = false;

  if (day === 1) {
    open = false;
  } else if (day === 2 || day === 3 || day === 4) {
    open = (mins >= t(13, 0) && mins <= t(16, 30)) || (mins >= t(20, 0) && mins <= t(23, 0));
  } else {
    open = (mins >= t(13, 0) && mins <= t(16, 30)) || (mins >= t(20, 0) && mins <= t(23, 30));
  }

  const pill = document.getElementById('statusPill');
  const text = document.getElementById('statusText');

  if (pill && text) {
    if (open) {
      pill.classList.remove('is-closed');
      text.textContent = 'Abierto ahora';
    } else {
      pill.classList.add('is-closed');
      text.textContent = 'Cerrado ahora mismo';
    }
  }
}

updateStatus();
setInterval(updateStatus, 60000);

// Chips de menú (cambian al precio cerrado de menú o vuelven al precio base)
document.addEventListener('click', (e) => {
  const chip = e.target.closest('.menu-item-chip');
  if (!chip) return;

  const item = chip.closest('.menu-item');
  const priceEl = item.querySelector('.menu-item-price');
  const basePrice = parseFloat(priceEl.dataset.base);
  const wasSelected = chip.classList.contains('is-selected');

  item.querySelectorAll('.menu-item-chip').forEach(c => c.classList.remove('is-selected'));

  if (wasSelected) {
    priceEl.textContent = formatPrice(basePrice);
  } else {
    chip.classList.add('is-selected');
    const menuPrice = parseFloat(chip.dataset.price);
    priceEl.textContent = formatPrice(menuPrice);
  }
});

// Actualiza dinámicamente el año en el footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();