var romanToInt = function(s) {
    const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let sum = 0;

    for (let i = 0; i < s.length; i++) {
        let curr = val[s[i]];        
        let next = val[s[i + 1]] || 0; 

        if (curr < next) {
            sum = sum - curr;
        } else {
            sum = sum + curr; 
        }
    }

    return sum;
};
console.log(romanToInt("MCMXCIV"))