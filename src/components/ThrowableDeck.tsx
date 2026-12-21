"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { GarmentPiece } from "@/types/maison";
import { useMaison } from "@/context/MaisonContext";

interface ThrowableDeckProps {
  pieces: GarmentPiece[];
  onActiveChange?: (piece: GarmentPiece) => void;
}

export function ThrowableDeck({ pieces, onActiveChange }: ThrowableDeckProps) {
  const { formatPrice } = useMaison();
  const [order, setOrder] = useState<number[]>(() => pieces.map((_, i) => i));
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [throwing, setThrowing] = useState<{ dir: 1 | -1; width: number } | null>(null);

  const deckRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);

  const activePiece = pieces[order[0]];

  const advanceDeck = (dir: 1 | -1) => {
    if (throwing) return;
    const width = deckRef.current?.offsetWidth ?? 400;
    setThrowing({ dir, width });
    setTimeout(() => {
      setOrder((prev) => {
        const next = [...prev.slice(1), prev[0]];
        if (onActiveChange) onActiveChange(pieces[next[0]]);
        return next;
      });
      setThrowing(null);
      setDrag({ x: 0, y: 0, active: false });
    }, 260);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (throwing) return;
    // Allow clicking links inside the card without hijacking if minimal movement
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    setDrag({ x: 0, y: 0, active: true });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.active || !startRef.current) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    setDrag({ x: dx, y: dy, active: true });
  };

  const handlePointerUp = () => {
    if (!drag.active) return;
    const deckWidth = deckRef.current?.offsetWidth ?? 380;
    const threshold = deckWidth * 0.1;

    if (Math.abs(drag.x) > threshold) {
      advanceDeck(drag.x > 0 ? 1 : -1);
    } else {
      setDrag({ x: 0, y: 0, active: false });
    }
    startRef.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      advanceDeck(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      advanceDeck(-1);
    }
  };

  // Show top 4 cards for crisp physical stack depth
  const visibleIndices = order.slice(0, 4);

  return (
    <div className="flex flex-col items-center lg:items-end">
      <div
        ref={deckRef}
        tabIndex={0}
        role="region"
        aria-label="Interactive Couture Sleeve Deck — drag or use left and right arrow keys"
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: "pan-y" }}
        className="relative aspect-square w-full max-w-[440px] select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-1 focus-visible:ring-amber"
      >
        {[...visibleIndices].reverse().map((pieceIdx, revPos) => {
          const stackPos = visibleIndices.length - 1 - revPos;
          const piece = pieces[pieceIdx];
          const isTop = stackPos === 0;

          // Physical stack offset for underlying sleeves
          const baseX = stackPos * 10;
          const baseY = stackPos * -8;
          const baseScale = 1 - stackPos * 0.04;
          const baseRotate = stackPos === 0 ? 0 : stackPos % 2 === 1 ? 2.2 : -1.8;

          let transform = `translate3d(${baseX}px, ${baseY}px, 0) scale(${baseScale}) rotate(${baseRotate}deg)`;
          let transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";
          let opacity = 1 - stackPos * 0.12;

          if (isTop && drag.active) {
            const rot = drag.x * 0.055;
            transform = `translate3d(${drag.x}px, ${drag.y * 0.15}px, 0) scale(1.03) rotate(${rot}deg)`;
            transition = "none";
            opacity = 1;
          } else if (isTop && throwing) {
            const throwX = throwing.dir * throwing.width * 1.15;
            const throwRot = throwing.dir * 18;
            transform = `translate3d(${throwX}px, -24px, 0) scale(1.02) rotate(${throwRot}deg)`;
            transition = "transform 0.26s cubic-bezier(0.4, 0, 1, 1), opacity 0.26s ease";
            opacity = 0;
          }

          return (
            <div
              key={piece.id}
              style={{
                transform,
                transition,
                opacity,
                zIndex: 10 - stackPos,
              }}
              className="absolute inset-0 bg-ground-secondary border border-hairline overflow-hidden shadow-[0_24px_48px_rgba(17,18,20,0.18)]"
            >
              <img
                src={piece.image}
                alt={piece.name}
                draggable={false}
                className="w-full h-full object-cover object-center pointer-events-none"
              />

              {/* Sleeve Bottom Strip */}
              <div className="absolute inset-x-0 bottom-0 bg-[#FAF8F5]/92 backdrop-blur-xs hairline-t px-5 py-4 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-amber">
                    {piece.id.toUpperCase()} · {piece.categoryLabel}
                  </p>
                  <h3 className="font-display text-base sm:text-lg tracking-[-0.02em] text-bone truncate mt-0.5">
                    {piece.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-bone font-medium">
                    {formatPrice(piece.priceEur)}
                  </p>
                  {isTop && (
                    <Link
                      href={`/pieces/${piece.slug}`}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="text-[10px] uppercase tracking-[0.14em] text-teal hover:text-amber transition-colors"
                    >
                      Inspect &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hint & Progress Dots */}
      <div className="w-full max-w-[440px] mt-5 flex items-center justify-between">
        <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
          Drag sleeve or use &larr; &rarr; keys ({activePiece.id.toUpperCase()})
        </p>

        <div className="flex items-center gap-2" aria-label="Deck progress">
          {pieces.map((p, idx) => {
            const isCurrent = order[0] === idx;
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`Jump to ${p.name}`}
                onClick={() => {
                  const pos = order.indexOf(idx);
                  if (pos > 0) {
                    const rotated = [...order.slice(pos), ...order.slice(0, pos)];
                    setOrder(rotated);
                    if (onActiveChange) onActiveChange(pieces[rotated[0]]);
                  }
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isCurrent ? "w-5 bg-amber" : "w-1.5 bg-bone/25 hover:bg-bone/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
