import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import HeroImg from "../assets/hero-background-image.png"
import HeroNew from "../assets/new hero.jpg"
import partyBackground from "../assets/party banner bg.jpg"
import cricket from "../assets/cricket court.png"
import pickleball from "../assets/pickleball court.png"
import cafe from "../assets/cafe.png"
import { BiCalendarMinus, BiChevronRight, BiLocationPlus } from 'react-icons/bi'
import { IoCall,IoTicketOutline } from 'react-icons/io5'
import OfferStrip from '../components/Offerstrip'
import Offerings from '../components/Offerings'
import { LuLocate } from 'react-icons/lu'

// Number from the event flyer: confirm it is the venue's own
const PHONE = '+918000370034'

// Opens WhatsApp with the chosen plan already typed in
const planLink = (sport, plan) =>
    `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(`Hi! I’m interested in the ${plan} ${sport} package.`)}`

const buttonBase =
    'group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border px-7 py-3 font-jost text-lg font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream active:scale-[0.98]'

const highlights = ['Live DJ', 'Glitter Mocktails', 'Glitter Makeup', 'Fireworks', 'Selfie Corners']

const partners = ['Toran • Fashion Partner', 'Steps • The Complete Shoe Gallery', 'S. Lodha & Co. • Sports since 1946']

const PASS_LINK = `https://wa.me/918000370034?text=${encodeURIComponent('Hi! I want passes for Euphoria ’27.')}`

// Fill in your real prices and inclusions
const plans = (space) => [
    { name: 'Hourly', price: '₹___', unit: 'per hour', features: [`${space} booking for one hour`, 'Pick your preferred slot', 'Add your own inclusion'] },
    { name: 'Monthly', price: '₹___', unit: 'per month', features: [`${space} access for one month`, 'Add number of sessions', 'Add your own inclusion'], highlight: true },
    { name: 'Annual', price: '₹___', unit: 'per year', features: [`${space} access for one year`, 'Add number of sessions', 'Add your own inclusion'] },
]

const packages = [
    { sport: 'Cricket', path: '/booking/turf', plans: plans('Turf') },
    { sport: 'Pickleball', path: '/booking/pickleball', plans: plans('Court') },
]

// The order and `span` values make a gap-free grid. Set `src` on the last two when you have photos.
const photos = [
    { src: HeroNew, title: 'Smash Point', span: 'col-span-2 row-span-2' },
    { src: cricket, title: 'Cricket turf', span: '' },
    { src: pickleball, title: 'Pickleball', span: '' },
    { src: cafe, title: 'Café', span: 'col-span-2' },
    { src: null, title: 'Night matches', span: 'col-span-2' },
    { src: null, title: 'Events and parties', span: 'col-span-2' },
]

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt'

// Placeholders only. Replace with real reviews, shared with the player's permission.
const sampleReviews = [
    { id: 1, name: 'Player name', tag: 'Cricket turf', rating: 5, text: 'A real review about the turf goes here.' },
    { id: 2, name: 'Player name', tag: 'Pickleball', rating: 5, text: 'A real review about the pickleball courts goes here.' },
    { id: 3, name: 'Guest name', tag: 'Café', rating: 5, text: 'A real review about the café goes here.' },
]

