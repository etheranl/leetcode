// @desc see:https://leetcode.com/problems/count-k-products-in-range/description/

func countKProducts(k int, l int, r int) int {
	minProd := 1
	for i := 2; i <= k; i++ {
		minProd *= i
		if minProd > r {
			return 0
		}
	}
	if l < minProd {
		l = minProd
	}

	lookup := make([]bool, r-l+1)
	result := 0

	var backtrack func(total, curr, cnt int)
	backtrack = func(total, curr, cnt int) {
		if cnt == 1 {
			start := max(curr, (l+total-1)/total)
			for prod := total * start; prod <= r; prod += total {
				idx := prod - l
				if !lookup[idx] {
					lookup[idx] = true
					result++
				}
			}
			return
		}
		mn := int64(total)
		for i := 0; i < cnt; i++ {
			mn *= int64(curr + i)
		}
		for mn <= int64(r) {
			backtrack(total*curr, curr+1, cnt-1)
			mn = (mn / int64(curr)) * int64(curr+cnt)
			curr++
		}
	}

	backtrack(1, 2, k-1)
	return result
}
