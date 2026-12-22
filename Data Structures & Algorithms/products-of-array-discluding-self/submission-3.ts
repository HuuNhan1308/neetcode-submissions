class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const output = []

        const prefix = []
        const postfix = []

        let prod = 1;
        for(let i = 0; i < nums.length; ++i) {
            prod *= nums[i]
            prefix[i] = prod;
        }

        prod = 1;
        for(let i = nums.length - 1; i >= 0; --i) {
            prod *= nums[i]
            postfix[i] = prod;
        }

        // console.log(prefix, postfix)
        output[0] = postfix[1]
        output[nums.length - 1] = prefix[nums.length - 2];

        // console.log(output[nums.length - 1])
        for(let i = 1; i < nums.length - 1; ++i) {
            output[i] = prefix[i - 1] * postfix[i + 1];
        }

        return output;
    }
}
