"use client";

import { useRef, useState, useEffect, useCallback, ReactNode } from "react";

const DRAG_THRESHOLD_PX = 5;
const SCROLL_SPEED = 1.5;

export default function HorizontalCarousel({
    children,
    className = "",
    loading = false,
}: {
    children: ReactNode;
    className?: string;
    loading?: boolean;
}) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(true);

    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const scrollLeftAtStartRef = useRef(0);
    const rafIdRef = useRef<number | null>(null);
    const lastPageXRef = useRef(0);

    const handleScroll = useCallback(() => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeft(scrollLeft > 0);
            setShowRight(scrollLeft < scrollWidth - clientWidth - 5);
        }
    }, []);

    useEffect(() => {
        handleScroll();
        window.addEventListener("resize", handleScroll);
        return () => window.removeEventListener("resize", handleScroll);
    }, [children, handleScroll]);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { clientWidth } = scrollRef.current;
            const scrollAmount = direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    const dragLoop = useCallback(() => {
        if (!scrollRef.current || !isDraggingRef.current) {
            rafIdRef.current = null;
            return;
        }
        const walk = (lastPageXRef.current - startXRef.current) * SCROLL_SPEED;
        scrollRef.current.style.scrollSnapType = "none";
        scrollRef.current.scrollLeft = scrollLeftAtStartRef.current - walk;
        rafIdRef.current = requestAnimationFrame(dragLoop);
    }, []);

    const onMouseDown = (e: React.MouseEvent) => {
        if (e.button !== 0) return;
        isDraggingRef.current = true;
        startXRef.current = e.pageX;
        lastPageXRef.current = e.pageX;
        scrollLeftAtStartRef.current = scrollRef.current?.scrollLeft ?? 0;
        rafIdRef.current = requestAnimationFrame(dragLoop);
    };

    const onDocMouseMove = useCallback((e: MouseEvent) => {
        if (!isDraggingRef.current) return;
        e.preventDefault();
        lastPageXRef.current = e.pageX;
    }, []);

    const endDragRef = useRef<() => void>(() => {});

    const onDocMouseUpStable = useCallback(() => {
        endDragRef.current();
    }, []);

    useEffect(() => {
        endDragRef.current = () => {
            if (!isDraggingRef.current) return;
            isDraggingRef.current = false;
            if (rafIdRef.current != null) {
                cancelAnimationFrame(rafIdRef.current);
                rafIdRef.current = null;
            }
            document.removeEventListener("mousemove", onDocMouseMove, true);
            document.removeEventListener("mouseup", onDocMouseUpStable, true);
            document.body.style.removeProperty("user-select");
            if (scrollRef.current) {
                scrollRef.current.style.scrollSnapType = "";
            }
        };
    });

    useEffect(() => {
        return () => {
            if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
            document.removeEventListener("mousemove", onDocMouseMove, true);
            document.removeEventListener("mouseup", onDocMouseUpStable, true);
        };
    }, [onDocMouseMove, onDocMouseUpStable]);

    const onMouseDownCapture = (e: React.MouseEvent) => {
        if (e.button !== 0) return;
        document.addEventListener("mousemove", onDocMouseMove, { capture: true });
        document.addEventListener("mouseup", onDocMouseUpStable, { capture: true });
        document.body.style.userSelect = "none";
    };

    const onClickCapture = (e: React.MouseEvent) => {
        const moved = Math.abs(lastPageXRef.current - startXRef.current);
        if (moved > DRAG_THRESHOLD_PX) {
            e.preventDefault();
            e.stopPropagation();
        }
    };

    return (
        <div className="relative group/carousel -mx-4 px-4 sm:mx-0 sm:px-0">
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                onMouseDown={onMouseDown}
                onMouseDownCapture={onMouseDownCapture}
                onClickCapture={onClickCapture}
                className={`flex overflow-x-auto pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] cursor-grab active:cursor-grabbing select-none touch-pan-x ${className}`}
                style={{ WebkitOverflowScrolling: "touch" }}
            >
                {children}
                {loading && (
                    <div className="shrink-0 snap-start flex items-center justify-center min-w-[120px] pr-4">
                        <div
                            className="w-10 h-10 rounded-full border-2 border-white/30 border-t-white animate-spin"
                            aria-label="Loading more"
                        />
                    </div>
                )}
            </div>

            {/* Controls */}
            {showLeft && (
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-6 top-1/2 -translate-y-1/2 -mt-4 w-12 h-12 rounded-full glass bg-black/60 backdrop-blur-md text-white hidden md:flex items-center justify-center hover:bg-white/20 transition-all opacity-0 group-hover/carousel:opacity-100 z-20 border border-white/20 shadow-xl"
                    aria-label="Scroll left"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                </button>
            )}
            {showRight && (
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-6 top-1/2 -translate-y-1/2 -mt-4 w-12 h-12 rounded-full glass bg-black/60 backdrop-blur-md text-white hidden md:flex items-center justify-center hover:bg-white/20 transition-all opacity-0 group-hover/carousel:opacity-100 z-20 border border-white/20 shadow-xl"
                    aria-label="Scroll right"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </button>
            )}
        </div>
    );
}
