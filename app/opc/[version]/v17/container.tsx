"use client";

import React from "react";
import { PageShell, TornEdge } from "./ui";
import HeroSection from "./hero-section";
import SceneSection from "./fold/scene-section";
import IfItImprovesSection from "./fold/if-it-improves-section";
import Biography from "./biography";
import DayOfferSection from "./fold/day-offer-section";
import DecisionFaqSection from "./fold/decision-faq-section";
import Footer from "./footer";

interface ContainerProps {
	title: React.ReactNode;
	checkoutUrl: string;
}

/** Variação D — emocional (6 dobras): o dinheiro que nunca é só seu */
export default function ContainerV17({ title, checkoutUrl }: ContainerProps) {
	return (
		<PageShell>
			<HeroSection title={title} checkoutUrl={checkoutUrl} />
			<SceneSection />
			<TornEdge from="paper" />
			<IfItImprovesSection checkoutUrl={checkoutUrl} />
			<Biography />
			<TornEdge from="dark" />
			<DayOfferSection checkoutUrl={checkoutUrl} />
			<TornEdge from="paper" />
			<DecisionFaqSection checkoutUrl={checkoutUrl} />
			<Footer />
		</PageShell>
	);
}
