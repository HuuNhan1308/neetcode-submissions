class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack = new Array<string>();

        const middle = s.length / 2;

        for (const char of s) {
            if (
                (char === ")" && stack[stack.length - 1] === "(") ||
                (char === "]" && stack[stack.length - 1] === "[") ||
                (char === "}" && stack[stack.length - 1] === "{")
            ) {
                stack.pop();
            }
            else {stack.push(char)}
        }

        return stack.length === 0 ? true: false;
    }
}
