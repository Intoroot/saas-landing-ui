/**
 * The logo's sails at sea, drawn behind the sign-up form.
 * All tones come from the panel color, so it follows the theme and accent.
 */
export function Sea() {
  const wave = (depth: number) => `color-mix(in srgb, var(--sky) ${depth}%, black)`
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[31rem] w-full sm:h-full">
      <circle cx="930" cy="330" r="250" fill="#fff" opacity="0.05" />
      <circle cx="930" cy="330" r="150" fill="#fff" opacity="0.07" />
      <g transform="translate(790 215) scale(0.42)">
        <path d="M405 270V850H120C278 716 378 516 405 270Z" fill="#fff" opacity="0.92" />
        <path d="M405 270V850H330C382 690 402 480 405 270Z" fill="var(--panel)" opacity="0.16" />
        <path d="M452 440C468 622 560 760 716 850H452Z" fill="#fff" opacity="0.42" />
      </g>
      <g className="animate-[swell_7s_ease-in-out_infinite]">
        <path d="M-20 548C140 520 270 522 430 548S750 574 910 548 1130 530 1220 542V740H-20Z" fill={wave(84)} />
      </g>
      <g className="animate-[swell_7s_ease-in-out_-2.5s_infinite]">
        <path d="M-20 598C130 574 300 580 450 602S780 624 960 598 1160 588 1220 594V740H-20Z" fill={wave(70)} />
      </g>
      <g className="animate-[swell_7s_ease-in-out_-4.5s_infinite]">
        <path d="M-20 650C180 626 330 636 510 654S900 666 1220 640V740H-20Z" fill={wave(57)} />
      </g>
    </svg>
  )
}
