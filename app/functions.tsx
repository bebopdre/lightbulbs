"use client";

export function FindMetrics() {

    interface NumberMetrics {
        index: number;
        value: number;
        bulbStates: boolean[];
        litCount: number;
        factorList: number[];
        numFactors: number;
        multipleList: number[];
        numMultiples: number;
    }

    const metrics: NumberMetrics[] = []

    const bulbState: boolean[] = Array(100).fill(false)

    for (let i = 0; i < 100; i++) {
        const factors: number[] = []
        const multiples: number[] = []

        for (let j = i+1; j < 101; j+=(i+1)) {
            bulbState[j-1] = !bulbState[j-1]
            multiples.push(j)
        }

        for (let j = 1; j <= i+1; j++) {
            if ((i+1) % j === 0) {
                factors.push(j)
            }
        }

        metrics.push({
            index: i,
            value: i+1, 
            bulbStates: [...bulbState],
            litCount: bulbState.filter(bulb => bulb).length,
            factorList: [...factors],
            numFactors: factors.length,
            multipleList: [...multiples],
            numMultiples: multiples.length
        })

    }

    return metrics;
}