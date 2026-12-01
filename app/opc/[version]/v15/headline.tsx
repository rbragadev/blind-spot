import type { ReactNode } from "react";
import { EventLine, Gold, SERIF } from "./ui";

interface IHeadline {
	id: string;
	title: ReactNode;
}

export const Headline: IHeadline[] = [
	{
		id: "h1",
		title: (
			<>
				<h1
					id="hero-title"
					className={`${SERIF} m-0 text-[clamp(24px,7vw,30px)] font-bold uppercase leading-[1.2] text-white md:text-[32px]`}
				>
					Toda demora no seu resultado financeiro esconde{" "}
					<Gold>uma relação mal resolvida.</Gold>
				</h1>

				<EventLine className="mt-[18px]">
					Dia 12/12 · Sábado às 10h · Ao vivo e online
				</EventLine>

				<p
					className={`${SERIF} mt-[18px] text-[clamp(19px,5.4vw,22px)] font-normal leading-[1.35] text-white md:text-[23px]`}
				>
					Descubra como os relacionamentos com seus pais, quem você ama ou
					com alguém do seu passado travam os seus resultados financeiros.
				</p>
			</>
		),
	},
];
