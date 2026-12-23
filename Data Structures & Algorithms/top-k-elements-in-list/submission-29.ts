class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();

        for(const num of nums) {
            map.set(num, map.has(num) ? map.get(num) + 1 : 1);
        }

        const bucket = Array.from({length: nums.length + 1}, () => []);
        for(const [num, freq] of map.entries()) {
            bucket[freq].push(num);
        }

        const result = new Array<number>()
        for(let i = bucket.length - 1; i >= 0; --i) {
            while(bucket[i].length > 0) {
                result.push(bucket[i].pop())

                if(result.length === k) return result;
            }
        }

        return result;
    }
}
