class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const arrMapRows = Array.from({ length: 9 }, () => new Set<string>());;
        const arrMapCols = Array.from({ length: 9 }, () => new Set<string>());;
        const arrMapSquares = Array.from({ length: 9 }, () => new Set<string>());;

        for (let i = 0; i < 9; ++i) {
            for (let j = 0; j < 9; ++j) {
                // console.log(`i: ${i} | j: ${j} | square: ${this.belongSquarePart(i,j)}`)
                let val = board[i][j];
                if (val !== ".") {
                    if (arrMapRows[i].has(val)) return false;
                    if (arrMapCols[j].has(val)) return false;
                    if (arrMapSquares[this.belongSquarePart(i, j)].has(val)) return false;

                    arrMapRows[i].add(val);
                    arrMapCols[j].add(val);
                    arrMapSquares[this.belongSquarePart(i, j)].add(val);
                }
            }
        }

        return true;
    }

    belongSquarePart(i: number, j: number): number {
        i -= i % 3;
        j -= j % 3;

        return i + j / 3;
    }
}
