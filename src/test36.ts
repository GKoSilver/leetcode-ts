const LEN = 9
const M_LEN = 3

function isValidSudoku(board: string[][]): boolean {
    return checkCol(board) && checkRow(board) && check33(board)
}

function checkCol(board: string[][]): boolean {
    for (let i = 0; i < LEN; i++) {
        const checkArr = getCheckArray()
        for (let j = 0; j < LEN; j++) {
            const numItem = Number(board[i][j])
            if (isNaN(numItem)) {
                continue
            }
            if (checkArr[numItem - 1] !== 0) {
                return false
            }
            checkArr[numItem - 1] = 1
        }
    }
    return true

}

function checkRow(board: string[][]): boolean {
    for (let i = 0; i < LEN; i++) {
        const checkArr = getCheckArray()
        for (let j = 0; j < LEN; j++) {
            const numItem = Number(board[j][i])
            if (isNaN(numItem)) {
                continue
            }
            if (checkArr[numItem - 1] !== 0) {
                return false
            }
            checkArr[numItem - 1] = 1
        }
    }
    return true
}

function check33(board: string[][]): boolean {
    for (let i = 0; i < LEN; i += M_LEN) {
        for (let j = 0; j < LEN; j += M_LEN) {
            const rangeX = i + M_LEN
            const rangeY = j + M_LEN
            const checkArr = getCheckArray()
            for (let k = i; k < rangeX; k++) {
                for (let l = j; l < rangeY; l++) {
                    const numItem = Number(board[k][l])
                    if (isNaN(numItem)) {
                        continue
                    }
                    if (checkArr[numItem - 1] !== 0) {
                        return false
                    }
                    checkArr[numItem - 1] = 1
                }
            }
        }
    }
    return true
}

function getCheckArray(): number[] {
    return Array(9).fill(0)
}