class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const postfixMax = new Array<number>(height.length);

        for(let i = height.length -1; i >=0; i--) {
            if(i === height.length -1) postfixMax[i] = height[i];
            else postfixMax[i] = Math.max(postfixMax[i+1], height[i]);
        }

        let prefixMax = 0, result = 0;

        for(let i =0;i< height.length;++i) {
            prefixMax = Math.max(prefixMax, height[i]);
            const bottleNeck= Math.min(prefixMax, postfixMax[i]);
            const volume = bottleNeck - height[i];
            result+= volume;
        }
        
        return result;
    }
}
