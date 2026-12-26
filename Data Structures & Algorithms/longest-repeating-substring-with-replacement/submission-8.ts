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
            map.set(s[r], map.has(s[r]) ? map.get(s[r]) + 1 : 1);
            max = Math.max(map.get(s[r]), max);
            const isValidSubString = r - l + 1 - max <= k;

            if (!isValidSubString) {
                map.set(s[l], map.get(s[l]) - 1);
                // map.set(s[r], map.get(s[r]) - 1);
                l++;
            }

            result = Math.max( r - l + 1, result);
            ++r;
        }

        return result;
    }
}
