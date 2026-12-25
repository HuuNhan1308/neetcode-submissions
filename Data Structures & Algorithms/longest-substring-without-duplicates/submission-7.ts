class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const map = new Map<string, number>();
        let l = 0,
            r = 0;

        let max = 0;
        while (r < s.length) {
            if (map.has(s[r])) l = Math.max(map.get(s[r]) + 1, l);

            const newLength = r - l + 1;
            max = Math.max(newLength, max);
            map.set(s[r], r);

            ++r;
        }

        return max;
    }
}
