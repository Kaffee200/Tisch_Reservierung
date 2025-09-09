import { useState, useCallback } from 'react';

export function useToggle(
	initial = false
): [boolean, () => void, () => void, (value: boolean) => void, () => void] {
	const [state, setState] = useState(initial);
	const toggle = useCallback(() => setState((s) => !s), []);
	const open = useCallback(() => setState(true), []);
	const set = useCallback((v: boolean) => setState(v), []);
	const close = useCallback(() => setState(false), []);
	return [state, toggle, open, set, close];
}
