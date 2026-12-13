// @desc see:https://leetcode.com/problems/erect-the-fence-ii/description/

import (
	"math"
	"math/rand"
)

func outerTrees(trees [][]int) []float64 {
	n := len(trees)
	if n == 1 {
		return []float64{float64(trees[0][0]), float64(trees[0][1]), 0}
	}

	pts := make([][2]float64, n)
	for i, t := range trees {
		pts[i] = [2]float64{float64(t[0]), float64(t[1])}
	}
	rand.Shuffle(n, func(i, j int) {
		pts[i], pts[j] = pts[j], pts[i]
	})

	distance := func(p1, p2 [2]float64) float64 {
		dx := p1[0] - p2[0]
		dy := p1[1] - p2[1]
		return math.Sqrt(dx*dx + dy*dy)
	}

	circleFromTwo := func(p1, p2 [2]float64) [3]float64 {
		return [3]float64{(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, distance(p1, p2) / 2}
	}

	circleFromThree := func(p1, p2, p3 [2]float64) [3]float64 {
		x1, y1 := p1[0], p1[1]
		x2, y2 := p2[0], p2[1]
		x3, y3 := p3[0], p3[1]
		d := 2 * (x1*(y2-y3) + x2*(y3-y1) + x3*(y1-y2))
		if math.Abs(d) < 1e-10 {
			c12 := circleFromTwo(p1, p2)
			c13 := circleFromTwo(p1, p3)
			c23 := circleFromTwo(p2, p3)
			best := c12
			if c13[2] > best[2] {
				best = c13
			}
			if c23[2] > best[2] {
				best = c23
			}
			return best
		}
		s1 := x1*x1 + y1*y1
		s2 := x2*x2 + y2*y2
		s3 := x3*x3 + y3*y3
		ux := (s1*(y2-y3) + s2*(y3-y1) + s3*(y1-y2)) / d
		uy := (s1*(x3-x2) + s2*(x1-x3) + s3*(x2-x1)) / d
		return [3]float64{ux, uy, distance([2]float64{ux, uy}, p1)}
	}

	isInside := func(p [2]float64, c [3]float64) bool {
		return distance(p, [2]float64{c[0], c[1]}) <= c[2]+1e-7
	}

	var welzl func(points [][2]float64, boundary [][2]float64) [3]float64
	welzl = func(points [][2]float64, boundary [][2]float64) [3]float64 {
		if len(boundary) == 3 || len(points) == 0 {
			switch len(boundary) {
			case 0:
				return [3]float64{0, 0, 0}
			case 1:
				return [3]float64{boundary[0][0], boundary[0][1], 0}
			case 2:
				return circleFromTwo(boundary[0], boundary[1])
			default:
				return circleFromThree(boundary[0], boundary[1], boundary[2])
			}
		}
		p := points[0]
		c := welzl(points[1:], boundary)
		if isInside(p, c) {
			return c
		}
		nextBoundary := make([][2]float64, len(boundary)+1)
		copy(nextBoundary, boundary)
		nextBoundary[len(boundary)] = p
		return welzl(points[1:], nextBoundary)
	}

	res := welzl(pts, nil)
	return []float64{res[0], res[1], res[2]}
}
