class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const set = new Set<number>();
        for (let i = 0; i < nums.length; ++i) {
            set.add(nums[i]);
        }

        const startSeq = new Set<number>();
        for (const num of nums) {
            if (!set.has(num - 1)) startSeq.add(num);
        }

        let max = 0;
        for (const value of startSeq) {
            let count = 1;
            let nextValue = value + 1;
            while (set.has(nextValue)) {
                count += 1;
                nextValue += 1;
            }

            if (count > max) max = count;
        }

        return max;
    }
}
