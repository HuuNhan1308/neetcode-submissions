class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const map = new Map<string, number>();

        let l = 0,
            r = 0;
        let max = 0;

        let result = 0;
        while (r < s.length) {
            const windowLength = r-l + 1;
            map.set(s[r], map.has(s[r]) ? map.get(s[r]) + 1 : 1);
            max = Math.max(map.get(s[r]), max);
            const isValidSubString = windowLength - max <= k;
            if (isValidSubString) {
                result = Math.max(windowLength, result);
                ++r;
            } else {
                map.set(s[l], map.get(s[l]) - 1);
                map.set(s[r], map.get(s[r]) - 1);
                l++;
            }
        }

        return result;
    }
}
