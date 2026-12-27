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
                result += maxLeft - height[l];
                l++;
                maxLeft = Math.max(maxLeft, height[l]);
            } else {
                result += maxRight - height[r];
                r--;
                maxRight = Math.max(maxRight, height[r]);
            }
        }

        return result;
    }
}
