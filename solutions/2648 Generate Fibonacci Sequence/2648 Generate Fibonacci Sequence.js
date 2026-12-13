/**
 * @desc see:https://leetcode.com/problems/generate-fibonacci-sequence/description/
 */

/**
 * @return {Generator<number>}
 */
function* fibGenerator() {
    let a = 0;
    let b = 1;
    while(true){
        yield a;
        [a, b] = [
            b,
            a + b
        ];
    }
}
