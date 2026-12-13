// @desc see:https://leetcode.com/problems/distinct-gate-paths-to-lca/description/

import "math/bits"

func distinctPaths(n int, parent []int, gates [][]int, queries [][]int) int {
	const mod = int64(1000000007)

	adj := make([][]int, n)
	for u := 0; u < n; u++ {
		if parent[u] != -1 {
			adj[parent[u]] = append(adj[parent[u]], u)
		}
	}

	depth := make([]int, n)
	stk := []int{0}
	for len(stk) > 0 {
		u := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		d := depth[u] + 1
		for _, v := range adj[u] {
			depth[v] = d
			stk = append(stk, v)
		}
	}

	logN := 1
	if n > 1 {
		logN = bits.Len(uint(n - 1))
	}
	totalSize := logN * n
	par := make([]int, totalSize)
	for i := range par {
		par[i] = -1
	}
	cBB := make([]int, totalSize)
	cBR := make([]int, totalSize)
	cRB := make([]int, totalSize)
	cRR := make([]int, totalSize)

	for u := 0; u < n; u++ {
		par[u] = parent[u]
		g := gates[u]
		cBB[u] = int(int64(g[1]) % mod)
		cBR[u] = int(int64(g[2]) % mod)
		cRB[u] = int(int64(g[2]) % mod)
		cRR[u] = int(int64(g[0]) % mod)
	}

	for k := 1; k < logN; k++ {
		prevOff := (k - 1) * n
		curOff := k * n
		for u := 0; u < n; u++ {
			p := par[prevOff+u]
			if p == -1 {
				continue
			}
			par[curOff+u] = par[prevOff+p]
			i1 := prevOff + u
			i2 := prevOff + p
			xBB, xBR, xRB, xRR := int64(cBB[i1]), int64(cBR[i1]), int64(cRB[i1]), int64(cRR[i1])
			yBB, yBR, yRB, yRR := int64(cBB[i2]), int64(cBR[i2]), int64(cRB[i2]), int64(cRR[i2])
			cBB[curOff+u] = int((xBB*yBB + xBR*yRB) % mod)
			cBR[curOff+u] = int((xBB*yBR + xBR*yRR) % mod)
			cRB[curOff+u] = int((xRB*yBB + xRR*yRB) % mod)
			cRR[curOff+u] = int((xRB*yBR + xRR*yRR) % mod)
		}
	}

	lca := func(a, b int) int {
		if depth[a] < depth[b] {
			a, b = b, a
		}
		d := depth[a] - depth[b]
		for k := 0; d > 0; k, d = k+1, d>>1 {
			if d&1 != 0 {
				a = par[k*n+a]
			}
		}
		if a == b {
			return a
		}
		for k := logN - 1; k >= 0; k-- {
			off := k * n
			if par[off+a] != par[off+b] {
				a = par[off+a]
				b = par[off+b]
			}
		}
		return par[a]
	}

	count := func(u, card, t int) int64 {
		if u == t {
			return 1
		}
		d := depth[u] - depth[t]
		var b, r int64
		if card == 0 {
			b = 1
		} else {
			r = 1
		}
		for k := 0; d > 0; k, d = k+1, d>>1 {
			if d&1 == 0 {
				continue
			}
			idx := k*n + u
			nb := (b*int64(cBB[idx]) + r*int64(cRB[idx])) % mod
			nr := (b*int64(cBR[idx]) + r*int64(cRR[idx])) % mod
			b = nb
			r = nr
			u = par[idx]
		}
		return (b + r) % mod
	}

	result := 0
	for _, q := range queries {
		l := lca(q[0], q[2])
		ways := int((count(q[0], q[1], l) * count(q[2], q[3], l)) % mod)
		result ^= ways
	}
	return result
}
