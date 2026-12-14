class Solution {
    numDecodings(s) {
        if (s[0] === "0") return 0;
        let a = 1, b = 1;
        for (let i = 1; i < s.length; i++) {
            let cur = 0;
            if (s[i] !== "0") cur += b;
            const two = s.slice(i - 1, i + 1);
            if (two >= "10" && two <= "26") cur += a;
            a = b; b = cur;
        }
        return b;
    }
}
var numDecodings = function(s) { return new Solution().numDecodings(s); };