// @desc see:https://leetcode.com/problems/minimum-increments-to-equalize-leaf-paths/description/

func minIncrease(n int, edges [][]int, cost []int) int {
	adj := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		adj[u] = append(adj[u], v)
		adj[v] = append(adj[v], u)
	}

	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	order := make([]int, 0, n)
	order = append(order, 0)
	for head := 0; head < len(order); head++ {
		u := order[head]
		for _, v := range adj[u] {
			if v == parent[u] {
				continue
			}
			parent[v] = u
			order = append(order, v)
		}
	}

	mx := make([]int64, n)
	ans := n - 1
	for idx := n - 1; idx >= 0; idx-- {
		u := order[idx]
		p := parent[u]
		var best int64 = -1
		cnt := 0
		for _, v := range adj[u] {
			if v == p {
				continue
			}
			if mx[v] > best {
				best = mx[v]
				cnt = 1
			} else if mx[v] == best {
				cnt++
			}
		}
		if best != -1 {
			ans -= cnt
			mx[u] = best + int64(cost[u])
		} else {
			mx[u] = int64(cost[u])
		}
	}
	return ans
}
