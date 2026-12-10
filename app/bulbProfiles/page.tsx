"use client";

import { FindMetrics } from "../functions";
import { useState } from "react";
import LightbulbCard from "../components/lightbulbCard";
import "../styles/pages/bulbProfiles.scss";

const metrics = FindMetrics()

export default function bulbProfiles() {

    const [sortedOrder, setSortedOrder] = useState(metrics);
    
    function sort(sortCode: string): any[] {
        var tempNums = [...sortedOrder]

        if (sortCode === 'VU') {
            return tempNums.sort((a,b) => {return a.value - b.value;})
        }
        else if (sortCode === 'VD') {
            return tempNums.sort((a,b) => {return b.value - a.value;})
        }
        else if (sortCode === 'FU') {
            return tempNums.sort((a,b) => {return a.numFactors - b.numFactors; })
        }
        else if (sortCode === 'FD') {
            return tempNums.sort((a,b) => {return b.numFactors - a.numFactors; })
        }
        else if (sortCode === 'MU') {
            return tempNums.sort((a,b) => {return a.numMultiples - b.numMultiples; })
        }
        else if (sortCode === 'MD') {
            return tempNums.sort((a,b) => {return b.numMultiples - a.numMultiples; })
        }
        else if (sortCode === 'BU') {
            return tempNums.sort((a,b) => {return a.litCount - b.litCount; })
        }
        else if (sortCode === 'BD') {
            return tempNums.sort((a,b) => {return b.litCount - a.litCount; })
        }

        return []
    }


    return (
        <main className="profile">
            <section className="profile__button-container">
                <h2 className="profile__button-container--title">Sort by</h2>
                <div className="profile__sort-buttons">
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('VU'))}>Value Up</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('VD'))}>Value Down</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('FU'))}>Number of Factors Up</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('FD'))}>Number of Factors Down</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('MU'))}>Number of Multiples Up</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('MD'))}>Number of Multiples Down</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('BU'))}>Number of Lit Bulbs Up</button>
                    <button className="profile__sort-buttons--button" onClick={() => setSortedOrder(sort('BD'))}>Number of Lit Bulbs Down</button>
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
                    sortedOrder.map((number) => (
                        <LightbulbCard key={number.index} number={number} />
                    ))
                }
            </div>
        </main>
        
    )
}