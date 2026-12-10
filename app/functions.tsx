"use client";

function findPrimes(num: number): number[] {
    const primeFactors: number[] = []
    const primesUnderOneHundred: number[] = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]

    var remainder = num;

    while (remainder > 1) {
        var highestPrimeFactor = 2;

        for (let i = 0; i < primesUnderOneHundred.length; i++) {
            if (remainder % primesUnderOneHundred[i] === 0) {
                highestPrimeFactor = primesUnderOneHundred[i]
            }
        }

        primeFactors.push(highestPrimeFactor)
        remainder = remainder / highestPrimeFactor
    }

    return primeFactors.reverse();
}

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
        isPrime: boolean;
        primeFactors: number[];
    }

    const metrics: NumberMetrics[] = []

    const bulbState: boolean[] = Array(100).fill(false)

    for (let i = 0; i < 100; i++) {
        const factors: number[] = []
        const multiples: number[] = []
        var primeFactors: number[] = []

        for (let j = i+1; j < 101; j+=(i+1)) {
            bulbState[j-1] = !bulbState[j-1]
            multiples.push(j)
        }

        for (let j = 1; j <= i+1; j++) {
            if ((i+1) % j === 0) {
                factors.push(j)
            }
        }

        if (factors.length <= 2) {
            primeFactors = [...factors]
        }
        else {
            primeFactors = findPrimes(i+1);
        }

        metrics.push({
            index: i,
            value: i+1, 
            bulbStates: [...bulbState],
            litCount: bulbState.filter(bulb => bulb).length,
            factorList: [...factors],
            numFactors: factors.length,
            multipleList: [...multiples],
            numMultiples: multiples.length,
            isPrime: factors.length === 2,
            primeFactors: [...primeFactors]
        })

    }

    return metrics;
}