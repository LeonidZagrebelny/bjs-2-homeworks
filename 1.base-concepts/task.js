"use strict";

let a
let b
let c
let d

function solveEquation(a, b, c) {

    d = b * b - 4 * a * c

        if (d < 0) {
            return []
        }

        if (d === 0) {
            console.log(-b / (2 * a))
            return [-b / (2 * a)]
        }

        if (d > 0) {
            console.log((-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a))
            return [(-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a)]
        }

}

"use strict";

let percent
let contribution
let amount
let countMonths

function calculateTotalMortgage(percent, contribution, amount, countMonths) {

    let S = (amount - contribution) * countMonths;

    let P = percent / 100 / 12;

    let n = countMonths;

    const payment = S * (P + (P / (((1 + P) ** n) - 1)))

        const result = Number(payment.toFixed(2))

        return result

}