class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let sum = 0;

        let l = 0;
        let r = height.length -1;
        let maxLeft = 0, maxRight = 0;
        while(l <= r) {
            if(maxLeft <= maxRight) {
                const volume = maxLeft - height[l];
                sum+= volume > 0 ? volume: 0;
                maxLeft = Math.max(maxLeft, height[l]);
                l++;
            }
            else {
                const volume = maxRight - height[r];
                sum+= volume > 0 ? volume: 0;
                maxRight = Math.max(maxRight, height[r])
                r--;
            }
        }
        return sum;
    }
}
