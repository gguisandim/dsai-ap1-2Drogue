import type { ResolvedStageAmbientAnimation } from '../../stages/contracts';

/**
 * Minimal pose surface shared by Phaser images and test doubles. Rotations are
 * radians, matching Phaser, while authored amplitudes stay in degrees.
 */
export interface AmbientAnimationTarget {
  x: number;
  y: number;
  rotation: number;
  alpha: number;
}

interface BasePose {
  readonly x: number;
  readonly y: number;
  readonly rotation: number;
  readonly alpha: number;
}

interface AnimationBinding {
  readonly animation: ResolvedStageAmbientAnimation;
  readonly targets: readonly AmbientAnimationTarget[];
  readonly base: readonly BasePose[];
  readonly phase: number;
}

const DEGREES_TO_RADIANS = Math.PI / 180;
const TAU = Math.PI * 2;

const clamp = (value: number, min: number, max: number): number =>
  value < min ? min : value > max ? max : value;

export class AmbientAnimationController {
  private bindings: readonly AnimationBinding[];
  private isDisposed = false;

  constructor(bindings: readonly AnimationBinding[]) {
    this.bindings = bindings;
  }

  get activeCount(): number {
    return this.bindings.length;
  }

  get targetCount(): number {
    return this.bindings.reduce((total, binding) => total + binding.targets.length, 0);
  }

  get disposed(): boolean {
    return this.isDisposed;
  }

  /** Applies the pose for an absolute scene clock value in milliseconds. */
  applyAt(elapsedMs: number): number {
    if (this.isDisposed || !Number.isFinite(elapsedMs)) return 0;
    let applied = 0;
    for (const binding of this.bindings) {
      const { animation, targets, base, phase } = binding;
      const period = Math.max(200, animation.periodMs);
      const progress = (((elapsedMs % period) / period) + phase) % 1;
      const angle = progress * TAU;
      for (let index = 0; index < targets.length; index += 1) {
        const target = targets[index]!;
        const pose = base[index]!;
        switch (animation.kind) {
          case 'rotate':
            target.rotation = pose.rotation + animation.amplitude * progress * DEGREES_TO_RADIANS;
            break;
          case 'swing':
            target.rotation = pose.rotation +
              animation.amplitude * Math.sin(angle) * DEGREES_TO_RADIANS;
            break;
          case 'bob':
            target.y = pose.y + animation.amplitude * Math.sin(angle);
            break;
          case 'flicker':
            target.alpha = clamp(
              pose.alpha * (1 - animation.amplitude * (0.5 - 0.5 * Math.cos(angle))),
              0,
              1,
            );
            break;
        }
        applied += 1;
      }
    }
    return applied;
  }

  /** Restores every target to the pose captured at creation. */
  restore(): void {
    for (const binding of this.bindings) {
      binding.targets.forEach((target, index) => {
        const pose = binding.base[index]!;
        target.x = pose.x;
        target.y = pose.y;
        target.rotation = pose.rotation;
        target.alpha = pose.alpha;
      });
    }
  }

  /** Restores base poses and releases every binding. */
  dispose(): void {
    if (this.isDisposed) return;
    this.restore();
    this.bindings = Object.freeze([]);
    this.isDisposed = true;
  }
}

const groupPhases = (
  animations: readonly ResolvedStageAmbientAnimation[],
): ReadonlyMap<string, number> => {
  const phases = new Map<string, number>();
  for (const animation of animations) {
    if (!animation.syncGroup || phases.has(animation.syncGroup)) continue;
    phases.set(animation.syncGroup, animation.phase ?? 0);
  }
  return phases;
};

/**
 * Builds one controller for all animations that have at least one live target.
 * Targets are grouped by decoration id so authored animations stay data-only.
 */
export const createAmbientAnimationController = (
  animations: readonly ResolvedStageAmbientAnimation[],
  targetsByDecoration: ReadonlyMap<string, readonly AmbientAnimationTarget[]>,
): AmbientAnimationController | undefined => {
  if (animations.length === 0) return undefined;
  const phases = groupPhases(animations);
  const bindings: AnimationBinding[] = [];
  for (const animation of animations) {
    const targets = targetsByDecoration.get(animation.decorationId);
    if (!targets || targets.length === 0) continue;
    bindings.push({
      animation,
      targets,
      base: Object.freeze(targets.map(target => Object.freeze({
        x: target.x,
        y: target.y,
        rotation: target.rotation,
        alpha: target.alpha,
      }))),
      phase: animation.syncGroup
        ? (phases.get(animation.syncGroup) ?? 0)
        : (animation.phase ?? 0),
    });
  }
  if (bindings.length === 0) return undefined;
  return new AmbientAnimationController(Object.freeze(bindings));
};
