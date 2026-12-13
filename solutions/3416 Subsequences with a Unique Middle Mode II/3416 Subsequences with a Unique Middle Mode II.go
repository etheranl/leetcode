// @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/

func subsequencesWithMiddleMode(nums []int) int {
	const mod = 1_000_000_007
	const half = (mod + 1) / 2

	mul := func(x, y int) int {
		return int(int64(x) * int64(y) % mod)
	}
	add := func(x, y int) int {
		return (x + y) % mod
	}
	sub := func(x, y int) int {
		return (x - y + mod) % mod
	}
	choose2 := func(n int) int {
		return mul(mul(n, n-1), half)
	}

	valueMap := make(map[int]int)
	compressed := make([]int, len(nums))
	uniqueCount := 0
	for i, val := range nums {
		id, ok := valueMap[val]
		if !ok {
			id = uniqueCount
			valueMap[val] = id
			uniqueCount++
		}
		compressed[i] = id
	}

	totalCounts := make([]int, uniqueCount)
	for _, id := range compressed {
		totalCounts[id]++
	}

	countValid := func(sequence []int, counts []int, includeEqual bool) int {
		length := len(sequence)
		seenCounts := make([]int, uniqueCount)
		result := 0
		squareSum := 0
		weightedSum := 0
		weightedSquareSum := 0

		for _, cnt := range counts {
			squareSum = add(squareSum, mul(cnt, cnt))
		}

		for pos := 0; pos < length; pos++ {
			valueID := sequence[pos]
			remaining := counts[valueID] - seenCounts[valueID]
			newSquareSum := sub(squareSum, mul(remaining, remaining))
			newWeightedSum := sub(weightedSum, mul(remaining, seenCounts[valueID]))
			newWeightedSquareSum := sub(
				weightedSquareSum,
				mul(mul(remaining, remaining), seenCounts[valueID]),
			)
			suffixSize := length - pos - remaining
			prefixSize := pos - seenCounts[valueID]

			contribution := mul(sub(mul(suffixSize, suffixSize), newSquareSum), prefixSize)
			contribution = sub(contribution, mul(mul(2, suffixSize), newWeightedSum))
			contribution = add(contribution, mul(2, newWeightedSquareSum))
			contribution = mul(contribution, mul(seenCounts[valueID], half))
			result = add(result, contribution)
			result = add(result, mul(choose2(seenCounts[valueID]), choose2(suffixSize)))

			remaining--
			result = add(result, mul(choose2(seenCounts[valueID]), mul(remaining, suffixSize)))

			if includeEqual {
				result = add(result, mul(mul(seenCounts[valueID], prefixSize), mul(remaining, suffixSize)))
				result = add(result, mul(choose2(seenCounts[valueID]), choose2(remaining)))
			}

			seenCounts[valueID]++
			squareSum = add(newSquareSum, mul(remaining, remaining))
			weightedSum = add(newWeightedSum, mul(remaining, seenCounts[valueID]))
			weightedSquareSum = add(
				newWeightedSquareSum,
				mul(mul(remaining, remaining), seenCounts[valueID]),
			)
		}
		return result
	}

	res := countValid(compressed, totalCounts, true)
	for l, r := 0, len(compressed)-1; l < r; l, r = l+1, r-1 {
		compressed[l], compressed[r] = compressed[r], compressed[l]
	}
	return add(res, countValid(compressed, totalCounts, false))
}
