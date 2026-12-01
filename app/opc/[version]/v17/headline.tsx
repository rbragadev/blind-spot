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
					className={`${SERIF} m-0 text-[clamp(26px,7.6vw,32px)] font-bold uppercase leading-[1.18] text-white md:text-[34px]`}
				>
					Você nunca teve um dinheiro que fosse <Gold>só seu.</Gold>
				</h1>

				<p
					className={`${SERIF} mt-[18px] text-[clamp(19px,5.4vw,22px)] font-bold leading-[1.35] text-white md:text-[23px]`}
				>
					Sempre que entra um pouco mais, alguém precisa.
				</p>

				<p
					className={`${SERIF} mt-[8px] text-[clamp(18px,5vw,21px)] font-normal italic leading-[1.35] text-[#E5E1D1] md:text-[22px]`}
				>
					O carro de um, a conta de outro, a emergência que só você resolve.
				</p>
			</>
		),
	},
];
