
function compareArrays(arr1, arr2) {

    if (arr1.length !== arr2.length) {
        return false;
    }

    const result = arr1.every((value, index) => value === arr2[index]);

    return result;
}



function getUsersNamesInAgeRange(people, gndr) {

    let arrayResult = people.filter(users => users.gender === gndr).map(users => users.age)

        if (arrayResult.length === 0) {
            return 0;
        }

        let arrayReduce = arrayResult.reduce((acc, age) => acc + age, 0)
        let arrayLength = arrayResult.length

        let result = arrayReduce / arrayLength;

    return result;

}
