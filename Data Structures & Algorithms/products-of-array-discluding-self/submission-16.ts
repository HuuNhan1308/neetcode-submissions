class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    productExceptSelf(nums: number[]): number[] {
        
        const productLeft = new Array<number>(nums.length);
        const productRight = new Array<number>(nums.length);
        
        let product = 1;
        for(let i = 0; i < nums.length; ++i) {
            productLeft[i] = product;
            product *= nums[i];
        }

        product = 1;
        for(let i = nums.length - 1; i >= 0; --i) {
            productRight[i] = product;
            product *=  nums[i];
        }

        const result = new Array<number>(nums.length);
        for(let i = 0; i < nums.length; ++i) {
            result[i] = productLeft[i] * productRight[i];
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
