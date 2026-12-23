"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, ViewTransition, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { HEIGHT, NEAR, OBJECTS, TABLE_WIDTH } from "./objects";
import type { StoryId } from "./stories";

/** Each movement is one picture with this many frames, in rows of COLUMNS. */
const FRAMES = 14;
const COLUMNS = 7;

const movements = new Map<StoryId, Promise<HTMLImageElement>>();

function loadMovement(id: StoryId) {
  let movement = movements.get(id);
  if (!movement) {
    const image = new window.Image();
    image.src = `/images/objects/${id}-move.webp`;
    movement = image.decode().then(() => image);
    // A failed download may be tried again next time.
    movement.catch(() => movements.delete(id));
    movements.set(id, movement);
  }
  return movement;
}

/** A project's object. Awake it does its thing, and at rest it goes back, from wherever it was. */
function Thing({ id, isAwake }: { id: StoryId; isAwake: boolean }) {
  const { width, duration } = OBJECTS[id];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    // Fetched while the page is idle, so the first hover answers at once. Touch screens never need it.
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const timer = setTimeout(() => loadMovement(id).catch(() => {}), 600);
    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    const target = isAwake ? 1 : 0;
    if (progress.current === target) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let request = 0;
    let isStale = false;

    const run = (image: HTMLImageElement) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (isStale || !canvas || !context) return;
      let last = performance.now();
      const draw = (now: number) => {
        // Going back is quicker than going.
        const change = Math.max(0, now - last) / (target ? duration : -duration / 1.5);
        last = now;
        progress.current = Math.min(1, Math.max(0, progress.current + change));
        const frame = Math.round(progress.current * (FRAMES - 1));
        context.clearRect(0, 0, width, HEIGHT);
        context.drawImage(
          image,
          (frame % COLUMNS) * width,
          Math.floor(frame / COLUMNS) * HEIGHT,
          width,
          HEIGHT,
          0,
          0,
          width,
          HEIGHT,
        );
        // From here on the canvas takes the still picture's place.
        canvas.dataset.drawn = "";
        if (progress.current !== target) request = requestAnimationFrame(draw);
      };
      request = requestAnimationFrame(draw);
    };
    // Without its movement the object simply stands still.
    loadMovement(id).then(run, () => {});

    return () => {
      isStale = true;
      cancelAnimationFrame(request);
    };
  }, [id, isAwake, width, duration]);

  return (
    <span aria-hidden className="absolute inset-0">
      <canvas ref={canvasRef} width={width} height={HEIGHT} className="peer absolute inset-0 size-full" />
      <Image
        src={`/images/objects/${id}.webp`}
        width={width}
        height={HEIGHT}
        alt=""
        unoptimized
        loading="eager"
        draggable={false}
        className="size-full peer-data-drawn:invisible"
      />
    </span>
  );
}

/** How the pictures are framed: the middle of the foot from the left and the top, in shares of each picture. */
const NEAR_FOOT = { x: 0.4435, y: 0.779 };
const FOOT_Y = 0.79;
/** The close-up shows this much of what the small picture shows, top to bottom. */
const NEAR_SHARE = 0.915;

const percent = (share: number) => `${share * 100}%`;

/**
 * The frame an object travels in. It cuts the small picture the way the close-up is cut, so the
 * object is in the same spot in both, and one turns into the other without a double.
 */
function frameStyle(id: StoryId) {
  const { width, left, foot } = OBJECTS[id];
  // In units of the small picture's width.
  const frameWidth = (NEAR_SHARE * HEIGHT * NEAR.width) / NEAR.height / width;
  const frameLeft = (foot - left) / ((width / TABLE_WIDTH) * 100) - NEAR_FOOT.x * frameWidth;
  // In units of its height.
  const frameTop = FOOT_Y - NEAR_FOOT.y * NEAR_SHARE;
  return {
    frame: {
      left: percent(frameLeft),
      top: percent(frameTop),
      width: percent(frameWidth),
      height: percent(NEAR_SHARE),
    },
    picture: {
      left: percent(-frameLeft / frameWidth),
      top: percent(-frameTop / NEAR_SHARE),
      width: percent(1 / frameWidth),
      height: percent(1 / NEAR_SHARE),
    },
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
  const { frame, picture } = frameStyle(id);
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
        style={{ "--ratio": OBJECTS[id].width / HEIGHT } as CSSProperties}
      >
        <ViewTransition
          name={isTravelling ? `thing-${id}` : undefined}
          share="thing"
          default="none"
        >
          <span className="pointer-events-none absolute" style={frame}>
            <span className="absolute" style={picture}>
              <Thing id={id} isAwake={isHovered || isFocused} />
            </span>
          </span>
        </ViewTransition>
      </span>
      {children}
    </Link>
  );
}
