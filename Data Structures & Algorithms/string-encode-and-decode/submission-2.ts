class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        let encoded: string = "";

        for (let str of strs) {
            str = `${str.length}#${str}`;
            encoded = `${encoded}${str}`;
        }
        console.log(encoded);
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let lengthStr = "";
        let length = 0;
        let hasLength = false;
        const result: string[] = [];
        for (let i = 0; i < str.length; ++i) {
            if (str[i] === "#") {
                hasLength = true;
                length = Number(lengthStr);
            }

            if (!hasLength) {
                lengthStr = `${lengthStr}${str[i]}`;
            } else {
                result.push(str.slice(i + 1, i + 1 + length));
                i += length;
                length = 0;
                hasLength = false;
                lengthStr = "";
            }
        }

        return result;
    }
}
