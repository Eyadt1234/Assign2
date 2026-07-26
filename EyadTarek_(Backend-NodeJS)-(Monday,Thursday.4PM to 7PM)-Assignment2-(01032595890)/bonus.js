function findKthPositive(arr, k) {
    let missingCount = 0;
    let num = 1;

    while (true) {
        if (!arr.includes(num)) {
            missingCount++;
            if (missingCount === k) {
                return num;
            }
        }
        num++;
    }
}


// Example 1:
console.log(findKthPositive([2,3,4,7,11], 5));
// Example 2:
console.log(findKthPositive([1,2,3,4], 2));