class Solution {
    rob(nums) {
        if (nums.length === 1) return nums[0];
        const line = (a, lo, hi) => {
            let skip = 0, take = 0;
            for (let i = lo; i < hi; i++) [skip, take] = [Math.max(skip, take), skip + a[i]];
            return Math.max(skip, take);
        };
        return Math.max(line(nums, 1, nums.length), line(nums, 0, nums.length - 1));
    }
}
var rob = function(nums) { return new Solution().rob(nums); };