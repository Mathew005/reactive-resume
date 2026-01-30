import { useEffect, useCallback, useState } from "react";

/**
 * Hook that handles mobile keyboard visibility by scrolling focused inputs into view.
 * Uses the Visual Viewport API to detect keyboard presence and adjusts accordingly.
 */
export function useKeyboardAdjust() {
	const scrollIntoViewOnFocus = useCallback((e: FocusEvent) => {
		const target = e.target as HTMLElement;
		
		// Only handle input elements
		if (!target || !["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
			return;
		}

		// Only apply on mobile devices
		if (window.innerWidth >= 768) {
			return;
		}

		// Wait for keyboard animation to complete
		setTimeout(() => {
			target.scrollIntoView({ 
				block: "center", 
				behavior: "smooth" 
			});
		}, 300);
	}, []);

	useEffect(() => {
		// Add focus listener to capture all input focus events
		document.addEventListener("focusin", scrollIntoViewOnFocus);

		return () => {
			document.removeEventListener("focusin", scrollIntoViewOnFocus);
		};
	}, [scrollIntoViewOnFocus]);
}

/**
 * Hook that returns the current keyboard height using Visual Viewport API.
 */
export function useKeyboardHeight() {
	const [keyboardHeight, setKeyboardHeight] = useState(0);

	useEffect(() => {
		const viewport = window.visualViewport;
		if (!viewport) return;

		const handleResize = () => {
			// Calculate keyboard height as difference between window and visual viewport
			const keyboardH = window.innerHeight - viewport.height;
			// Only consider it a keyboard if height difference is significant (> 100px)
			setKeyboardHeight(keyboardH > 100 ? keyboardH : 0);
		};

		viewport.addEventListener("resize", handleResize);
		viewport.addEventListener("scroll", handleResize);

		return () => {
			viewport.removeEventListener("resize", handleResize);
			viewport.removeEventListener("scroll", handleResize);
		};
	}, []);

	return keyboardHeight;
}
