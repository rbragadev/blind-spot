"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import ContainerV17 from "./container";
import { Headline } from "./headline";
import {
	CHECKOUT_BASE_URL,
	buildCheckoutUrl,
} from "./config/checkout-config";

/**
 * v17 — Página de vendas O Ponto Cego, Variação D (emocional, 6 dobras).
 * URL: /opc/v17/[headline]/[theme]/[temperature]  ex.: /opc/v17/h1/1/f
 */
export default function Formv17() {
	const params = useParams();
	const [checkoutUrl, setCheckoutUrl] = useState<string>(CHECKOUT_BASE_URL);

	useEffect(() => {
		setCheckoutUrl(buildCheckoutUrl(window.location.search));
	}, []);

	const headline = useMemo(() => {
		const id = typeof params.headline === "string" ? params.headline : "h1";
		return Headline.find((item) => item.id === id) ?? Headline[0];
	}, [params.headline]);

	return <ContainerV17 title={headline.title} checkoutUrl={checkoutUrl} />;
}
