import { useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { IconData } from '../data/icons';

interface IconCardProps {
  iconData: IconData;
}

// All available animations
const animationOptions = [
  { name: 'rotate', label: 'Rotate', icon: 'rotate_right' },
  { name: 'bounce', label: 'Bounce', icon: 'arrow_upward' },
  { name: 'shake', label: 'Shake', icon: 'vibration' },
  { name: 'pulse', label: 'Pulse', icon: 'radio_button_checked' },
  { name: 'flip', label: 'Flip', icon: 'flip' },
  { name: 'swing', label: 'Swing', icon: 'sync_alt' },
  { name: 'rubberBand', label: 'Rubber', icon: 'compress' },
  { name: 'tada', label: 'Tada', icon: 'celebration' },
  { name: 'wobble', label: 'Wobble', icon: 'waves' },
  { name: 'jello', label: 'Jello', icon: 'bubble_chart' },
  { name: 'heartBeat', label: 'Beat', icon: 'favorite' },
  { name: 'flash', label: 'Flash', icon: 'flash_on' },
  { name: 'fadeInOut', label: 'Fade', icon: 'gradient' },
  { name: 'zoomIn', label: 'Zoom', icon: 'zoom_in' },
  { name: 'slideUp', label: 'Slide', icon: 'upload' },
];

const animations: Record<string, (el: HTMLElement, speed: number) => gsap.core.Timeline | gsap.core.Tween> = {
  rotate: (el: HTMLElement, speed: number) => {
    return gsap.to(el, {
      rotation: 360,
      duration: 0.8 / speed,
      ease: "power2.inOut",
    });
  },
  bounce: (el: HTMLElement, speed: number) => {
    return gsap.to(el, {
      y: -12,
      duration: 0.3 / speed,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
    });
  },
  shake: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { x: -5, duration: 0.08 / speed })
      .to(el, { x: 5, duration: 0.08 / speed })
      .to(el, { x: -5, duration: 0.08 / speed })
      .to(el, { x: 5, duration: 0.08 / speed })
      .to(el, { x: 0, duration: 0.08 / speed });
    return tl;
  },
  pulse: (el: HTMLElement, speed: number) => {
    return gsap.to(el, {
      scale: 1.3,
      duration: 0.3 / speed,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
    });
  },
  flip: (el: HTMLElement, speed: number) => {
    return gsap.to(el, {
      rotationY: 360,
      duration: 0.6 / speed,
      ease: "power2.inOut",
    });
  },
  swing: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { rotation: 15, duration: 0.1 / speed })
      .to(el, { rotation: -10, duration: 0.1 / speed })
      .to(el, { rotation: 5, duration: 0.1 / speed })
      .to(el, { rotation: -5, duration: 0.1 / speed })
      .to(el, { rotation: 0, duration: 0.1 / speed });
    return tl;
  },
  rubberBand: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { scaleX: 1.25, scaleY: 0.75, duration: 0.1 / speed })
      .to(el, { scaleX: 0.75, scaleY: 1.25, duration: 0.1 / speed })
      .to(el, { scaleX: 1.15, scaleY: 0.85, duration: 0.1 / speed })
      .to(el, { scaleX: 0.95, scaleY: 1.05, duration: 0.1 / speed })
      .to(el, { scaleX: 1.05, scaleY: 0.95, duration: 0.1 / speed })
      .to(el, { scaleX: 1, scaleY: 1, duration: 0.1 / speed });
    return tl;
  },
  tada: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { scale: 0.9, rotation: -3, duration: 0.1 / speed })
      .to(el, { scale: 1.1, rotation: 3, duration: 0.1 / speed })
      .to(el, { rotation: -3, duration: 0.1 / speed })
      .to(el, { rotation: 3, duration: 0.1 / speed })
      .to(el, { rotation: -3, duration: 0.1 / speed })
      .to(el, { scale: 1, rotation: 0, duration: 0.1 / speed });
    return tl;
  },
  wobble: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { x: -5, rotation: -5, duration: 0.12 / speed })
      .to(el, { x: 10, rotation: 3, duration: 0.12 / speed })
      .to(el, { x: -10, rotation: -3, duration: 0.12 / speed })
      .to(el, { x: 10, rotation: 3, duration: 0.12 / speed })
      .to(el, { x: -5, rotation: -2, duration: 0.12 / speed })
      .to(el, { x: 0, rotation: 0, duration: 0.12 / speed });
    return tl;
  },
  jello: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { skewX: -12.5, skewY: -12.5, duration: 0.1 / speed })
      .to(el, { skewX: 6.25, skewY: 6.25, duration: 0.1 / speed })
      .to(el, { skewX: -3.125, skewY: -3.125, duration: 0.1 / speed })
      .to(el, { skewX: 1.5, skewY: 1.5, duration: 0.1 / speed })
      .to(el, { skewX: 0, skewY: 0, duration: 0.1 / speed });
    return tl;
  },
  heartBeat: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { scale: 1.3, duration: 0.15 / speed })
      .to(el, { scale: 1, duration: 0.15 / speed })
      .to(el, { scale: 1.3, duration: 0.15 / speed })
      .to(el, { scale: 1, duration: 0.15 / speed });
    return tl;
  },
  flash: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { opacity: 0, duration: 0.15 / speed })
      .to(el, { opacity: 1, duration: 0.15 / speed })
      .to(el, { opacity: 0, duration: 0.15 / speed })
      .to(el, { opacity: 1, duration: 0.15 / speed });
    return tl;
  },
  fadeInOut: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { opacity: 0.2, scale: 0.9, duration: 0.3 / speed })
      .to(el, { opacity: 1, scale: 1, duration: 0.3 / speed });
    return tl;
  },
  zoomIn: (el: HTMLElement, speed: number) => {
    return gsap.to(el, {
      scale: 1.4,
      duration: 0.3 / speed,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
    });
  },
  slideUp: (el: HTMLElement, speed: number) => {
    const tl = gsap.timeline();
    tl.to(el, { y: -10, opacity: 0, duration: 0.2 / speed })
      .to(el, { y: 0, opacity: 1, duration: 0.2 / speed });
    return tl;
  },
};

