// @desc see:https://leetcode.com/problems/longest-special-path-ii/description/

func longestSpecialPath(edges [][]int, nums []int) []int {
	n := len(nums)
	type edge struct {
		to, w int
	}
	adj := make([][]edge, n)
	for _, e := range edges {
		u, v, l := e[0], e[1], e[2]
		adj[u] = append(adj[u], edge{v, l})
		adj[v] = append(adj[v], edge{u, l})
	}

	maxVal := 0
	for _, v := range nums {
		if v > maxVal {
			maxVal = v
		}
	}
	lastDepth := make([]int, maxVal+1)
	for i := range lastDepth {
		lastDepth[i] = -1
	}
	prefix := make([]int, n)

	maxLen := -1
	minNodes := n + 1

	type frame struct {
		u, p, d, l0, l1, dist int
		exit                  bool
	}
	stk := []frame{{0, -1, 0, -1, -1, 0, false}}

	for len(stk) > 0 {
		f := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		if f.exit {
			lastDepth[nums[f.u]] = f.p
			continue
		}

		prefix[f.d] = f.dist
		val := nums[f.u]
		prevD := lastDepth[val]
		lastDepth[val] = f.d

		nl0, nl1 := f.l0, f.l1
		if prevD > nl0 {
			nl1 = nl0
			nl0 = prevD
		} else if prevD > nl1 {
			nl1 = prevD
		}

		length := f.dist - prefix[nl1+1]
		nodes := f.d - nl1
		if length > maxLen || (length == maxLen && nodes < minNodes) {
			maxLen = length
			minNodes = nodes
		}

		stk = append(stk, frame{u: f.u, p: prevD, exit: true})
		for _, e := range adj[f.u] {
			if e.to == f.p {
				continue
			}
			stk = append(stk, frame{e.to, f.u, f.d + 1, nl0, nl1, f.dist + e.w, false})
		}
	}

	return []int{maxLen, minNodes}
}
