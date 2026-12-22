class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {

        if(nums.length == 0) return 0;
        const sortedNum = nums.sort((a,b) => a-b);
    
        let result = 1;
        let counter = 1;
        for(let i = 1; i < nums.length; ++i) {
            if(i > 0 && sortedNum[i] === sortedNum[i - 1]) continue;

            if(sortedNum[i] - sortedNum[i - 1] === 1) {
                ++counter;
                result = result < counter ? counter : result;
            }
            else counter = 1;  
        }

        return result;
    }
}
