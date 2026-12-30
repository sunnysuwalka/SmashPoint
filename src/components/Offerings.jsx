import React from 'react'
import { Link } from 'react-router-dom'
import { BiChevronRight } from 'react-icons/bi'

import cricketcourt from "../assets/cricket court.png"
import pickleballcourt from "../assets/pickleball court.png"
import cafe from "../assets/cafe.png"
import ball from "../assets/ball-image-cutout.png"
import bat from "../assets/bat-image-cutout.png"
import drink from "../assets/drinks-image-cutout.png"

// Top-view line drawings, one per space
const marks = {
    cricket: (
        <>
            <ellipse cx='60' cy='40' rx='57' ry='37' />
            <rect x='52' y='18' width='16' height='44' />
            <path d='M48 26h24M48 54h24' />
        </>
    ),
    pickleball: (
        <>
            <rect x='4' y='10' width='112' height='60' />
            <path d='M60 4v72M42 10v60M78 10v60M4 40h38M78 40h38' />
        </>
    ),
    cafe: (
        <>
            <circle cx='60' cy='40' r='24' />
            <circle cx='60' cy='40' r='9' />
            <path d='M69 37c8-2 8 9-1 7M22 26v28M98 26v28' />
        </>
    ),
}

const spaces = [
    {
        id: 'cricket',
        name: 'Cricket Turf',
        line: 'Get your squad together.',
        text: 'Pad up for a proper match or a few quick overs after work. Bring your team and settle the rivalry.',
        action: 'Book the turf',
        to: '/booking/turf',
        img: cricketcourt,
        cutout: bat,
        image: 'Wide evening shot of the turf under floodlights, batter mid-swing, net visible around the ground.',
    },
    {
        id: 'pickleball',
        name: 'Pickleball',
        line: 'Easy to start, hard to stop.',
        text: 'Small court, quick rallies. A good game whether it’s your first time or your fiftieth.',
        action: 'Book a court',
        to: '/booking/pickleball',
        img: pickleballcourt,
        cutout: ball,
        image: 'Low angle from the net: two players in a doubles rally, paddle and ball in sharp focus.',
    },
    {
        id: 'cafe',
        name: 'Café',
        line: 'Stay after the last ball.',
        text: 'Cool down, grab a bite and replay that catch you swear you took.',
        action: 'Visit the café',
        to: '/cafe',
        img: cafe,
        cutout: drink,
        image: 'Friends in sports kit around a table with cold drinks and snacks, warm lights, court blurred behind.',
    },
]

const Offerings = () => (
    <section id='offerings' className='relative scroll-mt-12 overflow-hidden bg-cream px-4 py-14 text-turf-deep sm:px-6 sm:py-20 lg:px-8'>
        <div className='mx-auto max-w-6xl'>
            <h2 className='max-w-xl text-balance font-jost text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl'>
                Two ways to play, one place to hang out.
            </h2>

            {/* Placed against the section. Position and size are both percentages, so they scale together */}
            <img src={bat} alt='' aria-hidden='true' className='pointer-events-none absolute right-0 top-[8%] w-[45%] max-w-md opacity-20 md:w-[28%]' />
            <img src={ball} alt='' aria-hidden='true' className='pointer-events-none absolute left-[20%] top-[43%] w-[35%] max-w-md opacity-20 md:w-[28%]' />
            <img src={drink} alt='' aria-hidden='true' className='pointer-events-none absolute right-[3%] top-[70%] w-[45%] max-w-md opacity-20 md:w-[28%]' />

            <div className='mt-10 space-y-14 sm:mt-14 sm:space-y-16 md:space-y-20 lg:space-y-24'>
                {spaces.map((s, i) => (
                    <article key={s.id} className='grid items-center gap-6 sm:gap-8 md:grid-cols-2 lg:gap-14'>
                        <div className={i % 2 ? 'md:order-2' : ''}>
                            <img src={s.img} alt={s.image} className='aspect-[4/3] w-full rounded-2xl border-2 border-turf/50 object-cover' />
                        </div>
                        {/* Sits above the faded cutouts on phones so the text stays clear */}
                        <div className='relative md:static'>
                            <svg viewBox='0 0 120 80' aria-hidden='true' className='w-20 fill-none stroke-turf stroke-2 lg:w-28'>
                                {marks[s.id]}
                            </svg>
                            <h3 className='mt-4 font-jost text-2xl font-semibold sm:mt-5 lg:text-3xl'>{s.name}</h3>
                            <p className='mt-1 font-inter text-base font-semibold text-turf lg:text-lg'>{s.line}</p>
                            <p className='mt-3 max-w-md font-inter text-sm leading-relaxed sm:text-base'>{s.text}</p>
                            <Link to={s.to} className='group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-turf-deep bg-turf px-6 py-3 font-jost font-medium text-cream transition hover:bg-turf-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turf-deep sm:w-auto sm:py-2.5'>
                                {s.action}
                                <BiChevronRight aria-hidden='true' className='text-xl transition-transform group-hover:translate-x-1' />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
)

export default Offerings