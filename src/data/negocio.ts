// Datos del negocio: teléfono, precios, textos y fotos de la página.
// Las imágenes viven en src/assets/imagenes/ (Astro las optimiza al construir el sitio):
//   marca/      logo
//   galeria/    fotos de piñatas que aparecen en la galería
//   productos/  fotos de extras como el palo piñatero

import logo from '../assets/imagenes/marca/logo.png';
import pinataNumero1Abejita from '../assets/imagenes/galeria/pinata-numero-1-abejita.jpg';
import pinataNumero4Superheroe from '../assets/imagenes/galeria/pinata-numero-4-superheroe.jpg';
import pinataCaricaturaPersonalizada from '../assets/imagenes/galeria/pinata-caricatura-personalizada.jpg';
import pinataNumero6Pastel from '../assets/imagenes/galeria/pinata-numero-6-pastel.jpg';
import pinataAutoCarreras3d from '../assets/imagenes/galeria/pinata-auto-carreras-3d.jpg';
import pinataMuelaConMono from '../assets/imagenes/galeria/pinata-muela-con-mono.jpg';
import pinataNumero1Personaje from '../assets/imagenes/galeria/pinata-numero-1-personaje.jpg';
import pinataNumero2Tematica from '../assets/imagenes/galeria/pinata-numero-2-tematica.jpg';
import pinataPayasitoExplorador from '../assets/imagenes/galeria/pinata-payasito-explorador.jpg';
import pinataNumero3Vaquerita from '../assets/imagenes/galeria/pinata-numero-3-vaquerita.jpg';
import pinataCaricaturaConMascota from '../assets/imagenes/galeria/pinata-caricatura-con-mascota.jpg';
import pinataNumero2DosPersonajes from '../assets/imagenes/galeria/pinata-numero-2-dos-personajes.jpg';
import pinataLlantaCumpleanos from '../assets/imagenes/galeria/pinata-llanta-cumpleanos.jpg';
import pinataEsferaRojaBlanca from '../assets/imagenes/galeria/pinata-esfera-roja-blanca.jpg';
import pinataLlantaCarreras from '../assets/imagenes/galeria/pinata-llanta-carreras.jpg';
import paloPinateroNumero3 from '../assets/imagenes/productos/palo-pinatero-numero-3.jpg';

const mensajeWhatsApp = '¡Hola! Vi su página web y quiero cotizar una piñata 🎉';

export const negocio = {
	nombre: 'No Pierdas El Tino',
	giro: 'Piñatas personalizadas',
	ciudad: 'Cancún, Quintana Roo',
	descripcion:
		'¿Estás en busca de una piñata personalizada para algún evento especial? ¿Buscas una bonita y divertida? Danos la oportunidad de brindártela.',
	telefono: '998 137 6781',
	telefonoLink: 'tel:+529981376781',
	whatsapp: `https://wa.me/529981376781?text=${encodeURIComponent(mensajeWhatsApp)}`,
	facebook: 'https://www.facebook.com/profile.php?id=61595333852247',
	anticipacionDias: 3,
	logo,
};

export const precios = [
	{ nombre: 'Mini', medida: '25 cm', cm: 25, precio: 100 },
	{ nombre: 'Mediana', medida: '50–60 cm', cm: 60, precio: 350 },
	{ nombre: 'Grande', medida: '70–80 cm', cm: 80, precio: 400 },
	{ nombre: 'Gigante', medida: '90 cm', cm: 90, precio: 550 },
];

export const factoresPrecio = [
	'Diseño personalizado complejo',
	'Relieves y detalles en 3D',
	`Pedidos con menos de ${negocio.anticipacionDias} días de anticipación`,
];

export const extra = {
	nombre: 'Palo piñatero personalizado',
	medida: '80 cm',
	precio: 'Se cotiza al momento',
	foto: paloPinateroNumero3,
	alt: 'Palo piñatero con flecos rojos y blancos y un número 3 con estampado de vaca',
};

export const servicios = [
	{ titulo: 'Números', texto: 'Para celebrar cada año con el tema favorito del festejado.', emoji: '🔢' },
	{ titulo: 'Personajes', texto: 'Sus favoritos de la tele, el cine o los videojuegos.', emoji: '🦸' },
	{ titulo: 'Caricaturas', texto: 'Con la cara del festejado, a partir de una foto.', emoji: '😄' },
	{ titulo: 'Temáticas', texto: 'Carros, animales, frutas… lo que te imagines.', emoji: '🏎️' },
	{ titulo: 'Nombre y relieve', texto: 'Detalles en 3D y el nombre de quien cumple.', emoji: '✨' },
	{ titulo: 'Palo piñatero', texto: 'Personalizado, de 80 cm, a juego con tu piñata.', emoji: '🪅' },
];

