class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const stack = new Array<number>();

        const isNumber = (num: string): boolean => {
            const asNum = Number(num);

            return Number.isNaN(asNum) ? false : true;
        };

        let result = 0;
        tokens.forEach((val) => {
            if (isNumber(val)) {
                stack.push(Number(val));
            } else {
                const rightOperand = stack.pop();
                if (val === "+") stack[stack.length - 1] += rightOperand;
                if (val === "-") stack[stack.length - 1] -= rightOperand;
                if (val === "*") stack[stack.length - 1] *= rightOperand;
                if (val === "/") stack[stack.length - 1] = Math.trunc(stack[stack.length - 1] / rightOperand);

                
            }
        });

        return stack.pop();
    }
}
