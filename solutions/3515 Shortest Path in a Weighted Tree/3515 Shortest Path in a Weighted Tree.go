// @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/

func treeQueries(n int, edges [][]int, queries [][]int) []int {
	type edge struct {
		to, w int
	}
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, w := e[0]-1, e[1]-1, e[2]
		adj[u] = append(adj[u], edge{v, w})
		adj[v] = append(adj[v], edge{u, w})
	}

	L := make([]int, n)
	R := make([]int, n)
	parent := make([]int, n)
	for i := range parent {
		parent[i] = -1
	}
	dist := make([]int64, n)
	edgeW := make([]int, n)

	type frame struct {
		u    int
		exit bool
	}
	cnt := 0
	stk := []frame{{0, false}}
	for len(stk) > 0 {
		f := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		if !f.exit {
			u := f.u
			L[u] = cnt
			cnt++
			stk = append(stk, frame{u, true})
			for _, e := range adj[u] {
				if e.to == parent[u] {
					continue
				}
				parent[e.to] = u
				edgeW[e.to] = e.w
				dist[e.to] = dist[u] + int64(e.w)
				stk = append(stk, frame{e.to, false})
			}
		} else {
			R[f.u] = cnt
		}
	}

	bit := make([]int64, n+1)
	add := func(i int, delta int64) {
		for x := i + 1; x <= n; x += x & -x {
			bit[x] += delta
		}
	}
	query := func(i int) int64 {
		var sum int64
		for x := i + 1; x > 0; x -= x & -x {
			sum += bit[x]
		}
		return sum
	}

	var res []int
	for _, q := range queries {
		if q[0] == 1 {
			u, v, w := q[1]-1, q[2]-1, q[3]
			if L[u] > L[v] {
				v = u
			}
			diff := w - edgeW[v]
			if diff != 0 {
				add(L[v], int64(diff))
				add(R[v], int64(-diff))
				edgeW[v] = w
			}
		} else {
			x := q[1] - 1
			res = append(res, int(dist[x]+query(L[x])))
		}
	}
	return res
}
