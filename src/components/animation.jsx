const [pullDistance, setPullDistance] = useState(0);
    const releaseTimer = useRef(null);
    const animationFrame = useRef(null);
    const lastDelta = useRef(0);

    function handleWheel(event) {
        const list = event.currentTarget;

        if (releaseTimer.current) {
            clearTimeout(releaseTimer.current);
        }

        if (animationFrame.current) {
            cancelAnimationFrame(animationFrame.current);
        }

        lastDelta.current = event.deltaY;

        if (list.scrollTop <= 0 && event.deltaY < 0) {
            event.preventDefault();

            setPullDistance((current) =>
                Math.min(current + Math.abs(event.deltaY) * 0.2, 30)
            );
        } else if (pullDistance > 0 && event.deltaY > 0) {
            setPullDistance((current) =>
                Math.max(current - event.deltaY * 0.2, 0)
            );
        }

        releaseTimer.current = setTimeout(() => {
            if (lastDelta.current !== event.deltaY) {
                return;
            }

            let startTime = null;
            let startDistance = pullDistance;

            function release(timestamp) {
                if (!startTime) {
                    startTime = timestamp;
                }

                const progress = Math.min((timestamp - startTime) / 300, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                setPullDistance(startDistance * (1 - eased));

                if (progress < 1) {
                    animationFrame.current =
                        requestAnimationFrame(release);
                } else {
                    setPullDistance(0);
                }
            }

            animationFrame.current = requestAnimationFrame(release);
        }, 180);
    }