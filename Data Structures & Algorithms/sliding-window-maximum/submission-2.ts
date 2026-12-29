class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const deque = new Deque<number>()
        // deque.pushBack(0);
        let result = [];
        // init queue
        // for(let i = 1; i < k; ++i) {
        //     while(nums[i] >= nums[deque.back()]) {
        //         deque.popBack();
        //     }

        //     deque.pushBack(i);
        // }

        for(let i =0; i < nums.length; ++i) {
            if(deque.front() < i - k + 1) deque.popFront();

            while(nums[i] >= nums[deque.back()] && deque.size() > 0) {
                deque.popBack();
            }

            deque.pushBack(i);
            if(i >= k - 1) {
                result.push(nums[deque.front()])
            }
        }

        return result;
    }
}