// Get 5 animation options for a given default animation
const getAnimationChoices = (defaultAnim: string): string[] => {
  const allAnims = Object.keys(animations);
  const choices: string[] = [defaultAnim];
  
  // Add 4 more unique animations
  for (const anim of allAnims) {
    if (choices.length >= 5) break;
    if (!choices.includes(anim)) {
      choices.push(anim);
    }
  }
  
  return choices;
};

export function IconCard({ iconData }: IconCardProps) {
  const iconRef = useRef<HTMLSpanElement>(null);
  const [selectedAnimation, setSelectedAnimation] = useState(iconData.animation);
  const [speed, setSpeed] = useState(1);
  const [weight, setWeight] = useState(300);
  const [copied, setCopied] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const animationChoices = getAnimationChoices(iconData.animation);

  const playAnimation = useCallback(() => {
    if (!iconRef.current || isAnimating) return;
    
    setIsAnimating(true);
    gsap.set(iconRef.current, { clearProps: "all" });
    
    const animationFn = animations[selectedAnimation];
    if (!animationFn) return;
    
    const tween = animationFn(iconRef.current, speed);
    
    tween.eventCallback("onComplete", () => {
      if (iconRef.current) {
        gsap.set(iconRef.current, { clearProps: "all" });
      }
      setIsAnimating(false);
    });
  }, [selectedAnimation, speed, isAnimating]);

  const getAnimationConfig = (animation: string, spd: number) => {
    const configs: Record<string, object> = {
      rotate: { rotation: 360, duration: 0.8 / spd, ease: "power2.inOut" },
      bounce: { y: -12, duration: 0.3 / spd, ease: "power2.out", yoyo: true, repeat: 1 },
      shake: { x: 5, duration: 0.1 / spd, ease: "power2.inOut", yoyo: true, repeat: 3 },
      pulse: { scale: 1.3, duration: 0.3 / spd, ease: "power2.out", yoyo: true, repeat: 1 },
      flip: { rotationY: 360, duration: 0.6 / spd, ease: "power2.inOut" },
      swing: { rotation: 15, duration: 0.1 / spd, ease: "power2.inOut", yoyo: true, repeat: 3 },
      rubberBand: { scaleX: 1.25, scaleY: 0.75, duration: 0.1 / spd, yoyo: true, repeat: 3 },
      tada: { scale: 1.1, rotation: 3, duration: 0.1 / spd, yoyo: true, repeat: 3 },
      wobble: { x: 10, rotation: 3, duration: 0.12 / spd, yoyo: true, repeat: 3 },
      jello: { skewX: -12.5, skewY: -12.5, duration: 0.1 / spd, yoyo: true, repeat: 2 },
      heartBeat: { scale: 1.3, duration: 0.15 / spd, yoyo: true, repeat: 2 },
      flash: { opacity: 0, duration: 0.15 / spd, yoyo: true, repeat: 2 },
      fadeInOut: { opacity: 0.2, scale: 0.9, duration: 0.3 / spd, yoyo: true, repeat: 1 },
      zoomIn: { scale: 1.4, duration: 0.3 / spd, yoyo: true, repeat: 1 },
      slideUp: { y: -10, duration: 0.2 / spd, yoyo: true, repeat: 1 },
    };
    return configs[animation] || configs.pulse;
  };

  const generateCode = () => {
    const animConfig = getAnimationConfig(selectedAnimation, speed);
    const animCode = `// IconMotion - Animated Icon Component
// Animation: ${selectedAnimation} | Speed: ${speed}x | Weight: ${weight}

import gsap from 'gsap';
import { useRef } from 'react';

function Animated${iconData.name.replace(/\s+/g, '')}Icon() {
  const iconRef = useRef(null);
  
  const animate = () => {
    // Reset any existing transforms
    gsap.set(iconRef.current, { clearProps: "all" });
    
    // Play ${selectedAnimation} animation
    gsap.to(iconRef.current, ${JSON.stringify(animConfig, null, 6)});
  };

  return (
    <span 
      ref={iconRef}
      className="material-symbols-outlined"
      style={{ 
        fontSize: '48px',
        fontVariationSettings: "'FILL' 0, 'wght' ${weight}, 'GRAD' 0, 'opsz' 48",
        cursor: 'pointer'
      }}
      onMouseEnter={animate}
    >
      ${iconData.icon}
    </span>
  );
}

export default Animated${iconData.name.replace(/\s+/g, '')}Icon;

/* 
  Don't forget to add Material Symbols to your HTML:
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
  
  And install GSAP:
  npm install gsap
*/`;
    return animCode;
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(generateCode());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getAnimationLabel = (animName: string): string => {
    const found = animationOptions.find(a => a.name === animName);
    return found ? found.label : animName;
  };

  return (
    <div className="group relative  rounded-2xl border border-blue-500 p-4 shadow-sm transition-all duration-300 hover:border-zinc-500">
      {/* Category Badge */}
      <div className="absolute top-3 right-3">
        <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider text-xs ">
          {iconData.category}
        </span>
      </div>

      {/* Icon Display */}
      <div className="flex flex-col items-center mb-4 ">
        <div className="w-16 h-16 flex items-center justify-center bg-gray-200 rounded-2xl mb-3 border border-gray-100 mt-8">
          <span
            ref={iconRef}
            className="material-symbols-outlined text-zinc-800 cursor-pointer transition-colors hover:text-zinc-600"
            style={{ 
              fontSize: '30px',
              fontVariationSettings: `'FILL' 0, 'wght' ${weight}, 'GRAD' 0, 'opsz' 48` 
            }}
            onMouseEnter={playAnimation}
          >
            {iconData.icon}
          </span>
        </div>
        
        <h3 className="text-sm font-semibold text-white text-center mb-1">{iconData.name}</h3>
        <code className="text-[10px] text-gray-400 font-mono">{iconData.icon}</code>
      </div>

      {/* Animation Selector - 5 Options */}
      <div className="mb-4">
        <label className="text-xs text-gray-400 font-medium mb-2 block">Animation Style</label>
        <div className="grid grid-cols-5 gap-1.5">
          {animationChoices.map((anim) => (
            <button
              key={anim}
              onClick={() => setSelectedAnimation(anim)}
              className={`relative flex flex-col items-center justify-center p-2 rounded-lg text-[10px] font-medium transition-all duration-200 cursor-pointer ${
                selectedAnimation === anim
                  ? 'bg-zinc-800 text-white shadow-md border-white border'
                  : 'bg-gray-100 text-zinc-600 hover:bg-gray-200'
              }`}
              title={getAnimationLabel(anim)}
            >
              <span 
                className="material-symbols-outlined mb-0.5" 
                style={{ fontSize: '14px' }}
              >
                {animationOptions.find(a => a.name === anim)?.icon || 'animation'}
              </span>
              <span className="truncate w-full text-center leading-tight">
                {getAnimationLabel(anim)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-1">
        {/* Speed Slider */}
        <div className="">
          <div className="flex justify-between items-center ">
            <label className="text-xs text-gray-500 font-medium flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>speed</span>
              Speed
            </label>
            <span className="text-xs font-bold text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full">{speed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-zinc-700 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-zinc-700 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
          />
        </div>

        {/* Weight/Thickness Slider */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs text-gray-500 font-medium flex items-center gap-1">
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>line_weight</span>
              Thickness
            </label>
            <span className="text-xs font-bold text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-full">{weight}</span>
          </div>
          <input
            type="range"
            min="100"
            max="700"
            step="100"
            value={weight}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-zinc-700 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md"
          />
        </div>

        {/* Copy Button */}
        <button
          onClick={copyCode}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-white text-sm font-medium rounded-xl transition-all duration-200 mt-4 ${
            copied 
              ? 'bg-green-600 hover:bg-green-700' 
              : 'bg-zinc-800 hover:bg-zinc-700'
          }`}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
            {copied ? 'check_circle' : 'content_copy'}
          </span>
          {copied ? 'Copied to Clipboard!' : 'Copy Code'}
        </button>
      </div>

      {/* Selected Animation Indicator */}
      <div className="mt-3">
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>info</span>
          <span>Hover on icon to preview <strong className="text-zinc-700">{getAnimationLabel(selectedAnimation)}</strong></span>
        </div>
      </div>
    </div>
  );
}
