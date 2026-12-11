import "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT } from "./button-BUSi-eu9.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteFooter, t as Navbar } from "./SiteFooter-DO5Uur6O.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function SiteLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Breadcrumb({ current }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "text-xs text-background/80",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "hover:underline",
				children: t("Accueil", "Home")
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-1",
				children: "›"
			}),
			" ",
			current
		]
	});
}
//#endregion
export { SiteLayout as n, Breadcrumb as t };
