---
name: react-bits
description: "Rich library of animated React components, interactive 3D elements, fluid carousels, text animations, and micro-interactions from React Bits (DavidHDev/react-bits). Use this skill whenever implementing modern animations, rotating photo galleries, rolling carousels, 3D cards, particle backgrounds, smooth hover effects, or engaging interactive UI components in React, Tailwind, and Vite."
---

# React Bits Animation & Component System

React Bits is a curated collection of lightweight, high-performance animated components and visual effects built for React, Tailwind CSS, and modern web applications.

## Reference Directory

All source components and reference implementations are available locally in:
`file:///.agents/skills/react-bits/references/`

Subcategories:
- `Animations/`: AnimatedContent, BlobCursor, GlareHover, GradualBlur, ImageTrail, LaserFlow, Magnet, MetaBalls, OrbitImages, PixelTransition, RippleDistortion, ScrollExpand, ShapeBlur, SplashCursor, StarBorder, StickerPeel, SwarmCursor.
- `Backgrounds/`: Aurora, GridMotion, Hyperspeed, Iridescence, LetterGlitch, LiquidChrome, Particles, PixelBlast, Squares, Threads, Waves.
- `Components/`: AccordionGallery, AnimatedList, BounceCards, CardNav, CardSwap, Carousel, CircularCarousel, CircularGallery, Counter, DepthCarousel, Dock, DomeGallery, ElasticSlider, FlexCarousel, FlowingMenu, FluidGlass, HoloCard, InfiniteMenu, InfiniteSpiral, Lanyard, MagicBento, Masonry, ModelViewer, MorphSlider, PixelCard, RollingGallery, ShinyText, SpotlightCard, Stack, StarRating, Stepper, TiltedCard, TrueFocus, WaveMenu.
- `Micro/`: Cursor follower, sound effects, micro interactions.
- `TextAnimations/`: BlurText, CountUp, DecryptedText, FadeText, FuzzyText, GradientText, SplitText, ShinyText, TrueFocus, VariableProximity, WaveText.

## Best Practices for Landing Pages

1. **Photo Carousel / Rolling Gallery**:
   - Use `RollingGallery`, `CircularGallery`, `FlexCarousel`, or smooth auto-scrolling marquee (`LogoLoop` / `InfiniteMenu`) for showcasing clinic photos, pets, and environments with smooth infinite loop or touch swipe.
2. **Interactive 3D / Tilted Cards**:
   - Use `TiltedCard` or `SpotlightCard` for services and highlights (e.g. Vaccination, Clinical Care, Exotic Pets) to create tactile depth without performance overhead.
3. **Smooth Scroll & Reveal**:
   - Use `AnimatedContent` or `FadeContent` with scroll triggers to create polished entry animations as the user scrolls.
4. **Mobile Performance**:
   - Ensure animations respect `prefers-reduced-motion` and optimize for mobile devices (touch-friendly, lightweight GPU transforms `translate3d`, `scale`).

