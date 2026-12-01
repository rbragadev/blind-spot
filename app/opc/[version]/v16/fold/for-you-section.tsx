"use client";

import { Container, OfferItems, PaperSection, SERIF } from "../ui";

/** Dobra 4 — É para você se */
export default function ForYouSection() {
	return (
		<PaperSection id="e-para-voce-se" labelledBy="para-voce-titulo">
			<Container className="py-[64px] md:py-[90px]">
				<div className="grid gap-[28px] lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-[64px]">
					<h2
						id="para-voce-titulo"
						className={`${SERIF} m-0 text-[34px] font-bold italic leading-[1.1] md:text-[44px]`}
					>
						É para você se…
					</h2>

					<OfferItems
						tone="paper"
						items={[
							"Você já tentou curso, terapia ou mentoria, melhorou, mas não chegou onde queria",
							"Você sabe mais do que ganha",
							"Não consegue cobrar o que vale nem dizer não",
							"Toda vez que uma área melhora, outra piora",
						]}
					/>
				</div>
			</Container>
		</PaperSection>
	);
}
