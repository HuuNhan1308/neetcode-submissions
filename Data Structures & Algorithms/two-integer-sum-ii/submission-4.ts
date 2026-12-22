class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let front = 0;
        let rear = numbers.length - 1

        while(front <= rear) {
            if(numbers[front] + numbers[rear] > target) rear--;
            else if(numbers[front] + numbers[rear] < target) front++;
            else return [front + 1, rear + 1]

        }

    }
}
