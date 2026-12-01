export interface PanelBounds {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export function layoutStack(heights: readonly number[], padding: number, gap: number) {
  let offset = padding;
  const tops = heights.map(height => {
    const top = offset;
    offset += height + gap;
    return top;
  });
  return { tops, height: offset + padding - (heights.length ? gap : 0) };
}

export function layoutButtonRow(bounds: PanelBounds, count: number, gap: number) {
  if (count < 1) return [];
  const width = (bounds.width - gap * (count - 1)) / count;
  return Array.from({ length: count }, (_, index) => ({
    x: bounds.x + width / 2 + index * (width + gap),
    y: bounds.y + bounds.height / 2,
    width,
    height: bounds.height,
  }));
}
