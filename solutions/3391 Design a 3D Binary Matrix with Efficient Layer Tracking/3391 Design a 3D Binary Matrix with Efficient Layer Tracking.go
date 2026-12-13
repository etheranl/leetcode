// @desc see:https://leetcode.com/problems/design-a-3d-binary-matrix-with-efficient-layer-tracking/description/

type Matrix3D struct {
	n           int
	matrix      []bool
	layerCounts []int
}

func Constructor(n int) Matrix3D {
	return Matrix3D{
		n:           n,
		matrix:      make([]bool, n*n*n),
		layerCounts: make([]int, n),
	}
}

func (this *Matrix3D) SetCell(x int, y int, z int) {
	idx := (x*this.n+y)*this.n + z
	if !this.matrix[idx] {
		this.matrix[idx] = true
		this.layerCounts[x]++
	}
}

func (this *Matrix3D) UnsetCell(x int, y int, z int) {
	idx := (x*this.n+y)*this.n + z
	if this.matrix[idx] {
		this.matrix[idx] = false
		this.layerCounts[x]--
	}
}

func (this *Matrix3D) LargestMatrix() int {
	bestIdx := this.n - 1
	maxCount := -1
	for i := this.n - 1; i >= 0; i-- {
		if this.layerCounts[i] > maxCount {
			maxCount = this.layerCounts[i]
			bestIdx = i
		}
	}
	return bestIdx
}
