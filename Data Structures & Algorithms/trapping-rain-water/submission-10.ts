class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let l = 0,
            r = height.length - 1,
            maxLeft = height[l],
            maxRight = height[r],
            result = 0;

        while (l < r) {
            if (maxLeft < maxRight) {
                l++;
                maxLeft = Math.max(maxLeft, height[l]);
                const volume = maxLeft - height[l];
                result += volume;
            } else {
                r--;
                maxRight = Math.max(maxRight, height[r]);
                const volume = maxRight - height[r];
                result += volume;
            }
        }

        return result;
    }
}
