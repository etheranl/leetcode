/**
 * @desc see:https://leetcode.com/problems/decode-the-slanted-ciphertext/description/
 */

/**
 * @param {string} encodedText
 * @param {number} rows
 * @return {string}
 */
function decodeCiphertext(encodedText, rows) {
    const cols = Math.ceil(encodedText.length / rows);
    const ans = [];
    for(let k = 0; k <= cols; k++){
        for(let i = 0, j = k; i < rows && j < cols; i++, j++){
            ans.push(encodedText[i * cols + j]);
        }
    }
    return ans.join('').trimEnd();
}
