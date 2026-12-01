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
	{ q: "Quando é?", a: "Sábado, 12/12, às 10h (horário de Brasília)." },
	{ q: "Como assisto?", a: "Online e ao vivo.", pending: true },
	{
		q: "E se não for para mim?",
		a: "A garantia cobre: não identificou um ponto cego, devolvemos 100%.",
	},
	{ q: "Pagamento", a: "Cartão, Pix e outras modalidades." },
];

/** Dobra 6 — A decisão e as dúvidas */
export default function DecisionFaqSection({
	checkoutUrl,
}: {
	checkoutUrl: string;
}) {
	return (
		<DarkSection id="a-decisao" labelledBy="a-decisao-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<div className="mx-auto max-w-[820px] text-center">
					<h2
						id="a-decisao-titulo"
						className={`${SERIF} m-0 text-[28px] font-bold leading-[1.25] text-white md:text-[36px]`}
					>
						Você pode continuar sendo quem resolve tudo e nunca fica com nada.{" "}
						<span className="text-[#C0964B]">
							Ou pode passar um dia descobrindo por que isso acontece.
						</span>
					</h2>

					<p
						className={`${SERIF} mt-[22px] text-[22px] italic leading-[1.3] text-[#E5E1D1] md:text-[26px]`}
					>
						Você não foi mais longe porque você não pode. Ainda.
					</p>
				</div>

				<div className="mx-auto mt-[72px] grid max-w-[1100px] gap-[28px] border-t border-[#C0964B]/25 pt-[56px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[72px]">
					<h3
						className={`${SERIF} m-0 text-[30px] font-bold leading-[1.15] text-[#E5E1D1] md:text-[36px]`}
					>
						Dúvidas
					</h3>
					<div>
						<FaqList items={FAQ} />
						<div className="mt-[36px]">
							<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
						</div>
					</div>
				</div>
			</Container>
		</DarkSection>
	);
}
