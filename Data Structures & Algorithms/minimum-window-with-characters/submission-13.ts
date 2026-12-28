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
            shortL = 0,
            shortR = s.length, allMatches = 0;
        let result = "";

        // initial run

        for(let r = 0; r < s.length; ++r) {
            let found = false
            if (mapT.has(s[r])) {
                mapS.set(s[r], (mapS.get(s[r]) ?? 0) + 1);
                if (mapS.get(s[r]) === mapT.get(s[r])) matches++;
                allMatches = Math.max(allMatches, matches)
            }

            while (matches === mapT.size) {
                if (shortR - shortL > r - l) {
                    shortR = r;
                    shortL = l;
                }
                // console.log(l, r, shortL, shortR, s[l]);
                if (mapT.has(s[l])) {
                    mapS.set(s[l], mapS.get(s[l]) - 1);
                    if (mapS.get(s[l]) < mapT.get(s[l])) {
                        matches--;
                        found = true;
                    }
                }
                l++;
            }

            if(found) break;

        }

        if(allMatches !== mapT.size) return ""


        for (let r = shortR + 1; r < s.length; ++r) {
            if (mapT.has(s[r])) {
                mapS.set(s[r], (mapS.get(s[r]) ?? 0) + 1);
                if (mapS.get(s[r]) === mapT.get(s[r])) matches++;
            }
            
            while (matches === mapT.size) {
                if (shortR - shortL > r - l) {
                    shortR = r;
                    shortL = l;
                }
                if (mapT.has(s[l])) {
                    mapS.set(s[l], mapS.get(s[l]) - 1);
                    if (mapS.get(s[l]) < mapT.get(s[l])) matches--;
                }
                l++;
            }
        }
        if(allMatches === 0) return "";
        result = s.slice(shortL, shortR + 1);

        return result;
    }
}
