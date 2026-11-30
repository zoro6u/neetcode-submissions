class Solution {
    rob(nums) {
        let skip = 0, take = 0;
        for (const x of nums) [skip, take] = [Math.max(skip, take), skip + x];
        return Math.max(skip, take);
    }
}
var rob = function(nums) { return new Solution().rob(nums); };