"use client"

import Link from "next/link"
import "../styles/componentStyles/NavBar.scss"

export default function NavBar() {
    return (
        <header className="navbar">
            <Link href='/'>Home</Link>
            <Link href='/bulbProfiles'>Bulbs</Link>
        </header>
    )
}