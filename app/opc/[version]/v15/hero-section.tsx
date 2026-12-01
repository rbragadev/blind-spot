"use client";

import React from "react";
import {
	Brand,
	Container,
	CtaButton,
	GuaranteeLine,
	PriceLine,
} from "./ui";

interface HeroSectionProps {
	title: React.ReactNode;
	checkoutUrl: string;
}

/** Dobra 1 — Topo */
export default function HeroSection({ title, checkoutUrl }: HeroSectionProps) {
	return (
		<section
			id="hero"
			aria-labelledby="hero-title"
			className="relative w-full overflow-hidden bg-[#07232C] lg:min-h-[833px] lg:bg-[url('/v15/hero-desktop.webp')] lg:bg-cover lg:bg-[position:center_top] lg:bg-no-repeat"
		>
			<Container className="pt-[56px] lg:pb-[96px] lg:pt-[72px]">
				<div className="flex w-full max-w-[440px] flex-col items-start xl:max-w-[470px]">
					<Brand />

					<div className="mt-[28px] w-full">{title}</div>

					<p className="mt-[20px] text-[16px] leading-[1.5] text-[#E5E1D1] md:text-[17px]">
						Em um dia, ao vivo com{" "}
						<strong className="text-white">Ramon Galimberti</strong>, você
						descobre qual é a sua relação mal resolvida.
					</p>

					<PriceLine className="mt-[26px]" />

					<GuaranteeLine className="mt-[14px]">
						Se você não identificar pelo menos um ponto cego, devolvemos 100%
					</GuaranteeLine>

					<CtaButton href={checkoutUrl} className="mt-[26px]">
						Quero descobrir meu ponto cego
					</CtaButton>
				</div>
			</Container>

			<picture className="mt-[40px] block lg:hidden">
				<source
					media="(min-width: 1024px)"
					srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
				/>
				<img
					src="/v15/hero-ramon-mobile.webp"
					alt="Ramon Galimberti"
					width={720}
					height={833}
					decoding="async"
					className="block h-auto w-full"
				/>
			</picture>
		</section>
	);
}
