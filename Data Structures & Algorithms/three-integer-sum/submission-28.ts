class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums = nums.sort((a, b) => a - b);
        console.log(nums);

        const result = [];
        for (let i = 0; i < nums.length; ++i) {
            let l = i + 1,
                r = nums.length - 1;

            const target = nums[i] * -1;
            while (l < r) {
                const sum = nums[l] + nums[r];
                if (sum > target) r--;
                else if (sum < target) l++;
                else {
                    result.push([nums[i], nums[l], nums[r]])
                    console.log(i,l,r)
                    r--;
                    l++;
                    while (nums[l] === nums[l - 1]) l++;
                }
            }

            while(nums[i + 1] === nums[i]) ++i;
        }

        return result;
    }
}
