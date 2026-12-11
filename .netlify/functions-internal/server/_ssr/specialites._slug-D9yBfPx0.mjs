import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteLayout } from "./Layout-CjWSpnYh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/specialites._slug-D9yBfPx0.js
var import_jsx_runtime = require_jsx_runtime();
function NotFoundSpecialty() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-20 text-center text-navy",
		children: [
			t("Spécialité introuvable.", "Specialty not found."),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/specialites",
				className: "text-brand-green underline",
				children: t("Voir nos spécialités", "See our specialties")
			})
		]
	}) });
}
//#endregion
export { NotFoundSpecialty as t };
