interface Position {
  readonly x: number;
  readonly y: number;
}

export function sampleSpatialAudio(
  source: Position & { readonly radius: number },
  listener: Position,
  volume: number,
): { gain: number; pan: number } {
  if (!Number.isFinite(source.radius) || source.radius <= 0 || !Number.isFinite(volume) || volume <= 0) {
    return { gain: 0, pan: 0 };
  }
  const dx = source.x - listener.x;
  const distance = Math.hypot(dx, source.y - listener.y) / source.radius;
  const proximity = Math.max(0, 1 - distance);
  return {
    gain: volume * proximity * proximity,
    pan: Math.max(-1, Math.min(1, dx / source.radius)),
  };
}
