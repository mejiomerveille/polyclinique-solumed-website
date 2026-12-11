import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { pt as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as SiteLayout } from "./Layout-CjWSpnYh.mjs";
import { t as clinic_default } from "./clinic-BNfEwbmx.mjs";
import { r as specialtyCatalog } from "./specialty-catalog-DE8o2aSr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specialites.index-BjcUFRBB.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative isolate overflow-hidden bg-navy-deep text-navy-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: clinic_default,
			alt: "",
			className: "absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6 py-20 lg:py-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.25em] text-gold",
					children: t("Polyclinique La Solumed", "La Solumed Polyclinic")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 max-w-3xl font-display text-4xl md:text-6xl",
					children: t("Nos spécialités", "Our specialties")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-navy-foreground/80",
					children: t("16 spécialités médicales et chirurgicales réunies en un seul lieu, pour toute la famille.", "16 medical and surgical specialties under one roof, for the whole family.")
				})
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-7xl px-6 py-16 lg:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: specialtyCatalog.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/specialites/$slug",
				params: { slug: s.slug },
				className: "group flex flex-col overflow-hidden rounded-2xl border bg-card transition hover:shadow-luxe",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-52 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: s.img,
						alt: t(s.name),
						loading: "lazy",
						className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-navy",
						children: String(i + 1).padStart(2, "0")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-1 flex-col p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl text-navy",
							children: t(s.name)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 flex-1 text-sm text-muted-foreground",
							children: t(s.intro)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green",
							children: [
								t("Découvrir la spécialité", "Explore the specialty"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })
							]
						})
					]
				})]
			}, s.slug))
		})
	})] });
}
//#endregion
export { Page as component };
