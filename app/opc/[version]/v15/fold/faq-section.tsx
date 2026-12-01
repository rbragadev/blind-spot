"use client";

import {
	Container,
	CtaButton,
	DarkSection,
	FaqList,
	SERIF,
	type FaqItem,
} from "../ui";

const FAQ: FaqItem[] = [
	{ q: "Como assisto?", a: "Online e ao vivo." },
	{
		q: "E se não for para mim?",
		a: "Você tem a garantia: não identificou um ponto cego, devolvemos 100%.",
	},
	{ q: "Pagamento", a: "Cartão, Pix e outras modalidades." },
];

/** Dobra 6 — Dúvidas rápidas */
export default function FaqSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<DarkSection id="duvidas" labelledBy="duvidas-titulo">
			<Container className="grid gap-[36px] py-[72px] md:py-[100px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[72px]">
				<div>
					<h2
						id="duvidas-titulo"
						className={`${SERIF} m-0 text-[32px] font-bold leading-[1.15] text-[#E5E1D1] md:text-[40px]`}
					>
						Dúvidas rápidas
					</h2>
					<div className="mt-[28px] hidden lg:block">
						<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
					</div>
				</div>

				<div>
					<FaqList items={FAQ} />
					<div className="mt-[36px] lg:hidden">
						<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
					</div>
				</div>
			</Container>
		</DarkSection>
	);
}
