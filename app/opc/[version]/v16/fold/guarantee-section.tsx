"use client";

import {
	Container,
	CtaButton,
	DarkSection,
	GuaranteeBlock,
	SERIF,
	StoryQuote,
} from "../ui";

/** Dobra 8 — Garantia e fechamento */
export default function GuaranteeSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<DarkSection id="garantia" labelledBy="garantia-titulo">
			<h2 id="garantia-titulo" className="sr-only">
				Garantia Ponto Cego
			</h2>
			<Container className="grid items-center gap-[48px] py-[72px] md:py-[100px] lg:grid-cols-2 lg:gap-[72px]">
				<GuaranteeBlock tone="dark">
					<p className="m-0 text-[#E5E1D1]">
						Se, ao final do dia, você não identificar pelo menos um ponto cego
						na sua vida, devolvemos 100% do valor. Sem perguntas.
					</p>
				</GuaranteeBlock>

				<div>
					<StoryQuote tone="dark">
						<p className="m-0">
							Eu já fui um homem de mais de 30 anos que recebia dinheiro do pai
							pra pagar a gasolina. O problema não era capacidade. Era uma
							relação que eu não enxergava.
						</p>
					</StoryQuote>

					<p
						className={`${SERIF} mt-[28px] text-[26px] font-bold leading-[1.25] text-white md:text-[30px]`}
					>
						Você não precisa acreditar em você hoje. Eu acredito.{" "}
						<span className="italic text-[#C0964B]">O risco é meu.</span>
					</p>

					<div className="mt-[32px]">
						<CtaButton href={checkoutUrl}>Quero descobrir meu ponto cego</CtaButton>
					</div>
				</div>
			</Container>
		</DarkSection>
	);
}
