// @desc see:https://leetcode.com/problems/permutations-iv/description/

func permute(n int, k int64) []int {
	cnt := make([]int64, n)
	cnt[0] = 1
	for i := 0; i < n-1; i++ {
		mul := int64((i + 2) >> 1)
		if cnt[i] > k/mul {
			cnt[i+1] = k
		} else {
			cnt[i+1] = cnt[i] * mul
		}
	}

	used := make([]bool, n)
	result := make([]int, 0, n)
	for i := 0; i < n; i++ {
		ways := cnt[n-1-i]
		needParity := 1
		if i > 0 {
			needParity = (result[i-1] & 1) ^ 1
		}
		picked := -1
		for j := 0; j < n; j++ {
			if used[j] {
				continue
			}
			if !((i == 0 && n%2 == 0) || (((j + 1) & 1) == needParity)) {
				continue
			}
			if k <= ways {
				picked = j
				break
			}
			k -= ways
		}
		if picked == -1 {
			return []int{}
		}
		used[picked] = true
		result = append(result, picked+1)
	}
	return result
}
