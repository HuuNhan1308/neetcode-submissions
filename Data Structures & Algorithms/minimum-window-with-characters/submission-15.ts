class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        if (s.length < t.length) return "";

        const mapS = new Map<string, number>();
        const mapT = new Map<string, number>();
        let matches = 0;

        for (let i = 0; i < t.length; ++i) {
            mapT.set(t[i], (mapT.get(t[i]) ?? 0) + 1);
        }

        let l = 0,
            bestL = 0,
            bestLength = Infinity;

        for (let r = 0; r < s.length; ++r) {
            if (mapT.has(s[r])) {
                mapS.set(s[r], (mapS.get(s[r]) ?? 0) + 1);
                if (mapS.get(s[r]) === mapT.get(s[r])) matches++;
            }

            while (matches === mapT.size) {
                if (r - l + 1 < bestLength) {
                    bestL = l;
                    bestLength = r - l + 1;
                }
                if (mapT.has(s[l])) {
                    mapS.set(s[l], mapS.get(s[l]) - 1);
                    if (mapS.get(s[l]) < mapT.get(s[l])) matches--;
                }
                l++;
            }
        }

        return bestLength === Infinity ? "" : s.slice(bestL, bestL + bestLength);
    }
}
