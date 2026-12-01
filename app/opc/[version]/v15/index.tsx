"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import ContainerV15 from "./container";
import { Headline } from "./headline";
import {
	CHECKOUT_BASE_URL,
	buildCheckoutUrl,
} from "./config/checkout-config";

/**
 * v15 — Página de vendas O Ponto Cego, Variação B (direta, 6 dobras).
 * URL: /opc/v15/[headline]/[theme]/[temperature]  ex.: /opc/v15/h1/1/f
 */
export default function Formv15() {
	const params = useParams();
	const [checkoutUrl, setCheckoutUrl] = useState<string>(CHECKOUT_BASE_URL);

	useEffect(() => {
		setCheckoutUrl(buildCheckoutUrl(window.location.search));
	}, []);

	const headline = useMemo(() => {
		const id = typeof params.headline === "string" ? params.headline : "h1";
		return Headline.find((item) => item.id === id) ?? Headline[0];
	}, [params.headline]);

	return <ContainerV15 title={headline.title} checkoutUrl={checkoutUrl} />;
}
