// @desc see:https://leetcode.com/problems/most-expensive-item-that-can-not-be-bought/description/

func mostExpensiveItem(primeOne int, primeTwo int) int {
	return primeOne*primeTwo - primeOne - primeTwo
}
