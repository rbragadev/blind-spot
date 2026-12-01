"use client";

import { Container, DarkSection, Eyebrow, SERIF } from "./ui";

/** Dobra 6 — Quem conduz */
export default function Biography() {
	return (
		<DarkSection id="quem-conduz" labelledBy="quem-conduz-titulo">
			<Container className="grid items-end lg:grid-cols-2 lg:gap-[48px]">
				<div className="relative order-2 -mx-6 -mb-[22px] mt-[24px] md:-mb-[46px] lg:order-1 lg:mx-0 lg:mt-0 lg:pt-[56px]">
					<img
						src="/v15/ramon-bio-v16.webp"
						alt="Ramon Galimberti"
						width={1032}
						height={1341}
						loading="lazy"
						decoding="async"
						className="mx-auto block h-auto w-full max-w-[500px]"
					/>
				</div>

				<div className="order-1 max-w-[440px] pt-[72px] lg:order-2 lg:self-center lg:py-[110px]">
					<h2
						id="quem-conduz-titulo"
						className={`${SERIF} m-0 text-[clamp(34px,10vw,40.48px)] font-bold leading-[1.15] text-[#C0964B]`}
					>
						Ramon Galimberti
					</h2>

					<Eyebrow className="mt-[14px]">Quem conduz</Eyebrow>

					<p className="mt-[20px] text-[19px] font-bold leading-[1.4] text-white md:text-[20px]">
						Mentor da Aliança Divergente. Engenheiro, com especialização e
						mestrado numa universidade federal.
					</p>

					<p className="mt-[14px] text-[16px] leading-[1.5] text-white md:text-[17px]">
						Ele se diz um cara comum. Era o “cara certinho”, mas morou em cima
						da casa dos pais até quase os 30, ficou desempregado e fechava o mês
						com o ticket alimentação do pai. Até enxergar o próprio ponto cego.
					</p>

					<p
						className={`${SERIF} mt-[22px] text-[22px] italic leading-[1.25] text-[#C0964B] md:text-[24px]`}
					>
						Hoje ajuda pessoas esforçadas a encontrar o que trava a vida delas.
					</p>
				</div>
			</Container>
		</DarkSection>
	);
}
