"use client";

import "../styles/componentStyles/lightbulbs.scss";
import { useState } from "react";

function Relight(setCount: React.Dispatch<React.SetStateAction<number>>, num: number, curBulbs: boolean[], bulbSetter: React.Dispatch<React.SetStateAction<boolean[]>>) {
    const newBulbs: boolean[] = [...curBulbs]
    var count = 0
    for (let i = 0; i < num; i++) {
        for (let j = i+1; j < 101; j+=(i+1)) {
            newBulbs[j-1] = !newBulbs[j-1]
        }
    }
    bulbSetter(newBulbs)

    for (let i = 0; i < 100; i++) {
        if (newBulbs[i]) {
            count++
        }
    }
    setCount(count)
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

    return (
        <section className="container">
            <button className="lightbulbs__button" onClick={() => Relight(setRenderCount, 27, bulbs, setBulb)}>Relight</button>
            <div className="lightbulbs">
                {
                    nums.map(num => (
                        <div key={num} className={bulbs[num-1] ? lit : unlit}>{num}</div>
                    ))
                }
            </div>
            {renderCount}
        </section>
    )
}