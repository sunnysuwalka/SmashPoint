import React from 'react'
import { IoCall, IoLocationOutline, IoLogoWhatsapp } from 'react-icons/io5'

// From the event flyer: confirm this is the venue's own number
const PHONE = '8000370034'

const links = [
    { label: 'What we offer', href: '#offerings' },
    { label: 'Packages', href: '#packages' },
]

const linkClass = 'inline-flex items-center gap-2 py-1.5 transition hover:text-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-volt md:py-0'

const Footer = () => (
    <footer className='bg-turf-deep px-4 pt-12 pb-[env(safe-area-inset-bottom)] font-inter text-cream sm:px-6 sm:pt-16 lg:px-8'>
        <div className='mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr] md:gap-10'>
            <div className='col-span-2 md:col-span-1'>
                <p className='font-jost text-2xl font-semibold text-cream-chalk sm:text-3xl'>Smash Point</p>
                <p className='mt-2 text-volt'>Play Hard. Chill Longer.</p>
                <p className='mt-4 text-sm'>Cricket turf • Pickleball • Café</p>
            </div>

            <nav aria-label='Footer'>
                <h2 className='font-jost text-lg font-medium text-cream-chalk'>Explore</h2>
                <ul className='mt-3 space-y-1 text-sm md:mt-4 md:space-y-3'>
                    {links.map((l) => (
                        <li key={l.href}><a href={l.href} className={linkClass}>{l.label}</a></li>
                    ))}
                </ul>
            </nav>

            <div>
                <h2 className='font-jost text-lg font-medium text-cream-chalk'>Visit us</h2>
                <ul className='mt-3 space-y-1 text-sm md:mt-4 md:space-y-3'>
                    <li className='flex items-center gap-2 py-1.5 md:py-0'><IoLocationOutline aria-hidden='true' className='shrink-0' /> Bhilwara, Rajasthan</li>
                    <li><a href={`tel:+91${PHONE}`} className={linkClass}><IoCall aria-hidden='true' className='shrink-0' /> {PHONE}</a></li>
                    <li><a href={`https://wa.me/91${PHONE}`} target='_blank' rel='noreferrer' className={linkClass}><IoLogoWhatsapp aria-hidden='true' className='shrink-0' /> WhatsApp us</a></li>
                </ul>
            </div>
        </div>

        <p className='mx-auto mt-10 max-w-6xl border-t border-turf-lit py-6 text-xs text-cream-muted sm:mt-12'>
            © {new Date().getFullYear()} Smash Point. All rights reserved.
        </p>
    </footer>
)

export default Footer