"use client";

import {
	Container,
	CtaButton,
	DarkSection,
	NumberedList,
	SERIF,
	TestimonialsGallery,
} from "../ui";
import { TESTIMONIAL_IMAGES } from "../config/testimonials-config";

/** Dobra 3 — O que você leva */
export default function DeliverablesSection({
	checkoutUrl,
}: {
	checkoutUrl: string;
}) {
	return (
		<DarkSection id="o-que-voce-leva" labelledBy="o-que-voce-leva-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<h2
					id="o-que-voce-leva-titulo"
					className={`${SERIF} m-0 text-[30px] font-bold uppercase leading-[1.15] text-[#E5E1D1] md:text-[36px]`}
				>
					Em um dia, você vai:
				</h2>

				<div className="mt-[34px]">
					<NumberedList
						items={[
							"Descobrir qual relação está travando o seu dinheiro.",
							"Entender o padrão que te impede de crescer, se posicionar e dizer não.",
							"Sair com um plano para começar na segunda-feira, sem cortar ninguém da sua vida.",
						]}
					/>
				</div>

				<div className="mt-[48px] flex justify-center md:mt-[56px]">
					<CtaButton href={checkoutUrl}>Quero enxergar o meu ponto cego</CtaButton>
				</div>

				<div className="mt-[64px] md:mt-[88px]">
					<TestimonialsGallery images={TESTIMONIAL_IMAGES} />
				</div>
			</Container>
		</DarkSection>
	);
}
