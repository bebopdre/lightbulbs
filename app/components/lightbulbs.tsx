"use client";

import "../styles/componentStyles/lightbulbs.scss";
import { useState } from "react";
import { FindMetrics } from "../functions";

const metrics = FindMetrics()

export default function Lightbulbs() {

    const [inputNum, setInputNum] = useState<number>(1);

    const unlit = "lightbulbs__lightbulb"
    const lit = "lightbulbs__lightbulb--lit"

    return (
        <section className="container">
            <button className="lightbulbs__button" onClick={() => setInputNum(100)}>Relight</button>
            <div className="lightbulbs">
                {
                    metrics[inputNum-1].bulbStates.map((bulb, index) => (
                        <div key={index} className={bulb ? lit : unlit}>{index+1}</div>
                    ))
                }
            </div>
            {metrics[inputNum-1].litCount}

        </section>
    )
}