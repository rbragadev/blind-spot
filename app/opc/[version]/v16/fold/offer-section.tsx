"use client";

import {
	Container,
	OfferCard,
	PaperSection,
	SERIF,
	TestimonialsGallery,
} from "../ui";
import { TESTIMONIAL_IMAGES } from "../config/testimonials-config";

/** Dobra 7 — Oferta */
export default function OfferSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<PaperSection id="oferta" labelledBy="oferta-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<div className="text-center">
					<h2
						id="oferta-titulo"
						className={`${SERIF} m-0 text-[30px] font-bold uppercase leading-[1.15] md:text-[40px]`}
					>
						Garanta seu lugar n’O Ponto Cego
					</h2>
					<p className="mt-[12px] text-[15px] font-bold uppercase tracking-[0.14em] text-[#07242C]/75 md:text-[16px]">
						Sábado, 12/12, às 10h · online e ao vivo
					</p>
				</div>

				<OfferCard
					className="mx-auto mt-[40px] max-w-[560px]"
					checkoutUrl={checkoutUrl}
					items={[
						"8 horas de diagnóstico ao vivo com Ramon Galimberti",
						"Apostila com 8 Ferramentas de Desbloqueio Financeiro",
						"Suporte durante o evento",
					]}
				/>

				<div className="mt-[64px]">
					<TestimonialsGallery tone="paper" images={TESTIMONIAL_IMAGES} />
				</div>
			</Container>
		</PaperSection>
	);
}
