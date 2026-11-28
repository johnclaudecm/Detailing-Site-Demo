'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ShaderMount, liquidMetalFragmentShader } from '@paper-design/shaders';
import { ArrowIcon } from './ui';

/**
 * Header CTA with a moving liquid-metal rim: a WebGL shader fills the pill,
 * a black inner pill covers all but a 2px edge. Speeds up on hover, bursts
 * on press. No WebGL or prefers-reduced-motion → static silver rim (CSS).
 * Inspired by a liquid-metal button snippet; adapted to @paper-design/shaders
 * 0.0.x (full-fill shape, dispose()) and to the noir CTA layout.
 */
export function LiquidMetalCta({ href, label }: { href: string; label: string }) {
  const rim = useRef<HTMLSpanElement>(null);
  const mount = useRef<ShaderMount | null>(null);
  const idle = useRef(0.6);

  useEffect(() => {
    if (!rim.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) idle.current = 0;
    try {
      mount.current = new ShaderMount(
        rim.current,
        liquidMetalFragmentShader,
        {
          u_colorBack: [0, 0, 0, 0],
          u_colorTint: [1, 1, 1, 1],
          u_repetition: 4,
          u_softness: 0.5,
          u_shiftRed: 0.3,
          u_shiftBlue: 0.3,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_shape: 0, // full fill — the inner pill masks it down to a rim
          u_isImage: false,
          u_fit: 0,
          u_scale: 1,
          u_rotation: 0,
          u_originX: 0.5,
          u_originY: 0.5,
          u_offsetX: 0,
          u_offsetY: 0,
          u_worldWidth: 0,
          u_worldHeight: 0,
        },
        undefined,
        idle.current,
      );
    } catch {
      // no WebGL: the CSS gradient on the rim stays as a static fallback
    }
    return () => {
      mount.current?.dispose();
      mount.current = null;
    };
  }, []);

  const speed = (s: number) => idle.current && mount.current?.setSpeed(s);

  return (
    <Link
      href={href}
      onPointerEnter={() => speed(1)}
      onPointerLeave={() => speed(idle.current)}
      onPointerDown={() => {
        speed(2.4);
        setTimeout(() => speed(idle.current), 300);
      }}
      className="group relative hidden rounded-full p-[2px] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.8)] transition active:scale-[0.97] sm:inline-flex"
    >
      <span
        ref={rim}
        aria-hidden
        className="absolute inset-0 overflow-hidden rounded-full bg-[linear-gradient(135deg,#f8fafc,#64748b_40%,#e2e8f0_60%,#475569)] [&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:h-full [&>canvas]:w-full"
      />
      <span className="relative inline-flex items-center gap-3 rounded-full bg-[linear-gradient(180deg,#202020,#000)] py-1.5 pl-5 pr-1.5 text-xs font-bold uppercase tracking-wide text-white">
        {label}
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-black transition group-hover:rotate-45">
          <ArrowIcon />
        </span>
      </span>
    </Link>
  );
}
