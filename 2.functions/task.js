function getArrayParams(...arr) {

    let minimum = arr[0];
    let maximum = arr[0];
    let summa = 0;
    let average = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] < minimum) {
            minimum = arr[i];
        }
        if (arr[i] > maximum) {
            maximum = arr[i];
        }
        summa = summa + arr[i];
    }

    average = summa / arr.length;
    const result = Number(average.toFixed(2));

    return {
        max: maximum,
        min: minimum,
        avg: result
    }

}














function summElementsWorker(...arr) {

    if (arr.length === 0) {
        return 0;
    }

    let summa = 0;

    for (let i = 0; i < arr.length; i++) {

        summa = summa + arr[i];

    }

        return summa;

    }



    function differenceMaxMinWorker(...arr) {

        if (arr.length === 0) {
            return 0;
        }

        let minimum = arr[0];
        let maximum = arr[0];
        let difference = 0;

        for (let i = 0; i < arr.length; i++) {

            if (arr[i] < minimum) {
                minimum = arr[i]
            }
            if (arr[i] > maximum) {
                maximum = arr[i]
            }
        }

        difference = maximum - minimum;

        return difference;

    }






    function differenceEvenOddWorker(...arr) {

        if (arr.length === 0) {
            return 0;
        }

        let sumEvenElement = 0;
        let sumOddElement = 0;
        let differenceEvenOdd = 0;

        for (let i = 0; i < arr.length; i++) {

        if (arr[i] % 2 === 0) {
                sumEvenElement = sumEvenElement + arr[i];

            }
            else {
                sumOddElement = sumOddElement + arr[i];
            }

        }

        differenceEvenOdd = sumEvenElement - sumOddElement;

        return differenceEvenOdd;
    }


    



   function averageEvenElementsWorker(...arr) {

        if (arr.length === 0) {
            return 0;
        }

        let sumEvenElement = 0;
        let countEvenElement = 0;
        let averageEvenElement = 0;

        for (let i = 0; i < arr.length; i++) {

            if (arr[i] % 2 === 0) {

                sumEvenElement = sumEvenElement + arr[i];
                countEvenElement = countEvenElement + 1;
            }
            
        }

        averageEvenElement = sumEvenElement / countEvenElement;
        return averageEvenElement;
    }

















function func(...arrOfArr) {

    if (arrOfArr.length === 0) {
        return 0;
    }

    let summa = 0;

    for (let i = 0; i < arrOfArr.length; i++) {

        summa = summa + arrOfArr[i];

    }
	return summa;

    }



function makeWork(arrOfArr, func) {

    let maxWorkerResult = -Infinity;

    for (let i = 0; i < arrOfArr.length; i++) {

        const result = func(...arrOfArr[i]);
        
        if (result > maxWorkerResult) {
            maxWorkerResult = result;
        }


    }

    return maxWorkerResult;

}