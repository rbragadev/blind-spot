"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import ContainerV16 from "./container";
import { Headline } from "./headline";
import {
	CHECKOUT_BASE_URL,
	buildCheckoutUrl,
} from "./config/checkout-config";

/**
 * v16 — Página de vendas O Ponto Cego, Variação C (média, 9 dobras).
 * URL: /opc/v16/[headline]/[theme]/[temperature]  ex.: /opc/v16/h1/1/f
 */
export default function Formv16() {
	const params = useParams();
	const [checkoutUrl, setCheckoutUrl] = useState<string>(CHECKOUT_BASE_URL);

	useEffect(() => {
		setCheckoutUrl(buildCheckoutUrl(window.location.search));
	}, []);

	const headline = useMemo(() => {
		const id = typeof params.headline === "string" ? params.headline : "h1";
		return Headline.find((item) => item.id === id) ?? Headline[0];
	}, [params.headline]);

	return <ContainerV16 title={headline.title} checkoutUrl={checkoutUrl} />;
}
