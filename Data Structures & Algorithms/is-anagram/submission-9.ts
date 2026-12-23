class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        const mapS = new Map<string, number>();
        const mapT = new Map<string, number>();

        for(const char of s) {
            mapS.set(char, mapS.get(char) ? mapS.get(char) + 1 : 1)
        }

        for(const char of t) {
            mapT.set(char, mapT.get(char) ? mapT.get(char) + 1 : 1)
        }

        if(s.length !== t.length) return false;

        for(let i = 0; i< s.length; ++i) {
            const char = s[i];
            if(!mapT.has(char)) return false;
            if(mapS.get(char) !== mapT.get(char)) return false;
        }

        return true;
    }
}
