class Solution {
    wordBreak(s, wordDict) {
        const words = new Set(wordDict);
        const lengths = [...new Set(wordDict.map(w => w.length))];
        const n = s.length;
        const dp = new Array(n + 1).fill(false);
        dp[0] = true;
        for (let i = 1; i <= n; i++) {
            for (const L of lengths) {
                if (L <= i && dp[i - L] && words.has(s.slice(i - L, i))) { dp[i] = true; break; }
            }
        }
        return dp[n];
    }
}
var wordBreak = function(s, wordDict) { return new Solution().wordBreak(s, wordDict); };