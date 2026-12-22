class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const lettersOnly = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
        let front = 0;
        let rear = lettersOnly.length - 1;
        console.log(lettersOnly.length);

        while (rear >= front) {
            console.log(
                `Rear: ${rear} | ${lettersOnly.charAt(rear)}, Front: ${front} | ${lettersOnly.charAt(front)}`,
            );
            if (lettersOnly.charAt(rear) !== lettersOnly.charAt(front)) return false;
            else {
                rear--;
                front++;
            }
        }

        return true;
    }
}
