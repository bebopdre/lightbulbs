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
                        </div>
                    ))
                }
            </div>

        </section>
    )
}