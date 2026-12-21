class Solution {
    lengthOfLIS(nums) {
        const tails = [];
        for (const x of nums) {
            let lo = 0, hi = tails.length;
            while (lo < hi) {                 // first index with tails[idx] >= x
                const mid = (lo + hi) >> 1;
                if (tails[mid] < x) lo = mid + 1; else hi = mid;
            }
            if (lo === tails.length) tails.push(x); else tails[lo] = x;
        }
        return tails.length;
    }
}
var lengthOfLIS = function(nums) { return new Solution().lengthOfLIS(nums); };