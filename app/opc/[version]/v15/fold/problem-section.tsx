"use client";

import { Container, PaperSection, SERIF } from "../ui";

/** Dobra 2 — O problema */
export default function ProblemSection() {
	return (
		<PaperSection id="o-problema" labelledBy="o-problema-titulo" withSeal>
			<Container className="py-[64px] md:py-[96px]">
				<div className="relative z-10 max-w-[470px]">
					<h2
						id="o-problema-titulo"
						className={`${SERIF} m-0 text-[30px] font-bold leading-[1.15] md:text-[38px]`}
					>
						Você se esforça, estuda e trabalha mais do que muita gente.
					</h2>

					<p className="mt-[24px] text-[20px] font-bold leading-[1.35] md:text-[24px]">
						Mesmo assim, sempre que está prestes a ganhar mais, alguma coisa
						acontece.
					</p>

					<p
						className={`${SERIF} mt-[34px] text-[26px] font-bold italic leading-[1.15] md:text-[30px]`}
					>
						Isso é um ponto cego:
					</p>

					<p className="mt-[12px] text-[18px] leading-[1.4] md:text-[21px]">
						aquilo que você não vê, ignora ou esconde atrás de uma boa
						história.
					</p>
				</div>
			</Container>
		</PaperSection>
	);
}
