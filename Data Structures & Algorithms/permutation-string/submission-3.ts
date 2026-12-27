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
        let matches = 0;
        for (let i = 0; i < s1.length; ++i) {
            arrChar[idx(s1[i])]++;
            windowCharArr[idx(s2[i])]++;
        }

        arrChar.forEach((val, i) => {
            if (windowCharArr[i] === val) matches++;
        });

        const same = () => matches === 26;
        if (same()) return true;

        let l = 0;
        for (let r = s1.length; r < s2.length; ++r) {
            if(windowCharArr[idx(s2[r])] === arrChar[idx(s2[r])]) matches--;
            windowCharArr[idx(s2[r])]++;
            if(windowCharArr[idx(s2[r])] === arrChar[idx(s2[r])]) matches++;

            if(windowCharArr[idx(s2[l])] === arrChar[idx(s2[l])]) matches--;
            windowCharArr[idx(s2[l])]--;
            if(windowCharArr[idx(s2[l])] === arrChar[idx(s2[l])]) matches++;

            if (same()) return true;

            l++;
        }
        return false;
    }
}