const Home = ({ reviews = sampleReviews }) => {
    const dialog = useRef(null)
    const [active, setActive] = useState(null)

    const open = (photo) => {
        setActive(photo)
        dialog.current.showModal()
    }

    return (
        <>
            <section className='relative isolate min-h-[100svh] bg-cover bg-center' style={{ backgroundImage: `url(${HeroNew})` }}>
                {/* Darkens the photo behind the text. -z-10 keeps it under the buttons */}
                {/* <div aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-black/20 to-black/25' /> */}

                <div className='flex min-h-[100svh] flex-col items-center justify-center px-5 py-16 text-center [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]'>
                    <p className='font-inter text-xs font-semibold uppercase tracking-[0.14em] text-cream-chalk sm:text-base sm:tracking-[0.18em]'>
                        Cricket turf • Pickleball • Café
                    </p>

                    <h1 className='mt-2 max-w-4xl text-balance font-jost text-[clamp(2.75rem,4vw,5.5rem)] font-semibold leading-[1.02] tracking-tight text-cream'>
                        Play Hard. Chill Longer.
                    </h1>

                    <p className='mt-2 font-inter text-lg text-cream-chalk sm:text-xl'>
                        Your game. Your people. Your place.
                    </p>

                    <div className='mt-5 flex w-full max-w-xs flex-col items-center gap-3 sm:mt-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4'>
                        <Link to='/booking/turf' className={`${buttonBase} border-turf-deep bg-turf text-cream shadow-lg shadow-black/30 hover:-translate-y-0.5 hover:bg-turf-deep`}>
                            Book Court
                            <BiChevronRight aria-hidden='true' className='text-2xl transition-transform group-hover:translate-x-1' />
                        </Link>

                        <a href={`tel:${PHONE}`} className={`${buttonBase} border-cream/70 bg-black/20 text-cream backdrop-blur-sm hover:bg-cream/15`}>
                            <IoCall aria-hidden='true' />
                            Talk to Us
                        </a>
                    </div>
                </div>
            </section>

            <OfferStrip />

            {/* Euphoria ’27 poster */}
            <section className='bg-cream px-4 py-10 sm:py-16'>
                <article className='mx-auto max-w-6xl border border-turf-deep text-turf-deep bg-cover bg-center' style={{ backgroundImage: `url(${partyBackground})` }}>
                    <p className='font-inter border-b border-turf-deep px-5 py-3 text-xs uppercase tracking-widest sm:px-10 sm:text-sm'>
                        Social Drip <span className='opacity-70'>• Events • Marketing • Creative presents</span>
                    </p>

                    <div className='grid lg:grid-cols-[2fr_1fr]'>
                        <div className='px-5 py-8 sm:px-10 sm:py-10'>
                            <p className='font-inter text-sm font-semibold uppercase tracking-widest'>New Year’s Eve Celebration</p>
                            <h2 className='mt-2 text-4xl font-inter font-semibold tracking-tight sm:text-6xl lg:text-7xl'>Euphoria ’27 Party</h2>
                            <p className='mt-3 text-base font-inter sm:text-lg'>A fully non-alcoholic party</p>

                            <dl className='mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2'>
                                <div>
                                    <dt className='text-xs uppercase tracking-widest opacity-70 flex items-center gap-1'>When <BiCalendarMinus /></dt>
                                    <dd className='text-lg font-semibold sm:text-xl'><time dateTime='2026-12-31T20:00+05:30'>31 Dec 2026, 8 PM onwards</time></dd>
                                </div>
                                <div>
                                    <dt className='text-xs uppercase tracking-widest opacity-70 flex items-center gap-1'>Where <BiLocationPlus /></dt>
                                    <dd className='text-lg font-semibold sm:text-xl'>Smash Point</dd>
                                    <dd>Bhilwara, Rajasthan</dd>
                                </div>
                            </dl>

                            <p className='mt-8 border-t border-turf-deep/30 pt-4 text-sm sm:text-base'>{highlights.join('  •  ')}</p>
                        </div>

                        <div className='flex flex-col justify-center border-t border-turf-deep px-5 py-8 sm:px-10 sm:py-10 lg:border-l lg:border-t-0'>
                            <p className='text-xs uppercase tracking-widest opacity-70'>Passes at</p>
                            <p className='text-6xl font-semibold sm:text-7xl'>₹499</p>
                            <a href={PASS_LINK} target='_blank' rel='noreferrer' className='mt-6 bg-turf-deep px-6 py-3 text-center font-medium text-cream transition hover:bg-turf focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turf-deep'>
                                Get passes on WhatsApp
                            </a>
                            <p className='mt-4'>
                                Contact / WhatsApp: <a href='tel:+918000370034' className='font-semibold underline'>8000370034</a>
                            </p>
                        </div>
                    </div>

                    <div className='flex flex-col gap-2 border-t border-turf-deep px-5 py-4 text-sm sm:px-10 lg:flex-row lg:flex-wrap lg:justify-between'>
                        <p className='font-semibold uppercase tracking-widest'>Our Partners</p>
                        {partners.map((p) => <p key={p}>{p}</p>)}
                    </div>
                </article>
            </section>

            <Offerings />

            <section id='gallery' className='scroll-mt-12 bg-turf-deep px-4 py-14 text-cream sm:px-5 sm:py-20'>
                <div className='mx-auto max-w-6xl'>
                    <h2 className='font-jost text-3xl font-semibold text-cream-chalk sm:text-5xl'>A look around</h2>
                    <p className='mt-3 max-w-md font-inter text-cream-muted'>See where you’ll play, eat and hang out. Tap a photo to view it larger.</p>

                    <div className='mt-8 grid auto-rows-[8rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4'>
                        {photos.map((p) =>
                            p.src ? (
                                <button key={p.title} type='button' onClick={() => open(p)} className={`group relative overflow-hidden rounded-2xl ${p.span} ${focus}`}>
                                    <img src={p.src} alt={p.title} loading='lazy' className='h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none' />
                                    <span className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-turf-deep/90 to-transparent p-3 text-left font-jost font-medium text-cream-chalk sm:p-4'>{p.title}</span>
                                </button>
                            ) : (
                                <div key={p.title} className={`flex items-center justify-center rounded-2xl border border-dashed border-turf-lit bg-turf p-3 text-center font-jost text-cream-muted ${p.span}`}>
                                    {p.title} photo
                                </div>
                            )
                        )}
                    </div>
                </div>

                <dialog ref={dialog} onClick={() => dialog.current.close()} aria-label={active?.title} className='w-[92vw] max-w-4xl rounded-2xl bg-turf-deep p-3 text-cream backdrop:bg-black/80'>
                    {active && <img src={active.src} alt={active.title} className='max-h-[75vh] w-full rounded-xl object-contain' />}
                    <div className='mt-3 flex items-center justify-between gap-3'>
                        <p className='font-jost'>{active?.title}</p>
                        <button type='button' className={`rounded-full bg-volt px-5 py-1.5 font-semibold text-turf-deep ${focus}`}>Close</button>
                    </div>
                </dialog>
            </section>

            <section id='reviews' className='scroll-mt-12 bg-cream px-4 py-14 text-turf-deep sm:px-5 sm:py-20'>
                <div className='mx-auto max-w-6xl'>
                    <h2 className='font-jost text-3xl font-semibold sm:text-5xl'>From our players</h2>
                    <p className='mt-3 font-inter'>What people say after the game.</p>

                    {/* Swipeable row on phones, three columns from tablet up */}
                    <ul className='mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible'>
                        {reviews.map((r) => (
                            <li key={r.id} className='flex w-[82%] shrink-0 snap-center flex-col rounded-3xl border border-cream-muted bg-cream-chalk p-6 sm:w-[55%] md:w-auto'>
                                <p role='img' aria-label={`${r.rating} out of 5 stars`} className='text-lg tracking-widest text-espresso'>
                                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                                </p>
                                <blockquote className='mb-6 mt-4 font-jost text-xl leading-snug'>“{r.text}”</blockquote>
                                <div className='mt-auto flex items-center gap-3 border-t border-cream-muted pt-4 font-inter'>
                                    <span aria-hidden='true' className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-turf font-jost font-semibold text-volt'>{r.name.charAt(0)}</span>
                                    <div>
                                        <p className='text-sm font-semibold'>{r.name}</p>
                                        <p className='text-xs text-turf'>{r.tag}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Packages */}
            <section id='packages' className='scroll-mt-12 bg-cream-chalk px-4 py-14 font-inter text-ink sm:px-5 sm:py-20'>
                <div className='mx-auto max-w-6xl'>
                    <h2 className='font-jost flex items-center gap-3 text-3xl font-semibold text-turf-deep sm:text-5xl'> <IoTicketOutline aria-hidden='true' className='text-turf-lit size-8 sm:size-10' />
                        Packages</h2>

                    {packages.map((group) => (
                        <div key={group.sport} className='mt-8'>
                            <h3 className='font-jost text-2xl font-semibold text-turf'>{group.sport}</h3>
                            <div className='mt-5 grid gap-5 md:grid-cols-3 md:gap-3 lg:gap-5'>
                                {group.plans.map((p) => (
                                    <article key={p.name} className={`flex flex-col rounded-3xl p-6 md:p-5 lg:p-7 ${p.highlight ? 'bg-turf-deep text-cream-chalk' : 'border border-cream-muted bg-cream text-ink'}`}>
                                        <h4 className='font-jost text-xl font-medium'>{p.name}</h4>
                                        <p className='mt-4 flex flex-wrap items-baseline gap-x-2'>
                                            <span className={`font-jost text-5xl font-semibold md:text-4xl lg:text-5xl ${p.highlight ? 'text-volt' : 'text-turf-deep'}`}>{p.price}</span>
                                            <span className='text-sm'>{p.unit}</span>
                                        </p>
                                        <ul className={`mb-8 mt-6 space-y-3 border-t pt-6 text-sm ${p.highlight ? 'border-turf-lit' : 'border-cream-muted'}`}>
                                            {p.features.map((f) => <li key={f}>✓ {f}</li>)}
                                        </ul>
                                        {p.name === 'Hourly' ? (
                                            <Link to={group.path} aria-label={`Book ${group.sport} by the hour`} className={`mt-auto rounded-full text-center px-6 py-3 font-jost font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turf-lit ${p.highlight ? 'bg-volt text-ink hover:brightness-110' : 'bg-turf text-cream-chalk hover:bg-turf-deep'}`}>
                                                Choose plan
                                            </Link>
                                        ) : (
                                            <a href={planLink(group.sport, p.name)} target='_blank' rel='noreferrer' aria-label={`Ask about the ${p.name} ${group.sport} package on WhatsApp`} className={`mt-auto rounded-full text-center px-6 py-3 font-jost font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turf-lit ${p.highlight ? 'bg-volt text-ink hover:brightness-110' : 'bg-turf text-cream-chalk hover:bg-turf-deep'}`}>
                                                Choose plan
                                            </a>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default Home