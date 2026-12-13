/**
 * @desc see:https://leetcode.com/problems/find-the-k-th-character-in-string-game-i/description/
 */

/**
 * @param {number} k
 * @return {character}
 */
function kthCharacter(k) {
    const word = [
        0
    ];
    while(word.length < k){
        word.push(...word.map((x)=>(x + 1) % 26));
    }
    return String.fromCharCode(97 + word[k - 1]);
}
