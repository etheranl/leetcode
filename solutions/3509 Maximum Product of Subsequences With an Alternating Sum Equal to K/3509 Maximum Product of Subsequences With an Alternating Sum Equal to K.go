// @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/

func maxProduct(nums []int, k int, limit int) int {
	total := 0
	for _, v := range nums {
		total += v
	}
	if k > total || k < -total {
		return -1
	}

	capVal := limit + 1
	stateCount := (2*total + 1) * 2
	dp := make([]map[int]struct{}, stateCount)
	var active []int

	addState := func(key, val int) {
		s := dp[key]
		if s == nil {
			s = make(map[int]struct{})
			dp[key] = s
			active = append(active, key)
		}
		s[val] = struct{}{}
	}

	for _, x := range nums {
		var pendKey, pendVal []int
		for _, key := range active {
			p := key & 1
			sum := (key >> 1) - total
			nsum := sum + x
			if p != 0 {
				nsum = sum - x
			}
			nkey := ((nsum + total) << 1) | (p ^ 1)
			existing := dp[nkey]

			if x == 0 {
				if existing == nil {
					pendKey = append(pendKey, nkey)
					pendVal = append(pendVal, 0)
				} else if _, ok := existing[0]; !ok {
					pendKey = append(pendKey, nkey)
					pendVal = append(pendVal, 0)
				}
			} else {
				addedCap := false
				for v := range dp[key] {
					var nv int
					if int64(v)*int64(x) > int64(limit) {
						if addedCap {
							continue
						}
						addedCap = true
						nv = capVal
					} else {
						nv = v * x
					}
					if existing == nil {
						pendKey = append(pendKey, nkey)
						pendVal = append(pendVal, nv)
					} else if _, ok := existing[nv]; !ok {
						pendKey = append(pendKey, nkey)
						pendVal = append(pendVal, nv)
					}
				}
			}
		}

		singleKey := ((x + total) << 1) | 1
		sv := x
		if x > limit {
			sv = capVal
		}
		addState(singleKey, sv)

		for i := range pendKey {
			addState(pendKey[i], pendVal[i])
		}
	}

	res := -1
	for p := 0; p < 2; p++ {
		if s := dp[((k+total)<<1)|p]; s != nil {
			for v := range s {
				if v <= limit && v > res {
					res = v
				}
			}
		}
	}
	return res
}
