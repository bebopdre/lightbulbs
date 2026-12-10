"use client";

import "../styles/componentStyles/lightbulbs.scss";

export default function Lightbulbs() {

    const nums = []
    const isLit: boolean[] = []

    const unlit = "lightbulbs__lightbulb--unlit"
    const lit = "lightbulbs__lightbulb--lit"

    for (let i = 0; i < 100; i++) {
        nums.push(i+1);
        isLit.push(false);
    }

    return (
        <div className="lightbulbs">
            {
                nums.map(num => (
                    <div key={num} className={isLit[num-1] ? lit : unlit}>{num}</div>
                ))
            }
        </div>
    )
}