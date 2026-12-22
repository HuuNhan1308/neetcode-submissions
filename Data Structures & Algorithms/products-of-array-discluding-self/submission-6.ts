class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const output = [];

        if (nums.length == 1) return nums;

        let prefix = 1;
        for (let i = 0; i < nums.length; ++i) {
            if (i == 0) {
                output[i] = 1;
            } else {
                output[i] = prefix;
            }

            prefix *= nums[i];
        }

        console.log(output);

        let postfix = 1;
        for (let i = nums.length - 1; i >= 0; --i) {
            if (i !== nums.length - 1) output[i] *= postfix;
            postfix *= nums[i]

            // console.log(`index ${i}, postfix: ${postfix}`)
        }

        // console.log(output);

        // prod = 1;
        // for(let i = nums.length - 1; i >= 0; --i) {
        //     prod *= nums[i]
        //     postfix[i] = prod;
        // }

        // // console.log(prefix, postfix)
        // output[0] = postfix[1]
        // output[nums.length - 1] = prefix[nums.length - 2];

        // // console.log(output[nums.length - 1])
        // for(let i = 1; i < nums.length - 1; ++i) {
        //     output[i] = prefix[i - 1] * postfix[i + 1];
        // }

        return output;
    }
}
