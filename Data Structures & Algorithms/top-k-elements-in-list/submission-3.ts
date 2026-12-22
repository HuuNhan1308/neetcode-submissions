class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        nums = nums.sort();

        const map = new Map<number, number>();

        for (const num of nums) {
            map.set(num, map.get(num) ? map.get(num) + 1 : 1);
        }

        const key = Array.from(map.keys());
        const val = Array.from(map.values());

        const result = key
            .map((value, index) => ({ num: value, freq: val[index] }))
            .sort((a, b) => b.freq - a.freq)
            .map((value, index) => value.num);

        return result.slice(0, k);
    }
}
