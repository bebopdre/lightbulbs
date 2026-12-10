"use client";

import "../styles/componentStyles/lightbulbs.scss";
import { useState } from "react";

function Relight(setLitCount: React.Dispatch<React.SetStateAction<number[]>>, setRenderCount: React.Dispatch<React.SetStateAction<number>>, num: number, curBulbs: boolean[], bulbSetter: React.Dispatch<React.SetStateAction<boolean[]>>) {
    const newBulbs: boolean[] = [...curBulbs]
    var count = 0

    var litCount: number[] = []
    for (let i = 0; i < num; i++) {
        for (let j = i+1; j < 101; j+=(i+1)) {
            newBulbs[j-1] = !newBulbs[j-1]
        }

        var thisCount = 0

        for (let j = 0; j < 100; j++) {
            newBulbs[j] ? thisCount++ : null
        }
        litCount.push(thisCount)
    }
    bulbSetter(newBulbs)

    for (let i = 0; i < 100; i++) {
        if (newBulbs[i]) {
            count++
        }
    }
    setRenderCount(count)
    setLitCount(litCount)
}

function FindFactors(num: number): number[] {
    var factors: number[] = []
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            factors.push(i)
        }
    }
    return factors
}

export default function Lightbulbs() {

    const [renderCount, setRenderCount] = useState(0);

    const nums = []
    const isLit: boolean[] = []

    const unlit = "lightbulbs__lightbulb"
    const lit = "lightbulbs__lightbulb--lit"

    for (let i = 0; i < 100; i++) {
        nums.push(i+1);
        isLit.push(false);
    }

    const [bulbs, setBulb] = useState(isLit)
    const [litCount, setLitCount] = useState<number[]>([])

    return (
        <section className="container">
            <button className="lightbulbs__button" onClick={() => Relight(setLitCount, setRenderCount, 100, bulbs, setBulb)}>Relight</button>
            <div className="lightbulbs">
                {
                    nums.map(num => (
                        <div key={num} className={bulbs[num-1] ? lit : unlit}>{num}</div>
                    ))
                }
            </div>
            {renderCount}

            <div className="bulb-profile">
                {
                    litCount.map((count, index) => (
                        <div key={index} className="bulb-profile__profile">
                            <h2 className="bulb-profile__profile--title">{index + 1}</h2>
                            <p className="bulb-profile__profile--metric">Total Lit Bulbs: {count}</p>
                            <div className="bulb-profile__profile--factors">{FindFactors(index + 1).map((factor) => <span className="bulb-profile__profile--factors--factor" key={factor}>{factor}</span>)}</div>
                        </div>
                    ))
                }
            </div>

        </section>
    )
}