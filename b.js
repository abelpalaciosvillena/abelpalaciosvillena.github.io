// Para cambiar un título o quitar un video, edita estas listas.
const reels = [
  ['fiorella-cayo', 'Con Fiorella Cayo', 'Cámara de Comercio Exterior', 'educacion'],
  ['ingles', 'Programa integral de inglés', 'Cámara de Comercio Exterior', 'educacion'],
  ['excel-199', 'Programa de Excel', 'Cámara de Comercio Exterior', 'educacion'],
  ['ia-360', 'Inteligencia artificial 360°', 'Cámara de Comercio Exterior', 'educacion'],
  ['vitiligo', 'Vitíligo', 'Dra. Tagle', 'salud'],
  ['embarazo-40', 'Embarazo después de los 40', 'Dr. Coello', 'salud'],
  ['excel-guion-3', 'Excel: una confesión', 'Cámara de Comercio Exterior', 'educacion'],
  ['gotas-ojos', 'Las gotas en los ojos', 'Dra. Hurtado', 'salud'],
  ['halloween', 'Especial de Halloween', 'Cámara de Comercio Exterior', 'educacion'],
  ['tres-puntos', '3 puntos estratégicos', 'Dra. Pariona', 'salud'],
];

const videos = [
  ['lenovo', 'Lenovo Esports Series powered by Intel', 'Evento'],
  ['boda', 'Boda Katherine & Abraham', 'Boda'],
  ['ballet', 'Entre puntas y sueños', 'Tráiler'],
  ['limites', 'Más allá de los límites', 'Tráiler'],
  ['ruisenor', 'El Ruiseñor', 'Microdocumental'],
  ['feria', 'Feria gastronómica', 'Nota periodística'],
];

const fotos = [
  [11, 'Retrato de maternidad en un parque'],
  [3, 'DJ tocando en una fiesta'],
  [20, 'Pareja celebrando la revelación de género'],
  [13, 'Familia sentada en el césped con su perro en primer plano'],
  [2, 'Barman preparando un trago'],
  [8, 'Pareja en sesión de maternidad'],
  [18, 'Momento de confeti en una revelación de género'],
  [10, 'Familia con su perro en un jardín'],
  [4, 'Grupo de amigos en una fiesta nocturna'],
];

const puedeHover = matchMedia('(hover: hover)').matches;
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

function crearPieza([id, titulo, detalle, categoria]) {
  const pieza = document.createElement('article');
  pieza.className = 'pieza';
  if (categoria) pieza.dataset.categoria = categoria;

  const marco = document.createElement('div');
  marco.className = 'marco';
  const video = document.createElement('video');
  video.preload = 'none';
  video.playsInline = true;
  video.poster = `media/posters/${id}.jpg`;
  video.src = `media/videos/${id}.mp4`;
  video.setAttribute('aria-label', titulo);

  const activar = document.createElement('button');
  activar.type = 'button';
  activar.className = 'activar';
  activar.setAttribute('aria-label', `Reproducir con sonido: ${titulo}`);

  // Vista previa sin sonido al pasar el cursor.
  if (puedeHover && !sinMovimiento) {
    marco.addEventListener('mouseenter', () => {
      if (!activar.isConnected) return;
      video.muted = true;
      video.play().catch(() => {});
    });
    marco.addEventListener('mouseleave', () => {
      if (!activar.isConnected) return;
      video.pause();
      video.load();
    });
  }

  activar.addEventListener('click', () => {
    activar.remove();
    showreel.pause();
    document.querySelectorAll('.pieza video').forEach((otro) => { if (otro !== video) otro.pause(); });
    video.muted = false;
    video.controls = true;
    video.currentTime = 0;
    video.play().catch(() => {});
    video.focus();
  });
  // Si se reproduce con los controles, los demás se detienen.
  video.addEventListener('play', () => {
    if (video.muted) return;
    document.querySelectorAll('.pieza video').forEach((otro) => { if (otro !== video) otro.pause(); });
  });

  const texto = document.createElement('p');
  texto.textContent = titulo;
  const nota = document.createElement('span');
  nota.textContent = detalle;
  texto.append(nota);

  marco.append(video, activar);
  pieza.append(marco, texto);
  return pieza;
}

// Showreel: arranca solo, salvo que se pida menos movimiento.
const showreel = document.getElementById('showreel');
const pausa = document.getElementById('pausa');
showreel.muted = true;
showreel.addEventListener('play', () => { pausa.textContent = 'Pausar'; });
showreel.addEventListener('pause', () => { pausa.textContent = 'Reproducir'; });
pausa.addEventListener('click', () => (showreel.paused ? showreel.play() : showreel.pause()));
if (sinMovimiento) pausa.textContent = 'Reproducir';
else showreel.play().catch(() => { pausa.textContent = 'Reproducir'; });

document.getElementById('rejilla-reels').append(...reels.map(crearPieza));
document.getElementById('rejilla-videos').append(...videos.map(crearPieza));

const filtros = document.querySelectorAll('[data-filtro]');
filtros.forEach((boton) => {
  boton.addEventListener('click', () => {
    const elegido = boton.dataset.filtro;
    filtros.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
    document.querySelectorAll('#rejilla-reels .pieza').forEach((pieza) => {
      pieza.hidden = elegido !== 'todos' && pieza.dataset.categoria !== elegido;
      if (pieza.hidden) pieza.querySelector('video').pause();
    });
  });
});

const colores = document.querySelectorAll('[data-acento]');
colores.forEach((boton) => {
  boton.addEventListener('click', () => {
    document.documentElement.dataset.acento = boton.dataset.acento;
    colores.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
  });
});

const visor = document.getElementById('visor');
const grande = visor.querySelector('img');
let actual = 0;

function mostrar(indice) {
  actual = (indice + fotos.length) % fotos.length;
  const [numero, descripcion] = fotos[actual];
  grande.src = `media/fotos/foto-${numero}.jpg`;
  grande.alt = descripcion;
}

fotos.forEach(([numero, descripcion], indice) => {
  const boton = document.createElement('button');
  boton.type = 'button';
  const imagen = document.createElement('img');
  imagen.src = `media/fotos/foto-${numero}.jpg`;
  imagen.alt = descripcion;
  imagen.loading = 'lazy';
  boton.append(imagen);
  boton.addEventListener('click', () => {
    mostrar(indice);
    visor.showModal();
  });
  document.getElementById('galeria').append(boton);
});

visor.addEventListener('click', (evento) => {
  if (evento.target === visor || evento.target.hasAttribute('data-cerrar')) visor.close();
  else if (evento.target.dataset.paso) mostrar(actual + Number(evento.target.dataset.paso));
});
visor.addEventListener('keydown', (evento) => {
  if (evento.key === 'ArrowLeft') mostrar(actual - 1);
  if (evento.key === 'ArrowRight') mostrar(actual + 1);
});
