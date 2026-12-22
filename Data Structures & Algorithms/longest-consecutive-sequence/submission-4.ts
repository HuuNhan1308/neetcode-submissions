class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        if (nums.length == 0) return 0;
        const map = new Map<number, boolean>();
        for (const num of nums) {
            map.set(num, false);
        }

        for (const [num, isFirstOfSeq] of map.entries()) {
            if (!map.has(num - 1)) map.set(num, true);
        }

        let result = 1;
        for (const [num, isFirstOfSeq] of map.entries()) {
            if (isFirstOfSeq) {
                let counter = 1;
                let next = num + 1;
                while (map.has(next)) {
                    next += 1;
                    counter += 1;
                }

                result = Math.max(result, counter);
            }
        }

        return result;
    }
}
