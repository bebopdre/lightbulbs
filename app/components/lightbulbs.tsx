"use client";

import "../styles/componentStyles/lightbulbs.scss";
import { useState } from "react";
import { FindMetrics } from "../functions";

const metrics = FindMetrics()

export default function Lightbulbs() {

    const [inputNum, setInputNum] = useState<number>(1);
    const [changingInput, setChangingInput] = useState('');

    const unlit = "lightbulbs__lightbulb"
    const lit = "lightbulbs__lightbulb--lit"

    function checkInput(num: number) {
        if(num <= 0 || num > 100) {
            null;
        }
        else {
            setInputNum(num)
        }
    }

    return (
        <section className="container">
            <div className="lightbulbs__input">
                <div className="lightbulbs__input--field">
                    <input 
                        type="text"
                        className="lightbulbs__input--input"
                        onChange={(input) => setChangingInput(input.target.value)}
                    />
                </div>
                <button className="lightbulbs__button" onClick={() => checkInput(Number(changingInput))}>Relight</button>
            </div>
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