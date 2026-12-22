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
       const set = new Set();

       for(let i = 0; i < nums.length; ++i) {
        if(set.has(nums[i])) return true;
        set.add(nums[i]);
       }

       return false;
    }
}
