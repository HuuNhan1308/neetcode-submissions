class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const postfixMax = new Array<number>(height.length);

        for (let i = height.length - 1; i >= 0; i--) {
            if (i === height.length - 1) postfixMax[i] = height[i];
            else postfixMax[i] = Math.max(postfixMax[i + 1], height[i]);
        }

        let l = 0,
            r = height.length - 1,
            maxLeft = height[l],
            maxRight = height[r],
            result = 0;

        while (l < r) {
            if (maxLeft < maxRight) {
                const volume = maxLeft - height[l];
                result += volume > 0 ? volume : 0;
                l++;
                maxLeft = Math.max(maxLeft, height[l]);
            } else {
                const volume = maxRight - height[r];
                result += volume > 0 ? volume : 0;
                r--;
                maxRight = Math.max(maxRight, height[r]);
            }
        }

        return result;
    }
}
