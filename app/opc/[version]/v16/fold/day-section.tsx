"use client";

import { Container, DarkSection, Eyebrow, SERIF } from "../ui";

const STEPS = [
	{
		title: "Perceber",
		text: "Diagnóstico ao vivo da relação e do padrão que travam o seu resultado.",
	},
	{
		title: "Decidir",
		text: "O que muda nessa relação, sem cortar ninguém da sua vida.",
	},
	{
		title: "Agir",
		text: "Um plano prático para começar na segunda-feira.",
	},
];

/** Dobra 5 — Como é o dia */
export default function DaySection() {
	return (
		<DarkSection id="como-e-o-dia" labelledBy="como-e-o-dia-titulo">
			<Container className="py-[72px] md:py-[100px]">
				<Eyebrow>Como é o dia</Eyebrow>
				<h2 id="como-e-o-dia-titulo" className="sr-only">
					Como é o dia
				</h2>

				<ol className="m-0 mt-[28px] grid list-none gap-[28px] p-0 md:grid-cols-3 md:gap-[32px]">
					{STEPS.map((step, i) => (
						<li key={step.title} className="border-t border-[#C0964B]/40 pt-[18px]">
							<span className="text-[12px] font-bold tracking-[0.2em] text-[#C0964B]/80">
								{String(i + 1).padStart(2, "0")}
							</span>
							<h3
								className={`${SERIF} m-0 mt-[6px] text-[30px] font-bold uppercase leading-none text-[#C0964B] md:text-[34px]`}
							>
								{step.title}.
							</h3>
							<p className="mt-[12px] text-[16px] leading-[1.5] text-white md:text-[17px]">
								{step.text}
							</p>
						</li>
					))}
				</ol>

				<dl className="m-0 mt-[56px] grid gap-[18px] md:grid-cols-2 md:gap-[24px]">
					<div className="rounded-[6px] border border-[#C0964B]/35 p-[20px]">
						<dt className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#C0964B]">
							Manhã
						</dt>
						<dd className={`${SERIF} m-0 mt-[6px] text-[22px] leading-[1.25] text-white`}>
							A grande descoberta
						</dd>
					</div>
					<div className="rounded-[6px] border border-[#C0964B]/35 p-[20px]">
						<dt className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#C0964B]">
							Tarde
						</dt>
						<dd className={`${SERIF} m-0 mt-[6px] text-[22px] leading-[1.25] text-white`}>
							Diagnóstico do núcleo emocional e os 4 padrões controladores
						</dd>
					</div>
				</dl>
			</Container>
		</DarkSection>
	);
}
