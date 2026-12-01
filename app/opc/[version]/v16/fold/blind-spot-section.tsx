"use client";

import {
	Container,
	CtaButton,
	DarkSection,
	Eyebrow,
	SERIF,
	TestimonialsGallery,
} from "../ui";
import { TESTIMONIAL_IMAGES } from "../config/testimonials-config";

const FORMS = [
	{
		title: "O que você não vê.",
		text: "Uma relação ou uma lealdade que você nunca ligou ao seu dinheiro.",
	},
	{
		title: "O que você ignora.",
		text: "Os sinais estão ali, mas mexer dói.",
	},
	{
		title: "O que você esconde.",
		text: "A história que você conta pra não encarar: “é a fase”, “depois eu resolvo”.",
	},
];

/** Dobra 3 — O que é o ponto cego */
export default function BlindSpotSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<DarkSection id="o-que-e-o-ponto-cego" labelledBy="ponto-cego-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<Eyebrow>O que é o ponto cego</Eyebrow>
				<h2 id="ponto-cego-titulo" className="sr-only">
					O que é o ponto cego
				</h2>

				<div className="mt-[28px] grid gap-[18px] md:grid-cols-3 md:gap-[24px]">
					{FORMS.map((item) => (
						<article
							key={item.title}
							className="rounded-[6px] border border-[#C0964B]/35 bg-[#0B2F38]/70 p-[24px] md:p-[28px]"
						>
							<h3
								className={`${SERIF} m-0 text-[24px] font-bold italic leading-[1.15] text-[#C0964B] md:text-[26px]`}
							>
								{item.title}
							</h3>
							<p className="mt-[12px] text-[16px] leading-[1.5] text-[#E5E1D1] md:text-[17px]">
								{item.text}
							</p>
						</article>
					))}
				</div>

				<p className="mt-[40px] max-w-[760px] text-[18px] leading-[1.5] text-white md:text-[21px]">
					Ele costuma estar com seus pais, com quem você ama ou com alguém do
					seu passado. Você não precisa cortar ninguém.{" "}
					<strong className="text-[#C0964B]">
						Precisa enxergar, corrigir e se proteger dentro dessa relação.
					</strong>
				</p>

				<div className="mt-[56px]">
					<TestimonialsGallery images={TESTIMONIAL_IMAGES} />
				</div>

				<div className="mt-[56px] flex justify-center md:mt-[72px]">
					<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
				</div>
			</Container>
		</DarkSection>
	);
}
