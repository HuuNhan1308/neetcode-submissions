class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    productExceptSelf(nums: number[]): number[] {
        let prefix = 1;
        let postfix = 1;

        const result = new Array(nums.length);
        for (let i = 0; i < nums.length; ++i) {
            result[i] = prefix;
            prefix *= nums[i];
        }

        for (let i = nums.length - 1; i >= 0; --i) {
            result[i] *= postfix;
            postfix *= nums[i];
        }

        return result;
    }

    /** RESULT */
    // productExceptSelf(nums: number[]): number[] {
    //     const output = [];

    //     if (nums.length == 1) return nums;

    //     let prefix = 1;
    //     for (let i = 0; i < nums.length; ++i) {
    //         output[i] = prefix;

    //         prefix *= nums[i];
    //     }

    //     let postfix = 1;
    //     for (let i = nums.length - 1; i >= 0; --i) {
    //         output[i] *= postfix;
    //         postfix *= nums[i]

    //         // console.log(`index ${i}, postfix: ${postfix}`)
    //     }

    //     return output;
    // }
}
