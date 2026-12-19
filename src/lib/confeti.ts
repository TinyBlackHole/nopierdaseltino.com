// Genera piezas de confeti con posiciones "aleatorias" pero estables (misma semilla = mismo resultado),
// para que el HTML generado no cambie en cada build.

export type Pieza = {
	x: number;
	y: number;
	tam: number;
	color: string;
	forma: 'circulo' | 'tira' | 'estrella';
	rot: number;
	retraso: number;
	duracion: number;
};

export function confeti(cantidad: number, colores: string[], semilla = 7): Pieza[] {
	let s = semilla;
	const azar = () => {
		s = (s * 16807) % 2147483647;
		return (s - 1) / 2147483646;
	};
	const formas: Pieza['forma'][] = ['circulo', 'circulo', 'tira', 'estrella'];
	return Array.from({ length: cantidad }, () => ({
		x: azar() * 100,
		y: azar() * 100,
		tam: 6 + azar() * 14,
		color: colores[Math.floor(azar() * colores.length)],
		forma: formas[Math.floor(azar() * formas.length)],
		rot: Math.round(azar() * 360),
		retraso: -azar() * 8,
		duracion: 6 + azar() * 6,
	}));
}
