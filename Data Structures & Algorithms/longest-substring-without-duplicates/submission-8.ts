class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const set = new Set<string>();

        let l = 0, r=0,
            max = 0;
        while(r < s.length) {
            if (!set.has(s[r])) {
                set.add(s[r]);
                max = Math.max(r - l + 1, max);
                r++
            } else {
                set.delete(s[l]);
                l++;
            }

        }

        return max;
    }
}
