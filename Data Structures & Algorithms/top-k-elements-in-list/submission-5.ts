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

        const count = new Array(nums.length)
        for(const [num, freq] of map.entries()) {
            if(!count[freq]) count[freq]= [num];
            else count[freq].push(num)
        }


        const result = [];
        let counterK = 0;
        for(let i = count.length - 1; i >= 0; i--) {
            if(count[i]) {
                for (const value of count[i]) {
                    result.push(value)
                    counterK++;
                    if(counterK == k) break;
                }
                if(counterK == k) break;
            }
        }

        return result;
        return [];
    }
}
