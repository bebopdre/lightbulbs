"use client";

import { FindMetrics } from "../functions";
import "../styles/pages/bulbProfiles.scss";

export default function bulbProfiles() {
    const metrics = FindMetrics()

    return (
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
    )
}