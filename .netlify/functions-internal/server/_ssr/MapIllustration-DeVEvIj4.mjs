import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT } from "./button-BUSi-eu9.mjs";
import { A as MapPin } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/MapIllustration-DeVEvIj4.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Plan d'accès dessiné (non une carte interactive) réutilisé par la page
* Contact et par le bandeau final de la page Nos services.
*/
function MapIllustration() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mt-4 h-72 overflow-hidden rounded-lg bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 1000 300",
				preserveAspectRatio: "none",
				className: "absolute inset-0 h-full w-full",
				"aria-hidden": true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 220 Q250 180 500 200 T1000 150",
						className: "stroke-background",
						strokeWidth: "18",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M150 0 L220 300 M600 0 L560 300 M850 0 L800 300",
						className: "stroke-background",
						strokeWidth: "12",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 80 Q400 120 1000 60",
						className: "stroke-background",
						strokeWidth: "10",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M110 205 C 300 120, 550 260, 830 110",
						className: "stroke-navy",
						strokeWidth: "4",
						strokeDasharray: "8 8",
						fill: "none"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
				x: "11%",
				y: "62%",
				title: "Carrefour TKC",
				sub: t("Point de départ", "Starting point")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				x: "29%",
				y: "34%",
				children: "Complexe Ceemos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				x: "57%",
				y: "33%",
				children: "Me'a Pa Plantain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				x: "44%",
				y: "62%",
				children: "Pascalia Hôtel"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
				x: "83%",
				y: "30%",
				title: "Polyclinique Solumed",
				sub: t("Votre destination", "Your destination")
			})
		]
	});
}
function Pin({ x, y, title, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute -translate-x-1/2 text-center",
		style: {
			left: x,
			top: y
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mx-auto h-8 w-8 fill-navy text-background" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded bg-background px-2 py-1 text-xs font-bold text-navy shadow-card",
			children: [title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-medium text-brand",
				children: sub
			})]
		})]
	});
}
function Label({ x, y, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute text-xs font-semibold text-navy",
		style: {
			left: x,
			top: y
		},
		children
	});
}
//#endregion
export { MapIllustration as t };
