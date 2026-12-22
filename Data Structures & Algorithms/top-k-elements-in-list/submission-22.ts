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

        const bucket = Array.from({length: nums.length + 1}, () => [])

        for(const [val, freq] of map.entries()) {
            bucket[freq].push(val)
        }

        const result: number[] = []
        for(let i = bucket.length - 1; i >= 0 && result.length < k; --i) {
            while(bucket[i].length > 0) {
                result.push(bucket[i].pop())
                if(result.length === k) break;
            }
        }

        return result;
    }

    /** BEST RESULT */

    // topKFrequent(nums: number[], k: number): number[] {
    //     const map = new Map<number, number>();
    //     for (const num of nums) {
    //         map.set(num, (map.get(num) ?? 0) + 1);
    //     }

    //     const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
    //     for (const [num, freq] of map) {
    //         buckets[freq].push(num);
    //     }

    //     const result: number[] = [];
    //     for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    //         for (const num of buckets[i]) {
    //             result.push(num);
    //             if (result.length === k) break;
    //         }
    //     }
    //     return result;
    // }
}
