class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        s = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
        let front = 0;
        let rear = s.length - 1;
        console.log(s.length);

        while (rear >= front) {
            if (s.charAt(rear) !== s.charAt(front)) return false;
            else {
                rear--;
                front++;
            }
        }

        return true;
    }
}
