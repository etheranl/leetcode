/**
 * @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/
 */

function mostExpensiveItem(primeOne, primeTwo) {
    return primeOne * primeTwo - primeOne - primeTwo;
}
