import React from 'react'

const css = `
@keyframes offer-scroll { to { transform: translateX(-50%); } }
.offer-track { animation: offer-scroll 25s linear infinite; }
@media (hover: hover) { .offer-strip:hover .offer-track { animation-play-state: paused; } }
@media (prefers-reduced-motion: reduce) { .offer-track { animation: none; } }
`

// One half of the track. Two identical halves make the loop seamless.
const Group = ({ hidden }) => (
    <div className='flex shrink-0' aria-hidden={hidden}>
        {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className='whitespace-nowrap px-4 font-semibold sm:px-6' aria-hidden={i > 0 || undefined}>
                New Year Special Offer • <span className='italic'>FLAT 20% Off</span>
            </span>
        ))}
    </div>
)

const OfferStrip = () => (
    <div className='offer-strip flex h-[5vh] max-h-12 min-h-8 items-center overflow-hidden bg-turf-lit text-xs text-cream sm:text-sm lg:text-base'>
        <style>{css}</style>
        <div className='offer-track flex w-max'>
            <Group />
            <Group hidden />
        </div>
    </div>
)

export default OfferStrip