"use client";

import { FindMetrics } from "../functions";
import LightbulbCard from "../components/lightbulbCard";
import "../styles/pages/bulbProfiles.scss";

const metrics = FindMetrics()

export default function bulbProfiles() {

    return (
        <main className="profile">
            <section className="profile__button-container">
                <h2 className="profile__button-container--title">Sort by</h2>
                <div className="profile__sort-buttons">
                    <button className="profile__sort-buttons--button">Value Up</button>
                    <button className="profile__sort-buttons--button">Value Down</button>
                    <button className="profile__sort-buttons--button">Number of Factors Up</button>
                    <button className="profile__sort-buttons--button">Number of Factors Down</button>
                    <button className="profile__sort-buttons--button">Number of Multiples Up</button>
                    <button className="profile__sort-buttons--button">Number of Multiples Down</button>
                    <button className="profile__sort-buttons--button">Number of Lit Bulbs Up</button>
                    <button className="profile__sort-buttons--button">Number of Lit Bulbs Down</button>
                </div>
            </section>
            
            <section className="profile__button-container">
                <h2 className="profile__button-container--title">Filter by</h2>
                <div className="profile__filter-buttons">
                    <button className="profile__filter-buttons--button">Primes</button>
                    <button className="profile__filter-buttons--button">Composites</button>
                    <button className="profile__filter-buttons--button">Perfect Squares</button>
                    <button className="profile__filter-buttons--button">Binaries</button>
                </div>
            </section>
            
            <div className="bulb-profile">
                {
                    metrics.map((number) => (
                        <LightbulbCard key={number.index} number={number} />
                    ))
                }
            </div>
        </main>
        
    )
}