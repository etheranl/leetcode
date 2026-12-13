// @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/

import (
	"math"
	"math/bits"
)

type minTimeItem3594 struct {
	d     float64
	state int
}

type minTimeHeap3594 []minTimeItem3594

func (h *minTimeHeap3594) push(v minTimeItem3594) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if (*h)[i].d >= (*h)[p].d {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *minTimeHeap3594) pop() minTimeItem3594 {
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
			if l < n && s[l].d < s[best].d {
				best = l
			}
			if r < n && s[r].d < s[best].d {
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

func minTime(n int, k int, m int, time []int, mul []float64) float64 {
	if k == 1 && n > 1 {
		return -1
	}

	size := 1 << n
	fullMask := size - 1
	popcount := make([]int, size)
	maxTime := make([]int, size)
	for mask := 1; mask < size; mask++ {
		lb := mask & -mask
		prev := mask ^ lb
		idx := bits.TrailingZeros(uint(lb))
		popcount[mask] = popcount[prev] + 1
		maxTime[mask] = max(time[idx], maxTime[prev])
	}

	inf := math.Inf(1)
	dist := make([]float64, 2*m*size)
	for i := range dist {
		dist[i] = inf
	}
	startState := fullMask
	dist[startState] = 0

	var h minTimeHeap3594
	h.push(minTimeItem3594{0, startState})

	update := func(d float64, nr, s, mask, submask int) {
		t := float64(maxTime[submask]) * mul[s]
		ns := (s + int(math.Floor(t))) % m
		nmask := mask ^ submask
		nd := d + t
		nstate := ((nr*m + ns) << n) | nmask
		if nd < dist[nstate] {
			dist[nstate] = nd
			h.push(minTimeItem3594{nd, nstate})
		}
	}

	for len(h) > 0 {
		cur := h.pop()
		d, state := cur.d, cur.state
		if d != dist[state] {
			continue
		}
		mask := state & fullMask
		if mask == 0 {
			return d
		}
		rem := state >> n
		r := 0
		s := rem
		if rem >= m {
			r = 1
			s = rem - m
		}
		if r == 0 {
			for sub := mask; sub > 0; sub = (sub - 1) & mask {
				if popcount[sub] <= k {
					update(d, 1, s, mask, sub)
				}
			}
		} else {
			for i := 0; i < n; i++ {
				bit := 1 << i
				if (mask & bit) == 0 {
					update(d, 0, s, mask, bit)
				}
			}
		}
	}
	return -1
}
