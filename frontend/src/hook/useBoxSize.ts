// useBoxSize.ts
import { useEffect, useState } from 'react';

type BoxSize = {
  borderWidth: number;
  borderHeight: number;
  contentWidth: number;
  contentHeight: number;
};

export function useBoxSize(el: HTMLElement | null) {
  const [size, setSize] = useState<BoxSize>({
    borderWidth: 0,
    borderHeight: 0,
    contentWidth: 0,
    contentHeight: 0,
  });

  useEffect(() => {
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      // border-box
      const borderW =
        (entry as any).borderBoxSize?.[0]?.inlineSize ??
        el.getBoundingClientRect().width;
      const borderH =
        (entry as any).borderBoxSize?.[0]?.blockSize ??
        el.getBoundingClientRect().height;

      // content-box
      const contentW =
        (entry as any).contentBoxSize
          ? Array.isArray((entry as any).contentBoxSize)
            ? (entry as any).contentBoxSize[0].inlineSize
            : (entry as any).contentBoxSize.inlineSize
          : entry.contentRect.width;
      const contentH =
        (entry as any).contentBoxSize
          ? Array.isArray((entry as any).contentBoxSize)
            ? (entry as any).contentBoxSize[0].blockSize
            : (entry as any).contentBoxSize.blockSize
          : entry.contentRect.height;

      setSize({
        borderWidth: Math.round(borderW),
        borderHeight: Math.round(borderH),
        contentWidth: Math.round(contentW),
        contentHeight: Math.round(contentH),
      });
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);

  return size;
}