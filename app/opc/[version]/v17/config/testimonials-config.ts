/**
 * Prints de depoimentos do evento (mesmos da página WordPress OPC V7),
 * copiados para /public/v15/depoimentos (pasta compartilhada v15–v17),
 * redimensionados para 409×920 (2× a altura exibida).
 */
export const TESTIMONIAL_IMAGES: readonly string[] = [31, 33, 34, 35, 36, 37, 38].map(
	(n) => `/v15/depoimentos/opc-${n}.webp`
);
