/**
 * @desc see:https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/description/
 */

/**
 * @param {number} neededApples
 * @return {number}
 */
function minimumPerimeter(neededApples) {
    let x = 1;
    while(2 * x * (x + 1) * (2 * x + 1) < neededApples){
        ++x;
    }
    return 8 * x;
}
