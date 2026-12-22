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
        for(let i = 0; i < nums.length; ++i) {
            if(i > 0 && sortedNum[i] === sortedNum[i - 1]) continue;

            if(sortedNum[i] - sortedNum[i - 1] === 1) {
                ++counter;
                result = result < counter ? counter : result;
            }
            else counter = 1;  
        }

        // let map = new Map<number, {seqLevel: number}>();

        // for(const num of nums) map.set(num, {seqLevel : 0});

        // let maxSeq = 0;
        // for(const num of nums) {
        //     if (map.has(num - 1)) map.set (num, {...map.get(num), seqLevel: map.get(num).seqLevel + 1})
        // }

        // console.log(map);

        return result;
    }
}
