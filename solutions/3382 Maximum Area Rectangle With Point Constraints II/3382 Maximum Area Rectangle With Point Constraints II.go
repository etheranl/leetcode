// @desc see:https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-ii/description/

import "sort"

func maxRectangleArea(xCoord []int, yCoord []int) int64 {
	n := len(xCoord)
	order := make([]int, n)
	for i := 0; i < n; i++ {
		order[i] = i
	}
	sort.Slice(order, func(i, j int) bool {
		a, b := order[i], order[j]
		if xCoord[a] != xCoord[b] {
			return xCoord[a] < xCoord[b]
		}
		return yCoord[a] < yCoord[b]
	})

	sortedY := make([]int, n)
	copy(sortedY, yCoord)
	sort.Ints(sortedY)
	yToIdx := make(map[int]int)
	m := 0
	for i := 0; i < n; i++ {
		if i == 0 || sortedY[i] != sortedY[i-1] {
			m++
			yToIdx[sortedY[i]] = m
		}
	}

	bit := make([]int, m+1)
	bitAdd := func(i, val int) {
		for i <= m {
			bit[i] += val
			i += i & -i
		}
	}
	bitQuery := func(i int) int {
		s := 0
		for i > 0 {
			s += bit[i]
			i -= i & -i
		}
		return s
	}

	type yPair struct {
		y1, y2 int
	}
	lastCnt := make(map[yPair]int)
	lastX := make(map[yPair]int)

	var res int64 = -1
	prevX := -1
	prevY := -1
	prevYIdx := 0

	for k := 0; k < n; k++ {
		idx := order[k]
		x := xCoord[idx]
		y := yCoord[idx]
		yIdx := yToIdx[y]
		bitAdd(yIdx, 1)

		if k > 0 && x == prevX {
			curr := bitQuery(yIdx) - bitQuery(prevYIdx-1)
			key := yPair{prevYIdx, yIdx}
			if pc, ok := lastCnt[key]; ok && pc == curr-2 {
				area := int64(x-lastX[key]) * int64(y-prevY)
				if area > res {
					res = area
				}
			}
			lastCnt[key] = curr
			lastX[key] = x
		}
		prevX = x
		prevY = y
		prevYIdx = yIdx
	}
	return res
}
