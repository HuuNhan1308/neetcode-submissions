class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();

        for (const num of nums) {
            map.set(num, map.get(num) ? map.get(num) + 1 : 1);
        }


        const result = Array.from(map.entries()).sort((a,b) => b[1]-a[1]).map(val => val[0])

           
        return result.slice(0,k);
    }
}
