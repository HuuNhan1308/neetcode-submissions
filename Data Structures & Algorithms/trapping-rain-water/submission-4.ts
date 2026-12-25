class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let sum = 0;

        const prefixMaxRight = new Array<number>(height.length);
        for (let i = height.length - 1; i >= 0; --i) {
            if (i === height.length - 1) prefixMaxRight[i] = height[i];
            else prefixMaxRight[i] = Math.max(prefixMaxRight[i + 1], height[i]);
        }

        let maxLeft = 0;
        for (let i = 0; i < height.length; ++i) {
            maxLeft = Math.max(maxLeft, height[i]);
            const water = Math.min(maxLeft, prefixMaxRight[i]) - height[i]
            sum += water;
        }

        return sum;
    }
}
