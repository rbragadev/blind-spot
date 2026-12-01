"use client";

import React from "react";
import { PageShell, TornEdge } from "./ui";
import HeroSection from "./hero-section";
import ProblemSection from "./fold/problem-section";
import DeliverablesSection from "./fold/deliverables-section";
import Biography from "./biography";
import OfferSection from "./fold/offer-section";
import FaqSection from "./fold/faq-section";
import Footer from "./footer";

interface ContainerProps {
	title: React.ReactNode;
	checkoutUrl: string;
}

/** Variação B — direta (6 dobras) */
export default function ContainerV15({ title, checkoutUrl }: ContainerProps) {
	return (
		<PageShell>
			<HeroSection title={title} checkoutUrl={checkoutUrl} />
			<ProblemSection />
			<TornEdge from="paper" />
			<DeliverablesSection checkoutUrl={checkoutUrl} />
			<Biography />
			<TornEdge from="dark" />
			<OfferSection checkoutUrl={checkoutUrl} />
			<TornEdge from="paper" />
			<FaqSection checkoutUrl={checkoutUrl} />
			<Footer />
		</PageShell>
	);
}
