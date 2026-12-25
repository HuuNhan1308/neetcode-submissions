class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let l = 0;
        let r = heights.length - 1;
        let max = 0;
        while (l < r) {
            const width = r - l;
            const height = Math.min(heights[l], heights[r]);
            const area = width * height;
            if (area > max) max = area;
            
            if (heights[l] > heights[r]) r--;
            else if (heights[l] < heights[r]) l++;
            else {
                r--;
                l++;
            }
        }

        return max;
    }
}
