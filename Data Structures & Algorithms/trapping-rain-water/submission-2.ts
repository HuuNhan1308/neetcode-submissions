class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const prefixMaxRight = new Array<number>(height.length);

        let max = 0;
        for(let i  = height.length - 1 ; i >=0; --i) {
            if(i === height.length - 1) max = height[i]
            else {
                if(max < height[i]) max = height[i];
            }
            prefixMaxRight[i] = max;
        }

        let result = 0;
        let maxLeft = 0
        for (let i = 0; i < height.length; ++i) {
            if(height[i] > maxLeft) maxLeft = height[i];

            let amountOfWater = Math.min(maxLeft, prefixMaxRight[i]) - height[i];
            if(amountOfWater > 0) result += amountOfWater;

        }

        return result;
    }
}
