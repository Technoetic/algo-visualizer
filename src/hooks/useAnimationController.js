import { useRef, useEffect, useCallback } from "react";
import { AnimationController } from "../animation/AnimationController.js";
import { useAlgorithm } from "../context/AlgorithmContext.jsx";

export function useAnimationController() {
	const { steps, currentStep, setCurrentStep, isPlaying, setIsPlaying, speed, mode, setBubbleDone } =
		useAlgorithm();
	const controller = useRef(new AnimationController());
	const stepRef = useRef(currentStep);
	const modeRef = useRef(mode);

	useEffect(() => { stepRef.current = currentStep; }, [currentStep]);
	useEffect(() => { modeRef.current = mode; }, [mode]);

	useEffect(() => {
		if (!isPlaying) {
			controller.current.cancel();
			return;
		}
		controller.current.schedule(
			steps,
			stepRef,
			(idx, done) => {
				setCurrentStep(idx);
				if (done) {
					setIsPlaying(false);
					if (modeRef.current === "bubble") {
						setBubbleDone(true);
					}
				}
			},
			speed,
		);
		return () => controller.current.cancel();
	}, [isPlaying, speed, steps, setCurrentStep, setIsPlaying, setBubbleDone]);

	const play = useCallback(() => setIsPlaying(true), [setIsPlaying]);
	const pause = useCallback(() => setIsPlaying(false), [setIsPlaying]);
	const stepForward = useCallback(() => {
		if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1);
	}, [currentStep, steps.length, setCurrentStep]);
	const stepBack = useCallback(() => {
		if (currentStep > 0) setCurrentStep((s) => s - 1);
	}, [currentStep, setCurrentStep]);

	return { play, pause, stepForward, stepBack };
}
