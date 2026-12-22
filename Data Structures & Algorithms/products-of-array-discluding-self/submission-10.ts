class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    productExceptSelf(nums: number[]): number[] {
        const prefix = new Array<number>(nums.length);
        const postfix = new Array<number>(nums.length);

        let temp = 1;
        for(let i = 0; i< nums.length; ++i) {
            prefix[i] = temp;
            temp*=nums[i];
        }

        temp = 1;
        for(let i = nums.length - 1; i >= 0; --i) {
            postfix[i] = temp;
            temp*=nums[i];
        }

        console.log(prefix, postfix)

        const result = new Array(nums.length);
        for(let i = 0; i < nums.length; ++i) {
            const prev = prefix[i];
            const front = postfix[i];

            result[i] = prev * front;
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
