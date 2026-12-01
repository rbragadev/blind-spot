"use client";

import { Container, PaperSection, SERIF, StoryQuote } from "../ui";

const SCENES = [
	"O aumento que chegou no mesmo mês em que alguém da família pediu ajuda.",
	"A reserva que você juntou e virou socorro.",
	"O mês bom que terminou pagando um conserto.",
	"A viagem que você cancelou porque alguém precisava mais.",
];

/** Dobra 2 — A cena */
export default function SceneSection() {
	return (
		<PaperSection id="a-cena" labelledBy="a-cena-titulo" withSeal>
			<h2 id="a-cena-titulo" className="sr-only">
				A cena
			</h2>
			<Container className="py-[64px] md:py-[96px]">
				<div className="relative z-10 max-w-[560px]">
					<StoryQuote>
						<p className="m-0">
							Dias atrás, pedi um Uber. O motorista era gente boa, trabalhador,
							sorriso no rosto. Tinha programado uma viagem. No dia de viajar, o
							carro quebrou. O aluguel estava vencendo. Ele pegou um carro
							emprestado e ia rodar até as 4 da manhã.
						</p>
						<p className="m-0 mt-[12px]">No fim da corrida, ele me disse:</p>
					</StoryQuote>

					<p
						className={`${SERIF} mt-[24px] text-[30px] italic leading-[1.15] md:text-[38px]`}
					>
						“Eu só não tenho sorte.”
					</p>

					<p
						className={`${SERIF} mt-[14px] text-[26px] font-bold leading-[1.15] text-[#07242C] md:text-[30px]`}
					>
						Não é sorte.
					</p>

					<p className="mt-[34px] text-[18px] font-bold leading-[1.4] md:text-[20px]">
						Talvez a sua cena seja outra:
					</p>

					<ul className="m-0 mt-[14px] flex list-none flex-col gap-[12px] p-0">
						{SCENES.map((scene) => (
							<li
								key={scene}
								className="flex items-start gap-[12px] text-[17px] leading-[1.45] md:text-[18px]"
							>
								<span
									aria-hidden="true"
									className="mt-[11px] h-[2px] w-[16px] shrink-0 bg-[#C0964B]"
								/>
								<span>{scene}</span>
							</li>
						))}
					</ul>

					<p className="mt-[30px] text-[18px] leading-[1.45] md:text-[20px]">
						Você trabalha, se esforça, resolve.{" "}
						<strong>E no fim do mês, não sobra.</strong>
					</p>

					<p
						className={`${SERIF} mt-[22px] text-[26px] font-bold italic leading-[1.15] md:text-[30px]`}
					>
						Isso tem nome: ponto cego.
					</p>
				</div>
			</Container>
		</PaperSection>
	);
}
