"use client";

import "../styles/componentStyles/lightbulbs.scss";

export default function Lightbulbs() {

    const nums = []

    for (let i = 0; i < 100; i++) {
        nums.push(<div className="lightbulbs__lightbulb" key={i}>{i+1}</div>)
    }

    return (
        <div className="lightbulbs">
            {nums}
        </div>
    )
}