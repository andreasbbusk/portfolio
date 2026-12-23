"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { FOOT, FRAME, OBJECTS, PLACES } from "./objects";
import type { StoryId } from "./stories";

type ThingProps = {
  id: keyof typeof OBJECTS;
  isAwake?: boolean;
  isLazy?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** An object in its frame. Awake it does its thing, and at rest it goes back, from wherever it was. */
export function Thing({ id, isAwake = false, isLazy, className, style }: ThingProps) {
  const { duration, layers } = OBJECTS[id];
  const frameRef = useRef<HTMLSpanElement>(null);
  const animations = useRef<Animation[]>(null);

  useEffect(() => {
    if (!isAwake && !animations.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    animations.current ??= [...frameRef.current!.children].flatMap((layer, index) => {
      const { moves } = layers[index];
      return moves ? layer.animate(moves, { duration, fill: "both" }) : [];
    });
    for (const animation of animations.current) {
      // Going back is quicker than going.
      animation.updatePlaybackRate(isAwake ? 1 : -1.5);
      // From the very start, playing backwards would jump to the end.
      if (isAwake || Number(animation.currentTime) > 0) animation.play();
    }
  }, [isAwake, layers, duration]);

  return (
    <span ref={frameRef} aria-hidden className={cn("pointer-events-none block aspect-[1080/1140]", className)} style={style}>
      {layers.map(({ src, slice, box: [left, top, width, height], moves, origin }, index) => {
        const box = {
          left: `${(left / FRAME.width) * 100}%`,
          top: `${(top / FRAME.height) * 100}%`,
          width: `${(width / FRAME.width) * 100}%`,
          height: `${(height / FRAME.height) * 100}%`,
        };
        return (
          <span
            key={index}
            className="absolute inset-0"
            style={{
              transformOrigin: origin,
              transform: moves?.[0].transform as string,
              opacity: moves?.[0].opacity as number,
            }}
          >
            {src ? (
              <Image
                src={`/images/objects/${src}.webp`}
                width={width}
                height={height}
                alt=""
                unoptimized
                loading={isLazy ? "lazy" : "eager"}
                draggable={false}
                className="absolute max-w-none"
                style={box}
              />
            ) : (
              <span
                className="absolute rounded-full"
                style={{ ...box, background: `conic-gradient(${slice} 118.8deg, transparent 119.3deg)` }}
              />
            )}
          </span>
        );
      })}
    </span>
  );
}

/** The object at the top of its own page. It does its thing once, when it has arrived. */
export function ArrivingThing({ id, className }: Pick<ThingProps, "id" | "className">) {
  const [isAwake, setIsAwake] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAwake(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return <Thing id={id} isAwake={isAwake} className={className} />;
}

/** A table is twice as wide as it is high. A place on it has this share of its height, and the foot is this far down. */
const PLACE_HEIGHT = 53;
const FOOT_Y = 79;
/** A frame has this share of a place's height. */
const FRAME_HEIGHT = 91.5;

/** Puts the frame so the foot is in its spot, in percent of the place. */
function frameStyle(id: StoryId) {
  const { width, left, foot } = PLACES[id];
  const frameWidth = ((FRAME_HEIGHT / 100) * (PLACE_HEIGHT / 2) * FRAME.width) / FRAME.height / width;
  return {
    left: `${((foot - left) / width) * 100 - FOOT.x * frameWidth}%`,
    top: `${FOOT_Y - (FOOT.y * FRAME_HEIGHT) / 100}%`,
    width: `${frameWidth * 100}%`,
  };
}

type ThingLinkProps = Omit<ComponentProps<typeof Link>, "href" | "id"> & {
  id: StoryId;
  /** Places the object. Needs a width, for which `--ratio` holds the object's width per height. */
  thingClassName?: string;
  /**
   * Whether the object travels between this link and its project's page: always, or only once the
   * link is followed. Pages with another way to the same project need the latter.
   */
  travels?: "always" | "followed";
  children: ReactNode;
};

/** A link to a project. Its object reacts wherever on the link the pointer or the keyboard is. */
export function ThingLink({ id, thingClassName, travels, onClick, children, ...props }: ThingLinkProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);
  const isTravelling = travels === "always" || (travels === "followed" && isFollowed);

  return (
    <Link
      {...props}
      href={`/${id}`}
      onClick={(event) => {
        onClick?.(event);
        setIsFollowed(true);
      }}
      onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={(event) => setIsFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setIsFocused(false)}
    >
      <span
        className={cn("relative block aspect-(--ratio)", thingClassName)}
        style={{ "--ratio": (PLACES[id].width * 2) / PLACE_HEIGHT } as CSSProperties}
      >
        <ViewTransition name={isTravelling ? `thing-${id}` : undefined} share="thing" default="none">
          <Thing id={id} isAwake={isHovered || isFocused} className="absolute" style={frameStyle(id)} />
        </ViewTransition>
      </span>
      {children}
    </Link>
  );
}
