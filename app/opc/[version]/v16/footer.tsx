
"use client";

import Image from "next/image";

export default function Footer() {
	return (
		<footer className="relative w-full overflow-hidden bg-[#062027] md:bg-[#104448]">
			<div className="relative mx-auto w-full max-w-[1440px] px-[24px] py-[24px] md:px-[60px] md:py-[28px]">
				<div className="flex flex-col items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
					<div className="order-2 mt-[16px] text-center font-raleway text-[14px] font-normal leading-[22px] text-white md:text-[15px] lg:order-none lg:mt-0 lg:text-left">
						<p>Copyright © O Ponto Cego.</p>
						<p>Todos os direitos reservados.</p>
					</div>

					<Image
						src="/v15/logo.svg"
						alt="Aliança Divergente"
						width={243}
						height={30}
						className="order-1 h-auto w-[203px] object-contain md:w-[243px] lg:order-none"
					/>

					<div className="order-3 mt-[16px] text-center font-raleway text-white lg:order-none lg:mt-0 lg:text-right">
						<p className="text-[14px] leading-[22px] md:text-[15px]">
							<a
								href="https://www.oresgatedosotimistas.com.br/politica-de-privacidade"
								className="transition-opacity hover:opacity-70"
							>
								Política de privacidade
							</a>

							<span className="mx-[10px]">|</span>

							<a
								href="https://www.oresgatedosotimistas.com.br/termos-de-uso"
								className="transition-opacity hover:opacity-70"
							>
								Termos de uso
							</a>
						</p>

						<p className="mt-[2px] text-[12px] leading-[20px] md:text-[13px]">
							ALIANCA DIVERGENTE LTDA - CNPJ: 59.301.463.0001-36
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
