import React, { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Education', '#education']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav-shell">
      <a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRANAVIKA<span className="brand-dot">_</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  )
}
