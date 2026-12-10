"use client";

import "../styles/componentStyles/lightbulbCard.scss"

interface Metrics  {
    index: number;
    value: number;
    bulbStates: boolean[];
    litCount: number;
    factorList: number[];
    numFactors: number;
    multipleList: number[];
    numMultiples: number;
    isPrime: boolean;
    primeFactors: number[];
}

type metricsProp = {
    number: Metrics;
}

export default function LightbulbCard({number}: metricsProp) {

    return (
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
    )
}