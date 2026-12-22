class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length == 0) return 0;
        const set = new Set<number>(nums);
        
        let result = 1;
        for(const num of set) {
            if(!set.has(num - 1)) {
                let length = 1;
                while(set.has(num+length)) ++length;

                result = Math.max(result, length);
            }
        }

        return result;
    }
}
