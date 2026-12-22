class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();

        for (const str of strs) {
            const current = [...str].sort().join("");
            const mapArr = map.get(current);
            if (mapArr) mapArr.push(str);
            else map.set(current, [str]);
        }

        const x = Array.from(map.values());
        return x;
    }
}
