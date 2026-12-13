// @desc see:https://leetcode.com/problems/minimum-cost-to-convert-string-iii/description/

import "math"

func minCost(source string, target string, rules [][]string, costs []int) int {
	n := len(source)
	const inf = math.MaxInt
	type rule struct {
		p, r string
		cost int
	}
	byFirst := make([][]rule, 26)
	for j := 0; j < len(rules); j++ {
		p := rules[j][0]
		r := rules[j][1]
		c := costs[j]
		for k := 0; k < len(p); k++ {
			if p[k] == '*' {
				c++
			}
		}
		idx := r[0] - 'a'
		byFirst[idx] = append(byFirst[idx], rule{p: p, r: r, cost: c})
	}

	dp := make([]int, n+1)
	for i := range dp {
		dp[i] = inf
	}
	dp[0] = 0
	for i := 0; i < n; i++ {
		cur := dp[i]
		if cur == inf {
			continue
		}
		if source[i] == target[i] && cur < dp[i+1] {
			dp[i+1] = cur
		}
		bucket := byFirst[target[i]-'a']
		for _, rl := range bucket {
			length := len(rl.p)
			if i+length > n {
				continue
			}
			nextCost := cur + rl.cost
			if nextCost >= dp[i+length] {
				continue
			}
			ok := true
			for k := 0; k < length; k++ {
				if rl.r[k] != target[i+k] {
					ok = false
					break
				}
				pc := rl.p[k]
				if pc != '*' && pc != source[i+k] {
					ok = false
					break
				}
			}
			if ok {
				dp[i+length] = nextCost
			}
		}
	}
	if dp[n] == inf {
		return -1
	}
	return dp[n]
}
