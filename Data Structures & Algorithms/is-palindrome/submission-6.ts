class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {

        const isAlphaNum = (c: string) => {
            if(c >= 'a' && c <= 'z') return true;
            if(c >= 'A' && c <= 'Z') return true;
            if(c >= '0' && c <= '9') return true;

            return false;
        }


        let front = 0;
        let rear = s.length - 1;

        while (front < rear) {
            if(!isAlphaNum(s.charAt(front))) {
                ++front;
                continue;
            }

            if(!isAlphaNum(s.charAt(rear))) {
                --rear;
                continue;
            }

            if(s.charAt(front).toLowerCase() !== s.charAt(rear).toLowerCase()) return false;
            else {
                ++front;
                --rear;
            }
        }

        return true;
    }
}
