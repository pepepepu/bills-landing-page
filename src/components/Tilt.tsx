import { useRef, type ReactNode } from "react";
import styled from "styled-components";
import { useTilt } from "../hooks/useTilt";

const Inner = styled.div`
  transform-style: preserve-3d;
`;

export function Tilt({ children, strength = 1, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref, strength);
  return (
    <Inner ref={ref} className={className}>
      {children}
    </Inner>
  );
}
