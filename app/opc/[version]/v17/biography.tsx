"use client";

import { Container, DarkSection, Eyebrow, SERIF } from "./ui";

/** Dobra 4 — Quem conduz (relato em primeira pessoa) */
export default function Biography() {
	return (
		<DarkSection id="quem-conduz" labelledBy="quem-conduz-titulo">
			<Container className="grid items-end lg:grid-cols-[1.2fr_1fr] lg:gap-[40px]">
				<div className="relative order-2 -mx-6 -mb-[22px] mt-[24px] md:-mb-[46px] lg:order-1 lg:mx-0 lg:mt-0 lg:pt-[56px]">
					<img
						src="/v15/ramon-bio-v17.webp"
						alt="Ramon Galimberti"
						width={1100}
						height={1043}
						loading="lazy"
						decoding="async"
						className="mx-auto block h-auto w-full max-w-[620px] lg:-ml-[4%] lg:w-[110%] lg:max-w-none"
					/>
				</div>

				<div className="order-1 max-w-[470px] pt-[72px] lg:order-2 lg:self-center lg:py-[110px]">
					<p
						className={`${SERIF} m-0 text-[30px] font-bold italic leading-none text-[#C0964B] md:text-[34px]`}
					>
						Ramon Galimberti
					</p>

					<Eyebrow className="mt-[16px]">Quem conduz</Eyebrow>

					<h2
						id="quem-conduz-titulo"
						className={`${SERIF} m-0 mt-[12px] text-[28px] font-bold leading-[1.2] text-white md:text-[32px]`}
					>
						Eu estudei, fiz mestrado.{" "}
						<span className="text-[#C0964B]">
							E fechava o mês com o ticket alimentação do meu pai.
						</span>
					</h2>

					<p className="mt-[20px] text-[16px] leading-[1.55] text-white md:text-[17px]">
						Já fui um homem de mais de 30 anos, engenheiro, morando em cima da
						casa dos meus pais e pedindo dinheiro ao meu pai para pôr gasolina.
						Procurei resposta em todo lugar. Cheguei a me perguntar se o
						problema era eu.
					</p>

					<p className="mt-[14px] text-[17px] font-bold leading-[1.5] text-white md:text-[18px]">
						Não era falta de capacidade. Era um ponto cego: uma relação que eu
						não enxergava e que me limitava.
					</p>

					<p className="mt-[14px] text-[16px] leading-[1.55] text-[#E5E1D1] md:text-[17px]">
						Quando eu enxerguei, a minha vida andou. Hoje, como mentor da
						Aliança Divergente, ajudo pessoas esforçadas a encontrar o que trava
						a vida delas.
					</p>
				</div>
			</Container>
		</DarkSection>
	);
}
