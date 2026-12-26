class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const charArr = new Array<number>(26).fill(0);

        let l = 0,
            r = 0,
            max = 0,
            best = 0;

        for (let r = 0; r < s.length; ++r) {
            const idx = s.charCodeAt(r) - 65;
            charArr[idx]++;
            max = Math.max(charArr[idx], max);

            if(r-l+1-max >k) {
                charArr[s.charCodeAt(l) - 65]--
                l++
            }

            best = Math.max(best, r-l+1);
        }

        return best;
    }
}
