class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let productLeft = 1;

        const result = new Array<number>(nums.length);
        for (let i = 0; i < nums.length; ++i) {
            if (i === 0) productLeft *= 1;
            else productLeft *= nums[i - 1];
            result[i] = productLeft;
        }

        let productRight = 1;
        for (let i = nums.length - 1; i >= 0; --i) {
            if (i === nums.length - 1) productRight *= 1;
            else productRight *= nums[i + 1];
            result[i] *= productRight;
        }

        return result;
    }
}
