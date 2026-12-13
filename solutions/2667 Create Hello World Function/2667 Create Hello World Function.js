/**
 * @desc see:https://leetcode.com/problems/create-hello-world-function/description/
 */

/**
 * @return {Function}
 */
function createHelloWorld() {
    return function(...args) {
        return 'Hello World';
    };
}
