class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const arrMapRows = Array.from({ length: 9 }, () => new Set<string>());
        const arrMapCols = Array.from({ length: 9 }, () => new Set<string>());
        const arrMapSquares = Array.from({ length: 9 }, () => new Set<string>());

        for (let i = 0; i < 9; ++i) {
            for (let j = 0; j < 9; ++j) {
                const val = board[i][j];
                if (val !== ".") {
                    const squarePart = this.belongSquarePart(i, j);
                    if (
                        arrMapRows[i].has(val) ||
                        arrMapCols[j].has(val) ||
                        arrMapSquares[squarePart].has(val)
                    )
                        return false;

                    arrMapRows[i].add(val);
                    arrMapCols[j].add(val);
                    arrMapSquares[squarePart].add(val);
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
