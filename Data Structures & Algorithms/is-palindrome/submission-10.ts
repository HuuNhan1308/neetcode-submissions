class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlphaNum(char: string): boolean {
        if (
            (char >= "a" && char <= "z") ||
            (char >= "A" && char <= "Z") ||
            (char >= "0" && char <= '9')
        )
            return true;

        return false;
    }

    isPalindrome(s: string): boolean {
        let result = true;

        let l = 0;
        let r = s.length - 1;

        while(l < r) {
            const charLeft = s[l].toLowerCase();
            if(!this.isAlphaNum(charLeft)){
                l++;
                continue;
            }

            const charRight = s[r].toLowerCase();
            if(!this.isAlphaNum(charRight)){
                r--;
                continue;
            }

            if(charLeft === charRight){
                l++;
                r--;
            }
            else {
                result = false;
                break;
            }
        }
        
        return result;
    }
}
