class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {

        const map = new Map<string,string[]>();
        for(let i = 0; i< strs.length; ++i) {
            let freqArr = new Array<number>(26).fill(0);

            for(const char of strs[i]) {
                let charIndex = char.charCodeAt(0) - 'a'.charCodeAt(0);
                freqArr[charIndex]++;
            }

            const key = freqArr.join(',');
            if(map.has(key)) map.set(key, [...map.get(key), strs[i]])
            else map.set(key, [strs[i]])
        }

        const result = new Array<string[]>()
        for(const [key, anagramGroup] of map.entries()) {
            result.push(anagramGroup)
        }

        return result;
    }
}
