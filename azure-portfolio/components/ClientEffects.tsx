"use client";

import { useScrollReveal, useMouseGlow, useCardGlow } from "./Effects";

export function ClientEffects() {
  useScrollReveal();
  useMouseGlow();
  useCardGlow();

  return null;
}