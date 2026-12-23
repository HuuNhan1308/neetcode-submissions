class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encodedString = '';

        for(const str of strs) {
            const length = str.length;
            encodedString += `${length}#${str}`;
        }

        return encodedString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        
        let hasLength = false;
        let lengthAsString: string = '';
        const result = []
        while(str.length) {
            if(str.charAt(0) === '#') {
                hasLength = true;
                str = str.slice(1, str.length);
            }
            if(!hasLength) {
                lengthAsString += str.charAt(0)
                str = str.slice(1, str.length);
            } else {
                let stringLength = Number(lengthAsString);

                result.push(str.slice(0, stringLength));
                str = str.slice(stringLength, str.length)
                lengthAsString = ''
                hasLength = false;
            }
        }

        return result
    }
}
