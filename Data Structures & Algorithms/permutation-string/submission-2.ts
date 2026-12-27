class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false;

        const idx = (c: string) => c.charCodeAt(0) - 97;
        const arrChar = new Array<number>(26).fill(0);
        const windowCharArr = new Array<number>(26).fill(0);
        for (let i = 0; i < s1.length; ++i) {
            arrChar[idx(s1[i])]++;
            windowCharArr[idx(s2[i])]++;
        }

        const same = () => windowCharArr.every((v, i) => v === arrChar[i]);
        if(same()) return true;

        let l = 0;
        for (let r = s1.length; r < s2.length; ++r) {
            windowCharArr[idx(s2[r])]++;
            windowCharArr[idx(s2[l])]--;
            l++;
            if(same()) return true

        }
        return false;
    }
}
