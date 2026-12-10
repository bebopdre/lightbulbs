"use client";

import { FindMetrics } from "../functions";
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
                        <div key={number.index} className="bulb-profile__profile">
                            <h2 className="bulb-profile__profile--title">{number.value}</h2>
                            <p className="bulb-profile__profile--metric">Total Lit Bulbs: {number.litCount}</p>
                            <p className="bulb-profile__profile--metric">Total Factors: {number.numFactors}</p>
                            <div className="bulb-profile__profile--factors">{number.factorList.map((factor, index) => <span className="bulb-profile__profile--factors--factor" key={index}>{factor}</span>)}</div>
                            <p className="bulb-profile__profile--metric">Total Multiples: {number.numMultiples}</p>
                            <div className="bulb-profile__profile--factors">{number.multipleList.map((multiple, index) => <span className="bulb-profile__profile--factors--factor" key={index}>{multiple}</span>)}</div>
                            <p className="bulb-profile__profile--metric">Is Prime: {number.isPrime ? "Yes" : "No"}</p>
                            <div>{number.primeFactors.join("•")}</div>
                        </div>
                    ))
                }
            </div>
        </main>
        
    )
}