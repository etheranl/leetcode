// @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/

import "math"

type dijkstraItem3604 struct {
	t, u int
}

type dijkstraHeap3604 []dijkstraItem3604

func (h *dijkstraHeap3604) push(v dijkstraItem3604) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i].t >= (*h)[p].t {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *dijkstraHeap3604) pop() dijkstraItem3604 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	n := len(s)
	if n > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && s[l].t < s[best].t {
				best = l
			}
			if r < n && s[r].t < s[best].t {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

func minTime(n int, edges [][]int) int {
	type edge struct {
		v, s, e int
	}
	adj := make([][]edge, n)
	for _, ed := range edges {
		adj[ed[0]] = append(adj[ed[0]], edge{ed[1], ed[2], ed[3]})
	}

	best := make([]int, n)
	for i := range best {
		best[i] = math.MaxInt
	}
	best[0] = 0

	var h dijkstraHeap3604
	h.push(dijkstraItem3604{0, 0})

	for len(h) > 0 {
		cur := h.pop()
		curr, u := cur.t, cur.u
		if curr != best[u] {
			continue
		}
		if u == n-1 {
			return curr
		}
		for _, ed := range adj[u] {
			if curr > ed.e {
				continue
			}
			next := max(curr, ed.s) + 1
			if next < best[ed.v] {
				best[ed.v] = next
				h.push(dijkstraItem3604{next, ed.v})
			}
		}
	}
	return -1
}
