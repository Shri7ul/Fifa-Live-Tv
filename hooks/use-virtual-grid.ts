"use client";

import { RefObject, useEffect, useMemo, useState } from "react";

interface UseVirtualGridOptions {
  itemCount: number;
  containerRef: RefObject<HTMLElement | null>;
  minItemWidth?: number;
  rowHeight?: number;
  gap?: number;
  overscan?: number;
}

interface VirtualGridState {
  columns: number;
  startIndex: number;
  endIndex: number;
  offsetY: number;
  totalHeight: number;
}

export function useVirtualGrid({
  itemCount,
  containerRef,
  minItemWidth = 180,
  rowHeight = 236,
  gap = 16,
  overscan = 3,
}: UseVirtualGridOptions) {
  const [state, setState] = useState<VirtualGridState>({
    columns: 1,
    startIndex: 0,
    endIndex: Math.min(itemCount, 12),
    offsetY: 0,
    totalHeight: rowHeight,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const element = containerRef.current;
      const width = element?.clientWidth || window.innerWidth;
      const columns = Math.max(
        1,
        Math.floor((width + gap) / (minItemWidth + gap)),
      );
      const rowCount = Math.max(1, Math.ceil(itemCount / columns));
      const elementTop = element
        ? element.getBoundingClientRect().top + window.scrollY
        : 0;
      const viewportTop = window.scrollY;
      const viewportBottom = viewportTop + window.innerHeight;
      const startRow = clamp(
        Math.floor((viewportTop - elementTop) / rowHeight) - overscan,
        0,
        rowCount - 1,
      );
      const endRow = clamp(
        Math.ceil((viewportBottom - elementTop) / rowHeight) + overscan,
        startRow,
        rowCount - 1,
      );

      setState({
        columns,
        startIndex: startRow * columns,
        endIndex: Math.min(itemCount, (endRow + 1) * columns),
        offsetY: startRow * rowHeight,
        totalHeight: Math.max(rowHeight, rowCount * rowHeight),
      });
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    if (containerRef.current && resizeObserver) {
      resizeObserver.observe(containerRef.current);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [containerRef, gap, itemCount, minItemWidth, overscan, rowHeight]);

  return useMemo(() => state, [state]);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
