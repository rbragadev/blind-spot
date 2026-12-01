"use client";

import {
	Container,
	CtaButton,
	PaperSection,
	SERIF,
	StoryQuote,
} from "../ui";

/** Dobra 2 — Não é falta de esforço */
export default function EffortSection({ checkoutUrl }: { checkoutUrl: string }) {
	return (
		<PaperSection id="nao-e-falta-de-esforco" labelledBy="esforco-titulo" withSeal>
			<Container className="py-[64px] md:py-[96px]">
				<div className="relative z-10 max-w-[540px]">
					<h2
						id="esforco-titulo"
						className={`${SERIF} m-0 text-[30px] font-bold leading-[1.15] md:text-[38px]`}
					>
						Você estuda, trabalha e se esforça mais do que muita gente à sua
						volta.
					</h2>

					<p className="mt-[22px] text-[19px] font-bold leading-[1.4] md:text-[22px]">
						Mesmo assim, o resultado demora, vem pequeno ou vai embora logo
						depois de chegar.
					</p>

					<p className="mt-[18px] text-[17px] leading-[1.55] md:text-[19px]">
						Sempre que você está prestes a ganhar mais, alguma coisa acontece:
						o carro quebra, aparece uma dívida, alguém da família precisa de
						você.
					</p>

					<p
						className={`${SERIF} mt-[28px] text-[26px] font-bold italic leading-[1.15] md:text-[30px]`}
					>
						Isso tem nome: Momento Pré-Queda.
					</p>

					<StoryQuote className="mt-[28px]">
						<p className="m-0">
							Comigo foi assim. Por anos dirigi o Grand Siena que tinha sido do
							meu pai e nunca bati. Comprei minha primeira Mercedes e, em três
							meses, dei perda total.
						</p>
						<p className="m-0 mt-[10px] font-bold">
							Eu não tinha Permissão para ter mais do que o padrão da minha
							família.
						</p>
					</StoryQuote>

					<div className="mt-[36px]">
						<CtaButton href={checkoutUrl}>Quero enxergar o meu ponto cego</CtaButton>
					</div>
				</div>
			</Container>
		</PaperSection>
	);
}
