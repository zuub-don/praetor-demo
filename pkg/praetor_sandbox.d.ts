/* tslint:disable */
/* eslint-disable */

/**
 * The WASM-exposed simulation controller.
 */
export class Simulation {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Get list of registered invariants as JSON.
     */
    get_invariants(): string;
    /**
     * Get the seed.
     */
    get_seed(): bigint;
    /**
     * Check if simulation is finished.
     */
    is_finished(): boolean;
    /**
     * Create a new simulation with the given seed and max operations.
     */
    constructor(seed: bigint, max_ops: bigint);
    /**
     * Run N steps at once. Returns final snapshot JSON.
     */
    run_batch(n: number): string;
    /**
     * Get current state as JSON.
     */
    snapshot(): string;
    /**
     * Execute one simulation step. Returns a JSON snapshot of the current state.
     */
    step(): string;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_simulation_free: (a: number, b: number) => void;
    readonly simulation_get_invariants: (a: number) => [number, number];
    readonly simulation_get_seed: (a: number) => bigint;
    readonly simulation_is_finished: (a: number) => number;
    readonly simulation_new: (a: bigint, b: bigint) => number;
    readonly simulation_run_batch: (a: number, b: number) => [number, number];
    readonly simulation_snapshot: (a: number) => [number, number];
    readonly simulation_step: (a: number) => [number, number];
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
