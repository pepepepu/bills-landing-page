import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, Flip, CustomEase, SplitText);

CustomEase.create("editorial", "M0,0 C0.16,1 0.3,1 1,1");
CustomEase.create("soft-elastic", "M0,0 C0.25,0.9 0.34,1.06 0.56,1.03 0.74,1 0.86,1 1,1");
CustomEase.create("glide", "M0,0 C0.62,0 0.28,1 1,1");

ScrollTrigger.config({ ignoreMobileResize: true });

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const money = (value: number) => brl.format(value);

export const pinned = (
  trigger: Element,
  distance: string,
  vars: ScrollTrigger.Vars = {},
): ScrollTrigger.Vars => ({
  trigger,
  start: "top top",
  end: `+=${distance}`,
  pin: true,
  scrub: 1,
  anticipatePin: 1,
  invalidateOnRefresh: true,
  fastScrollEnd: true,
  ...vars,
});

export const words = (el: Element) => SplitText.create(el, { type: "words", mask: "words" }).words;

export const counter = (
  tl: gsap.core.Timeline,
  el: Element,
  from: number,
  to: number,
  at: gsap.Position,
  duration = 1,
  format: (value: number) => string = money,
) => {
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

export const end = (tl: gsap.core.Timeline, length = 10) => tl.to({}, { duration: 0 }, length);

export { gsap, Flip, ScrollTrigger, SplitText };
