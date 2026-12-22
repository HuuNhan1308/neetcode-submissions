class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {

        for(let i = 0 ; i < nums.length; ++i) {
            for(let j = i + 1; j < nums.length; ++j) {
                if(nums[i] + nums[j] === target) return [i,j]
            }
        }

        // const map = new Map();

        // for(let i = 0; i < nums.length; ++i) {
        //     if(map.has(nums[i]) && map.get(nums[i]) !== i) return [map.get(nums[i]), i]
        //     map.set(target-nums[i], i)

        //     // console.log(map, nums[i], map.has(nums[i]), map.get(nums[i]) !== i)
        // }

        return []

    }
}
