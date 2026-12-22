class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        let mapS = new Map<string, number>();
        let mapT = new Map<string, number>();

        for(let i = 0; i < s.length; ++i) {
            if(mapS.has(s[i])) mapS.set(s[i], mapS.get(s[i]) + 1)
            else mapS.set(s[i], 1);
        }

        for(let i = 0; i < t.length; ++i) {
            if(mapT.has(t[i])) mapT.set(t[i], mapT.get(t[i]) + 1)
            else mapT.set(t[i], 1);
        }

        if(s.length !== t.length) return false;

        for(const key of mapS.keys()) {
            if(mapS.get(key) !== mapT.get(key)) return false;
        }

        return true;
    }
}
