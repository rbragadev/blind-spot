import type { ReactNode } from "react";
import { Gold, SERIF } from "./ui";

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
					className={`${SERIF} m-0 text-[clamp(23px,6.6vw,28px)] font-bold uppercase leading-[1.2] text-white md:text-[30px]`}
				>
					Sabe qual é a pior coisa de estudar muito, tentar muito e{" "}
					<Gold>não ganhar dinheiro?</Gold>
				</h1>

				<p
					className={`${SERIF} mt-[18px] text-[clamp(19px,5.4vw,22px)] font-normal leading-[1.35] text-white md:text-[23px]`}
				>
					Não é quebrar a cara. É não ter a resposta do porquê isso fica se
					repetindo.
				</p>
			</>
		),
	},
];
