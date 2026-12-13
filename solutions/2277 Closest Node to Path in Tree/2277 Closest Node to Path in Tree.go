// @desc see:https://leetcode.com/problems/closest-node-to-path-in-tree/description/

func closestNode(n int, edges [][]int, query [][]int) []int {
	graph := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		graph[a] = append(graph[a], b)
		graph[b] = append(graph[b], a)
	}

	depths := make([]int, n)
	binaryParents := make([][16]int, n)
	var parents []int

	var dfs func(node, depth int)
	dfs = func(node, depth int) {
		depths[node] = depth
		for bit := 0; bit < 16; bit++ {
			if (1 << bit) <= len(parents) {
				binaryParents[node][bit] = parents[len(parents)-(1<<bit)]
			}
		}
		parents = append(parents, node)
		for _, next := range graph[node] {
			if len(parents) >= 2 && next == parents[len(parents)-2] {
				continue
			}
			dfs(next, depth+1)
		}
		parents = parents[:len(parents)-1]
	}

	dfs(0, 0)

	getKthParent := func(node, k int) int {
		for bit := 0; k > 0; bit++ {
			if k&(1<<bit) != 0 {
				node = binaryParents[node][bit]
				k &^= 1 << bit
			}
		}
		return node
	}

	lca := func(a, b int) int {
		if depths[a] > depths[b] {
			a, b = b, a
		}
		b = getKthParent(b, depths[b]-depths[a])
		if a == b {
			return a
		}
		for i := 15; i >= 0; i-- {
			if binaryParents[a][i] != binaryParents[b][i] {
				a = binaryParents[a][i]
				b = binaryParents[b][i]
			}
		}
		return binaryParents[a][0]
	}

	ans := make([]int, len(query))
	for i, q := range query {
		a, b, target := q[0], q[1], q[2]
		cands := [3]int{lca(a, b), lca(a, target), lca(b, target)}
		deepest := cands[0]
		for _, c := range cands[1:] {
			if depths[c] > depths[deepest] {
				deepest = c
			}
		}
		ans[i] = deepest
	}
	return ans
}
