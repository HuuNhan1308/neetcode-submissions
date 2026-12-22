class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    // hasDuplicate(nums: number[]): boolean {
    //    let objStorage = {};

    //    for(let i = 0; i < nums.length; ++i) {
    //     if(Object.hasOwn(objStorage, nums[i].toString())) return true;
    //     objStorage = {[nums[i]]: true, ...objStorage};
    //     console.log(objStorage)
    //    }

    //    return false
    // }

    hasDuplicate(nums: number[]): boolean {
       for(let i = 0; i < nums.length; ++i) {
        for (let j = i + 1; j < nums.length; ++j) {
            if(nums[i] === nums[j]) return true
        }
       }

       return false
    }
}
