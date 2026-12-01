"use client";

import React from "react";
import { PageShell, TornEdge } from "./ui";
import HeroSection from "./hero-section";
import EffortSection from "./fold/effort-section";
import BlindSpotSection from "./fold/blind-spot-section";
import ForYouSection from "./fold/for-you-section";
import DaySection from "./fold/day-section";
import Biography from "./biography";
import OfferSection from "./fold/offer-section";
import GuaranteeSection from "./fold/guarantee-section";
import FaqSection from "./fold/faq-section";
import Footer from "./footer";

interface ContainerProps {
	title: React.ReactNode;
	checkoutUrl: string;
}

/** Variação C — média (9 dobras) */
export default function ContainerV16({ title, checkoutUrl }: ContainerProps) {
	return (
		<PageShell>
			<HeroSection title={title} checkoutUrl={checkoutUrl} />
			<EffortSection checkoutUrl={checkoutUrl} />
			<TornEdge from="paper" />
			<BlindSpotSection checkoutUrl={checkoutUrl} />
			<TornEdge from="dark" />
			<ForYouSection />
			<TornEdge from="paper" />
			<DaySection />
			<Biography />
			<TornEdge from="dark" />
			<OfferSection checkoutUrl={checkoutUrl} />
			<TornEdge from="paper" />
			<GuaranteeSection checkoutUrl={checkoutUrl} />
			<FaqSection checkoutUrl={checkoutUrl} />
			<Footer />
		</PageShell>
	);
}
