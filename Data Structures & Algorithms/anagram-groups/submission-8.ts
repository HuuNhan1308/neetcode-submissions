class Solution {


    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();
        
        for(let i = 0; i < strs.length; ++i) {
            const count = new Array(26).fill(0);

            for(const char of strs[i])
                ++count[char.charCodeAt(0) - 'a'.charCodeAt(0)]

            const mapKey = count.join(",");
            if(!map.has(mapKey)) map.set(mapKey, [])
            map.get(mapKey)!.push(strs[i])
        }

        const x = Array.from(map.values())

        return x;
    }
}
