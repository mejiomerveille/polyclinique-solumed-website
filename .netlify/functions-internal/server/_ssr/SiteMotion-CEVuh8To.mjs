import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { o as useT, t as Button } from "./button-BUSi-eu9.mjs";
import { ft as ArrowUp, k as MessageCircle } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/SiteMotion-CEVuh8To.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function usePageMotion(pathname) {
	(0, import_react.useEffect)(() => {
		if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const observer = new IntersectionObserver((entries) => {
			for (const { target, isIntersecting } of entries) {
				if (!isIntersecting) continue;
				target.setAttribute("data-seen", "");
				observer.unobserve(target);
			}
		}, { rootMargin: "0px 0px -12px 0px" });
		document.querySelectorAll("main section:first-of-type :is(h1, h1 + p), section h1").forEach((el, i) => {
			el.classList.add("hero-line");
			if (i) el.style.animationDelay = `${Math.min(i, 3) * 80}ms`;
		});
		document.querySelectorAll("section .grid > :is(a, article, div[class*='rounded'])").forEach((el) => {
			if (!el.closest("[data-no-reveal], footer, header")) el.classList.add("lift-card");
		});
		document.querySelectorAll("section:not([data-no-reveal]) :is(h2, .grid > *, .space-y-3 > *, .space-y-5 > *), [data-reveal]").forEach((node) => {
			if (node.closest("[data-no-reveal], header, footer") || node.querySelector("[data-reveal]")) return;
			if (node.getBoundingClientRect().top < window.innerHeight * .9) return;
			const position = Array.from(node.parentElement?.children ?? []).indexOf(node);
			node.style.setProperty("--stagger", `${Math.min(position, 5) * 80}ms`);
			observer.observe(node);
		});
		return () => observer.disconnect();
	}, [pathname]);
}
function SiteControls() {
	const t = useT();
	const bar = (0, import_react.useRef)(null);
	const [showTop, setShowTop] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		let wasVisible = false;
		function update() {
			frame = 0;
			const y = window.scrollY;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			bar.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`);
			document.documentElement.toggleAttribute("data-scrolled", y > 32);
			const show = y > 400;
			if (show !== wasVisible) {
				setShowTop(show);
				wasVisible = show;
			}
		}
		function schedule() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		const resize = new ResizeObserver(schedule);
		resize.observe(document.body);
		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		ref: bar,
		className: "reading-progress fixed inset-x-0 top-0 z-[45] h-0.5 origin-left bg-brand-green"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-center gap-2 lg:bottom-6 lg:right-6",
		children: [showTop && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			size: "icon",
			variant: "outline",
			className: "site-pop size-10 rounded-full",
			"aria-label": t("Retour en haut", "Back to top"),
			title: t("Retour en haut", "Back to top"),
			onClick: () => window.scrollTo({
				top: 0,
				behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			size: "icon",
			className: "whatsapp-halo size-11 rounded-full bg-brand-green text-brand-foreground hover:bg-brand-green/90",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "https://wa.me/237686204678",
				target: "_blank",
				rel: "noreferrer",
				"aria-label": t("Écrire à Solumed sur WhatsApp", "Message Solumed on WhatsApp"),
				title: t("WhatsApp", "WhatsApp"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {})
			})
		})]
	})] });
}
function CountUp({ value, suffix = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [current, setCurrent] = (0, import_react.useState)(value);
	(0, import_react.useEffect)(() => {
		if (!ref.current || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let frame = 0;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			observer.disconnect();
			const start = performance.now();
			function animate(now) {
				const progress = Math.min(1, (now - start) / 650);
				setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
				if (progress < 1) frame = requestAnimationFrame(animate);
			}
			frame = requestAnimationFrame(animate);
		});
		observer.observe(ref.current);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		className: "tabular-nums",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "sr-only",
			children: [value, suffix]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			"aria-hidden": "true",
			children: [current, suffix]
		})]
	});
}
//#endregion
export { SiteControls as n, usePageMotion as r, CountUp as t };
