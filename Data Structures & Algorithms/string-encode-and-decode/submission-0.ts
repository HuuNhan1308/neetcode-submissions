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
        let cpy = str;
        for (let i = 0; i < str.length; ++i) {
            if (str[i] === "#") {
                hasLength = true;
                length = Number(lengthStr);
                console.log(`Line 28: Current char ${str[i]} | Current lengthStr ${lengthStr}`);
            }

            if (!hasLength) {
                lengthStr = `${lengthStr}${str[i]}`;
                console.log(`Line 33: Current char ${str[i]} | Current lengthStr ${lengthStr}`);
            } else {

                console.log(str.slice(i + 1, i + 1 + length), i + 1, length)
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
