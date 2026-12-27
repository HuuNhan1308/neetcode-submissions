class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    getCharIdx(char: string): number {
        return char.charCodeAt(0) - 97;
    }

    checkInclusion(s1: string, s2: string): boolean {
        if (s1.length > s2.length) return false;

        const arrChar = new Array<number>(26).fill(0);
        for (const char of s1) {
            arrChar[this.getCharIdx(char)]++;
        }

        const windowCharArr = new Array<number>(26).fill(0);
        for (let i = 0; i < s1.length; ++i) {
            windowCharArr[this.getCharIdx(s2[i])]++
        }

        let l = 0;
        for(let r = s1.length - 1; r < s2.length; ++r) {
            
            // Check matches in 2 array
            let isValid = true;
            for(let i = 0; i < 26; ++i) {
                if(arrChar[i]!==windowCharArr[i]) {
                    isValid = false; break;
                }
            }

            if(isValid) return true;

            windowCharArr[this.getCharIdx(s2[l])]--
            l++

            if(r+1 < s2.length) windowCharArr[this.getCharIdx(s2[r+1])]++

        }
        return false;
    }
}