export const pasos = [
	{ titulo: 'Cuéntanos tu idea', texto: 'Mándanos el personaje, número, foto o tema que tienes en mente.' },
	{ titulo: 'Elige el tamaño', texto: 'Desde una mini de 25 cm hasta una gigante de 90 cm.' },
	{ titulo: 'Cotiza y aparta', texto: `Te confirmamos precio y fecha. Pide con ${negocio.anticipacionDias} días o más de anticipación.` },
	{ titulo: '¡A romperla!', texto: 'Tu piñata queda lista para la fiesta. Solo falta no perder el tino.' },
];

// Las primeras `galeriaVisible` fotos se ven siempre; el resto aparece con el botón "Ver más piñatas".
export const galeriaVisible = 9;

export const galeria = [
	{ foto: pinataNumero1Abejita, titulo: 'Número 1 de abejita', detalle: 'Con nombre personalizado', alt: 'Piñata rosa en forma de número 1 con una abejita sonriente y un nombre en banderines' },
	{ foto: pinataNumero4Superheroe, titulo: 'Número 4 de superhéroe', detalle: 'Con nombre y relieve', alt: 'Piñata roja y azul en forma de número 4 con un superhéroe arácnido y un nombre' },
	{ foto: pinataCaricaturaPersonalizada, titulo: 'Caricatura personalizada', detalle: 'A partir de una foto', alt: 'Piñata de cuerpo completo con la cara de un hombre sonriente hecha a partir de una foto' },
	{ foto: pinataNumero6Pastel, titulo: 'Número 6 en tonos pastel', detalle: 'Con mariposas y nombre', alt: 'Piñata en forma de número 6 con franjas pastel, mariposas y un nombre' },
	{ foto: pinataAutoCarreras3d, titulo: 'Auto de carreras 3D', detalle: 'Con alerón y llantas', alt: 'Piñata 3D de un auto de Fórmula 1 rojo con llantas negras y alerón' },
	{ foto: pinataMuelaConMono, titulo: 'Muelita con moño', detalle: 'Pedido para consultorio dental', alt: 'Piñata blanca en forma de muela con ojos grandes, mejillas rosas y un moño rojo' },
	{ foto: pinataNumero1Personaje, titulo: 'Número 1 con personaje', detalle: 'Con nombre en banderines', alt: 'Piñata azul en forma de número 1 con un personaje infantil y un nombre en banderines de colores' },
	{ foto: pinataNumero2Tematica, titulo: 'Número 2 temático', detalle: 'Flores y personajes', alt: 'Piñata rosa en forma de número 2 decorada con flores, personajes de caricatura y un nombre' },
	{ foto: pinataPayasitoExplorador, titulo: 'Payasito explorador', detalle: 'Con su palo piñatero a juego', alt: 'Piñata de un payasito con sombrero de explorador junto a un palo piñatero decorado a juego' },
	{ foto: pinataNumero3Vaquerita, titulo: 'Número 3 de vaquerita', detalle: 'Con dos nombres', alt: 'Piñata número 3 con estampado de vaca, una vaquerita y dos nombres' },
	{ foto: pinataCaricaturaConMascota, titulo: 'Caricatura con mascota', detalle: '¡Golpea a Charly!', alt: 'Piñata de un doctor caricaturizado con bata blanca junto a su perro negro y el letrero Golpea a Charly' },
	{ foto: pinataNumero2DosPersonajes, titulo: 'Número 2 con dos personajes', detalle: 'Con dos nombres', alt: 'Piñata naranja en forma de número 2 con dos niñas caricaturizadas y dos nombres' },
	{ foto: pinataLlantaCumpleanos, titulo: 'Llanta de cumpleaños', detalle: 'Con el nombre del festejado', alt: 'Piñata redonda en forma de llanta negra con el texto Happy Birthday y un nombre' },
	{ foto: pinataEsferaRojaBlanca, titulo: 'Esfera roja y blanca', detalle: 'Clásica de videojuego', alt: 'Piñata redonda roja y blanca con una franja negra y un botón al centro' },
	{ foto: pinataLlantaCarreras, titulo: 'Llanta de carreras', detalle: 'Número 1 en llamas', alt: 'Piñata redonda en forma de llanta negra con un número 1 rojo en llamas' },
];

export const formatoPrecio = (n: number) => `$${n.toLocaleString('es-MX')}`;
