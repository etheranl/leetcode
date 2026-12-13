// @desc see:https://leetcode.com/problems/power-grid-maintenance/description/

func processQueries(c int, connections [][]int, queries [][]int) []int {
	parent := make([]int, c+1)
	size := make([]int, c+1)
	for i := 1; i <= c; i++ {
		parent[i] = i
		size[i] = 1
	}

	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}

	for _, conn := range connections {
		pu, pv := find(conn[0]), find(conn[1])
		if pu == pv {
			continue
		}
		if size[pu] < size[pv] {
			pu, pv = pv, pu
		}
		parent[pv] = pu
		size[pu] += size[pv]
	}

	comp := make([][]int, c+1)
	for i := 1; i <= c; i++ {
		root := find(i)
		comp[root] = append(comp[root], i)
	}

	ptr := make([]int, c+1)
	offline := make([]bool, c+1)
	var ans []int

	for _, q := range queries {
		typ, x := q[0], q[1]
		if typ == 2 {
			offline[x] = true
		} else {
			if !offline[x] {
				ans = append(ans, x)
			} else {
				root := find(x)
				list := comp[root]
				p := ptr[root]
				for p < len(list) && offline[list[p]] {
					p++
				}
				ptr[root] = p
				if p < len(list) {
					ans = append(ans, list[p])
				} else {
					ans = append(ans, -1)
				}
			}
		}
	}
	return ans
}
