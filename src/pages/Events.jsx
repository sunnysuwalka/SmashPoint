import React from 'react'
import { BiCalendarMinus, BiLocationPlus } from 'react-icons/bi'
import partyBackground from "../assets/party banner bg.jpg"

const highlights = ['Live DJ', 'Glitter Mocktails', 'Glitter Makeup', 'Fireworks', 'Selfie Corners']

const partners = ['Toran • Fashion Partner', 'Steps • The Complete Shoe Gallery', 'S. Lodha & Co. • Sports since 1946']

const PASS_LINK = `https://wa.me/918000370034?text=${encodeURIComponent('Hi! I want passes for Euphoria ’27.')}`

const Events = () => {
    return (
        <div>
            <h1 className='mt-14 px-4 font-inter text-3xl font-semibold italic text-turf sm:text-[3rem] sm:leading-tight'>#Upcoming Events</h1>

            {/* Euphoria ’27 poster */}
            <section className='bg-cream px-4 py-5'>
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
        </div>
    )
}

export default Events