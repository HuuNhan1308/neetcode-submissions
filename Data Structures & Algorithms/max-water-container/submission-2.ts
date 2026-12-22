class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let front = 0;
        let rear = heights.length - 1;

        let max = 0;
        while (front < rear) {
            const actualHeight = Math.min(heights[front], heights[rear]);
            const length = rear - front;
            const volume = actualHeight * length;
            // console.log(
            //     `Front ${front} | Rear ${rear} | ActualHeight ${actualHeight} | Length: ${length} | Volume ${volume}`,
            // );
            max = Math.max(max, volume);
            if (heights[front] < heights[rear]) front++;
            else rear--;
        }

        return max;
    }
}
