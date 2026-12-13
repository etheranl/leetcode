// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/

import "slices"

func numberOfWays(n int, limit []int) int {
	const mod int64 = 1000000007
	m := len(limit)
	arr := make([]int, m)
	for i, v := range limit {
		if v < n-1 {
			arr[i] = v
		} else {
			arr[i] = n - 1
		}
	}
	slices.Sort(arr)

	suffix := make([]int64, m+1)
	for i := m - 1; i >= 0; i-- {
		suffix[i] = suffix[i+1] + int64(arr[i])
	}

	var result int64
	n64 := int64(n)
	for i, j := m-1, 0; i >= 0; i-- {
		for j < m && arr[i]+arr[j] < n {
			j++
		}
		ai := int64(arr[i])
		cnt := (ai-n64+1)*int64(m-j) + suffix[j]
		if i >= j {
			cnt -= 2*ai - n64 + 1
		}
		result = (result + cnt%mod) % mod
	}
	return int(result)
}
