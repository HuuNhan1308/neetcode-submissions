class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums = nums.sort((a, b) => a - b);
        console.log(nums);

        const result = new Array<number[]>();
        for (let i = 0; i < nums.length - 2; ++i) {
            if (nums[i] === nums[i - 1]) continue;

            let front = i + 1;
            let rear = nums.length - 1;
            let same = false;
            while (front < rear) {
                const sum = nums[front] + nums[rear];
                const target = nums[i] * -1;

                if (sum === target) {
                    let val = [nums[i], nums[front], nums[rear]];
                    result.push(val);
                    console.log(i, front, rear);
                    ++front;
                    --rear;
                    while (
                        nums[front] === nums[front - 1] &&
                        nums[rear] === nums[rear + 1] &&
                        front < rear
                    ) {
                        ++front;
                        --rear;
                    }
                } else if (sum < target) {
                    front++;
                } else {
                    rear--;
                }
            }
        }

        return result;
    }
}
