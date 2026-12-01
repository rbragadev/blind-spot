"use client";

import {
	Container,
	CtaButton,
	DarkSection,
	SERIF,
	TestimonialsGallery,
} from "../ui";
import { TESTIMONIAL_IMAGES } from "../config/testimonials-config";

/** Dobra 3 — Se melhorar, estraga */
export default function IfItImprovesSection({
	checkoutUrl,
}: {
	checkoutUrl: string;
}) {
	return (
		<DarkSection id="se-melhorar-estraga" labelledBy="se-melhorar-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<div className="grid gap-[40px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[72px]">
					<div className="max-w-[600px]">
						<h2
							id="se-melhorar-titulo"
							className={`${SERIF} m-0 text-[30px] font-bold leading-[1.15] text-[#E5E1D1] md:text-[38px]`}
						>
							Você já ouviu “se melhorar, estraga”?{" "}
							<span className="italic text-[#C0964B]">É uma frase sincera.</span>
						</h2>

						<p className="mt-[24px] text-[17px] leading-[1.55] text-white md:text-[18px]">
							Para muita gente, ter mais significa ter que socorrer mais. Se
							alguém fica doente, se alguém bate o carro, se alguém se endivida,
							é você quem resolve. Seu dinheiro nunca é só seu.
						</p>

						<p className="mt-[18px] text-[18px] font-bold leading-[1.45] text-[#C0964B] md:text-[20px]">
							E a forma mais simples de não ter que carregar todo mundo é não
							ter.
						</p>

						<p className="mt-[18px] text-[17px] leading-[1.55] text-white md:text-[18px]">
							Você não sabe menos do que quem ganha mais. Você tem capacidade e
							tem disposição. Falta a terceira peça:{" "}
							<strong>
								permissão, a autorização inconsciente para ter, ser, fazer e ir.
							</strong>{" "}
							E ela é decidida nas suas relações.
						</p>
					</div>

					<div className="flex flex-col justify-center">
						<p
							className={`${SERIF} m-0 border-l-[3px] border-[#C0964B] pl-[22px] text-[28px] font-bold italic leading-[1.2] text-white md:text-[34px]`}
						>
							Toda demora nos seus resultados esconde uma espera nas suas
							relações.
						</p>

						<p className="mt-[28px] text-[17px] leading-[1.55] text-[#E5E1D1] md:text-[18px]">
							Isso não é sobre culpar sua família, nem sobre tirar alguém da sua
							vida. Toda relação saudável precisa de duas coisas:{" "}
							<strong className="text-white">vínculo forte e limite claro.</strong>
						</p>
					</div>
				</div>

				<div className="mt-[64px]">
					<TestimonialsGallery images={TESTIMONIAL_IMAGES} />
				</div>

				<div className="mt-[56px] flex justify-center md:mt-[72px]">
					<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
				</div>
			</Container>
		</DarkSection>
	);
}
