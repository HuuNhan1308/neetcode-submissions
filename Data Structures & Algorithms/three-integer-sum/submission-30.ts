class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums = nums.sort((a, b) => a - b);
        console.log(nums)

        const result = [];
        for (let i = 0; i < nums.length; ++i) {
            if(nums[i] === nums[i-1]) continue;
            
            const target = nums[i] * -1;
            let l = i + 1;
            let r = nums.length - 1;
            while (l < r) {
                const sum = nums[l] + nums[r];
                if (sum > target) {
                    r--;
                } else if (sum < target) {
                    l++;
                } else {
                    console.log(i,l,r,sum, target)
                    result.push([nums[i], nums[l], nums[r]]);
                    l++;
                    while(nums[l] === nums[l-1]) ++l
                }
            }

        }

        return result;
    }
}
