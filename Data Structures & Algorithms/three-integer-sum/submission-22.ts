class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums = nums.sort((a, b) => a - b);

        console.log(nums);

        const result = [];
        for (let i = 0; i < nums.length - 2; ++i) {
            let l = i + 1;
            let r = nums.length - 1;


            while (l < r) {
                if (nums[l] + nums[r] === nums[i] * -1) {
                    result.push([nums[l], nums[i], nums[r]]);

                    let nextL = l + 1;
                    while (nums[nextL] === nums[l]) {
                        nextL += 1;
                    }

                    l = nextL;

                } else if (nums[l] + nums[r] < nums[i] * -1) {
                    let nextL = l + 1;
                    while (nums[nextL] === nums[l]) {
                        nextL += 1;
                    }
                    l = nextL;
                } else {
                    let nextR = r - 1;
                    while (nums[nextR] === nums[r]) {
                        nextR -= 1;
                    }
                    r = nextR;
                }
            }

            while(nums[i + 1] === nums[i]) i++;
        }

        return result;
    }
}
