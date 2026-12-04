class Solution {
    longestPalindrome(s) {
        const n = s.length;
        let bestL = 0, bestR = 0;
        for (let c = 0; c < n; c++) {
            for (const [a, b] of [[c, c], [c, c + 1]]) {
                let l = a, r = b;
                while (l >= 0 && r < n && s[l] === s[r]) { l--; r++; }
                if (r - l - 1 > bestR - bestL + 1) { bestL = l + 1; bestR = r - 1; }
            }
        }
        return s.slice(bestL, bestR + 1);
    }
}
var longestPalindrome = function(s) { return new Solution().longestPalindrome(s); };