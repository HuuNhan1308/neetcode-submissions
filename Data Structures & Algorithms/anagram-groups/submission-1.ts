class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const sorted = strs.map((value, index) => {
            return value.split("").sort().join("");
        });

        const map = new Map<string, number[]>();
        sorted.forEach((value, index) => {
            if(!map.has(value)) map.set(value, [index]);
            else map.set(value, [...map.get(value), index])
        });


        const result = []
        for(const key of map.keys()) {
            const group = []
            for(const index of map.get(key)) {
                group.push(strs[index]);
            }

            result.push(group)
        }

        return result;
    }
}
