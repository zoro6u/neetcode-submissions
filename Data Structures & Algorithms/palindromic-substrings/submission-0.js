class Solution {
    countSubstrings(s) {
        const n = s.length;
        let total = 0;
        for (let c = 0; c < n; c++) {
            for (const [a, b] of [[c, c], [c, c + 1]]) {
                let l = a, r = b;
                while (l >= 0 && r < n && s[l] === s[r]) { total++; l--; r++; }
            }
        }
        return total;
    }
}
var countSubstrings = function(s) { return new Solution().countSubstrings(s); };