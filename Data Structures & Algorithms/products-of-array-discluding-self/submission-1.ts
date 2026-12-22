class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const map = new Map<number, number>();

        for (const num of nums) {
            if(!map.has(num)) map.set(num, 1);
            else map.set(num, map.get(num) + 1);
        }

        let result = new Array(nums.length).fill(0)
        
        for(let i = 0; i < nums.length; ++i) {
            let val = 1;
            for(let [num, freq] of map.entries()) {
                if(num === nums[i]) {
                    if(freq > 1) freq = freq - 1;
                    else continue;
                } 
                // console.log(num, freq, num**freq)
                val *= num**freq
            }

            // console.log(`value: ${val}`)
            result[i]= val;
        }

        return result;
    }
}
