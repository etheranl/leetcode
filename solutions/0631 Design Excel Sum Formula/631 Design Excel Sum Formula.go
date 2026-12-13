// @desc see:https://leetcode.com/problems/design-excel-sum-formula/description/

import (
	"fmt"
	"strconv"
	"strings"
)

type Excel struct {
	height       int
	width        int
	matrix       [][]int
	formulas     map[string][][2]int
	dependencies map[string]map[string]struct{}
}

func Constructor(height int, width byte) Excel {
	w := int(width-'A') + 1
	matrix := make([][]int, height)
	for i := range matrix {
		matrix[i] = make([]int, w)
	}
	return Excel{
		height:       height,
		width:        w,
		matrix:       matrix,
		formulas:     make(map[string][][2]int),
		dependencies: make(map[string]map[string]struct{}),
	}
}

func (this *Excel) clearFormula(cellKey string) {
	oldCells, ok := this.formulas[cellKey]
	if !ok {
		return
	}
	for _, rc := range oldCells {
		depKey := fmt.Sprintf("%d:%c", rc[0]+1, byte('A'+rc[1]))
		if deps := this.dependencies[depKey]; deps != nil {
			delete(deps, cellKey)
		}
	}
	delete(this.formulas, cellKey)
}

func (this *Excel) Set(row int, column byte, val int) {
	col := int(column - 'A')
	key := fmt.Sprintf("%d:%c", row, column)
	this.matrix[row-1][col] = val
	this.clearFormula(key)
	this.updateDependents(row, column)
}

func (this *Excel) Get(row int, column byte) int {
	col := int(column - 'A')
	return this.matrix[row-1][col]
}

func (this *Excel) Sum(row int, column byte, numbers []string) int {
	col := int(column - 'A')
	cellKey := fmt.Sprintf("%d:%c", row, column)
	var cells [][2]int

	for _, num := range numbers {
		if idx := strings.IndexByte(num, ':'); idx != -1 {
			start := num[:idx]
			end := num[idx+1:]
			startCol := int(start[0] - 'A')
			startRow, _ := strconv.Atoi(start[1:])
			startRow--
			endCol := int(end[0] - 'A')
			endRow, _ := strconv.Atoi(end[1:])
			endRow--
			for r := startRow; r <= endRow; r++ {
				for c := startCol; c <= endCol; c++ {
					cells = append(cells, [2]int{r, c})
				}
			}
		} else {
			c := int(num[0] - 'A')
			r, _ := strconv.Atoi(num[1:])
			r--
			cells = append(cells, [2]int{r, c})
		}
	}

	this.clearFormula(cellKey)
	this.formulas[cellKey] = cells
	for _, rc := range cells {
		depKey := fmt.Sprintf("%d:%c", rc[0]+1, byte('A'+rc[1]))
		if this.dependencies[depKey] == nil {
			this.dependencies[depKey] = make(map[string]struct{})
		}
		this.dependencies[depKey][cellKey] = struct{}{}
	}

	total := this.calculateSum(cells)
	this.matrix[row-1][col] = total
	this.updateDependents(row, column)
	return total
}

func (this *Excel) calculateSum(cells [][2]int) int {
	sum := 0
	for _, rc := range cells {
		sum += this.matrix[rc[0]][rc[1]]
	}
	return sum
}

func (this *Excel) updateDependents(row int, column byte) {
	key := fmt.Sprintf("%d:%c", row, column)
	deps := this.dependencies[key]
	if len(deps) == 0 {
		return
	}
	for depKey := range deps {
		colon := strings.IndexByte(depKey, ':')
		depRow, _ := strconv.Atoi(depKey[:colon])
		depCol := depKey[colon+1]
		col := int(depCol - 'A')
		if cells, ok := this.formulas[depKey]; ok {
			this.matrix[depRow-1][col] = this.calculateSum(cells)
			this.updateDependents(depRow, depCol)
		}
	}
}
