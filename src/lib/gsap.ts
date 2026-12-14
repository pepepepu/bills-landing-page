import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { media } from "../styles/tokens";

gsap.registerPlugin(ScrollTrigger, Flip, CustomEase, SplitText);

CustomEase.create("editorial", "M0,0 C0.16,1 0.3,1 1,1");
CustomEase.create("soft-elastic", "M0,0 C0.25,0.9 0.34,1.06 0.56,1.03 0.74,1 0.86,1 1,1");
CustomEase.create("glide", "M0,0 C0.62,0 0.28,1 1,1");

ScrollTrigger.config({ ignoreMobileResize: true });

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const money = (value: number) => brl.format(value);

const isPhone = () => window.matchMedia(media.phone).matches;

const shorten = (distance: string) => {
  const value = parseFloat(distance);
  return distance.endsWith("%") && value >= 200 ? `${Math.round(value * 0.6)}%` : distance;
};

export const pinned = (
  trigger: Element,
  distance: string,
  vars: ScrollTrigger.Vars = {},
): ScrollTrigger.Vars => ({
  trigger,
  start: "top top",
  end: `+=${isPhone() ? shorten(distance) : distance}`,
  pin: true,
  scrub: isPhone() ? 0.35 : 0.7,
  anticipatePin: 1,
  invalidateOnRefresh: true,
  fastScrollEnd: true,
  ...vars,
});

export const depth = (targets: gsap.TweenTarget, enabled: boolean) => {
  if (enabled) gsap.set(targets, { transformPerspective: 1400, transformStyle: "preserve-3d", force3D: true });
};

export const words = (el: Element) => SplitText.create(el, { type: "words", mask: "words", wordsClass: "kw" }).words;

export const counter = (
  tl: gsap.core.Timeline,
  el: Element | undefined,
  from: number,
  to: number,
  at: gsap.Position,
  duration = 1,
  format: (value: number) => string = money,

) => {
  if (!el) return;
  const proxy = { v: from };
  tl.to(
    proxy,
    {
      v: to,
      duration,
      ease: "none",
      onUpdate: () => {
        el.textContent = format(proxy.v);
      },
    },
    at,
  );
};

export { gsap, Flip, ScrollTrigger, SplitText };
