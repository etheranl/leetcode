// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/

func minimumWeight(edges [][]int, queries [][]int) []int {
	type edge struct {
		to, w int
	}

	n := len(edges) + 1
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, w := e[0], e[1], e[2]
		adj[u] = append(adj[u], edge{v, w})
		adj[v] = append(adj[v], edge{u, w})
	}

	nodeQ := make([][]int, n)
	for i, q := range queries {
		nodeQ[q[0]] = append(nodeQ[q[0]], i)
		nodeQ[q[1]] = append(nodeQ[q[1]], i)
		nodeQ[q[2]] = append(nodeQ[q[2]], i)
	}

	uf := make([]int, n)
	rank := make([]int, n)
	anc := make([]int, n)
	for i := 0; i < n; i++ {
		uf[i] = i
		anc[i] = i
	}

	find := func(x int) int {
		r := x
		for uf[r] != r {
			r = uf[r]
		}
		for uf[x] != r {
			uf[x], x = r, uf[x]
		}
		return r
	}

	union := func(x, y int) {
		rx, ry := find(x), find(y)
		if rx == ry {
			return
		}
		if rank[rx] > rank[ry] {
			rx, ry = ry, rx
		}
		uf[rx] = ry
		if rank[rx] == rank[ry] {
			rank[ry]++
		}
	}

	visited := make([]bool, n)
	iter := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	dist := make([]int64, n)
	res := make([]int64, len(queries))

	stk := []int{0}
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		if !visited[u] {
			for _, qi := range nodeQ[u] {
				res[qi] += dist[u]
				q := queries[qi]
				if visited[q[0]] {
					res[qi] -= dist[anc[find(q[0])]]
				}
				if visited[q[1]] {
					res[qi] -= dist[anc[find(q[1])]]
				}
				if visited[q[2]] {
					res[qi] -= dist[anc[find(q[2])]]
				}
			}
			visited[u] = true
		}

		list := adj[u]
		idx := iter[u]
		for idx < len(list) && visited[list[idx].to] {
			idx++
		}
		if idx < len(list) {
			v, w := list[idx].to, list[idx].w
			iter[u] = idx + 1
			dist[v] = dist[u] + int64(w)
			parent[v] = u
			stk = append(stk, v)
		} else {
			stk = stk[:len(stk)-1]
			p := parent[u]
			if p != -1 {
				union(u, p)
				anc[find(p)] = p
			}
		}
	}

	ans := make([]int, len(queries))
	for i, v := range res {
		ans[i] = int(v)
	}
	return ans
}
