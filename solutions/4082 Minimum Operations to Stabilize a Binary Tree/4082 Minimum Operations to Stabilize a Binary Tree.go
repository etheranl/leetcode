// @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

type heap64 struct {
	items []int64
	isMax bool
}

func (h *heap64) better(a, b int64) bool {
	if h.isMax {
		return a > b
	}
	return a < b
}

func (h *heap64) peek() int64 {
	return h.items[0]
}

func (h *heap64) push(val int64) {
	h.items = append(h.items, val)
	i := len(h.items) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.better(h.items[i], h.items[p]) {
			break
		}
		h.items[i], h.items[p] = h.items[p], h.items[i]
		i = p
	}
}

func (h *heap64) pop() int64 {
	items := h.items
	top := items[0]
	last := items[len(items)-1]
	items = items[:len(items)-1]
	if len(items) > 0 {
		items[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < len(items) && h.better(items[l], items[best]) {
				best = l
			}
			if r < len(items) && h.better(items[r], items[best]) {
				best = r
			}
			if best == i {
				break
			}
			items[i], items[best] = items[best], items[i]
			i = best
		}
	}
	h.items = items
	return top
}

type treeState struct {
	left        heap64
	right       heap64
	leftOffset  int64
	rightOffset int64
	cost        int64
}

func stabilizeBinaryTree(root *TreeNode) int64 {
	if root == nil {
		return 0
	}

	addLeft := func(s *treeState, x int64) {
		if s.right.peek()+s.rightOffset < x {
			y := s.right.pop() + s.rightOffset
			s.cost += x - y
			s.right.push(x - s.rightOffset)
			x = y
		}
		s.left.push(x - s.leftOffset)
	}

	addRight := func(s *treeState, x int64) {
		if s.left.peek()+s.leftOffset > x {
			y := s.left.pop() + s.leftOffset
			s.cost += y - x
			s.left.push(x - s.leftOffset)
			x = y
		}
		s.right.push(x - s.rightOffset)
	}

	merge := func(u, v *treeState) *treeState {
		if len(u.left.items) < len(v.left.items) {
			u, v = v, u
		}
		u.cost += v.cost
		for _, val := range v.left.items {
			addLeft(u, val+v.leftOffset)
		}
		for _, val := range v.right.items {
			addRight(u, val+v.rightOffset)
		}
		return u
	}

	type stackItem struct {
		node    *TreeNode
		visited bool
	}
	stk := []stackItem{{node: root, visited: false}}
	var dp []*treeState
	for len(stk) > 0 {
		item := stk[len(stk)-1]
		stk = stk[:len(stk)-1]
		node := item.node
		if !item.visited {
			stk = append(stk, stackItem{node: node, visited: true})
			if node.Right != nil {
				stk = append(stk, stackItem{node: node.Right, visited: false})
			}
			if node.Left != nil {
				stk = append(stk, stackItem{node: node.Left, visited: false})
			}
			continue
		}
		v := int64(node.Val)
		state := &treeState{
			left:  heap64{items: []int64{v}, isMax: true},
			right: heap64{items: []int64{v}, isMax: false},
		}
		childCount := 0
		if node.Left != nil {
			childCount++
		}
		if node.Right != nil {
			childCount++
		}
		for i := 0; i < childCount; i++ {
			child := dp[len(dp)-1]
			dp = dp[:len(dp)-1]
			child.leftOffset--
			child.rightOffset++
			state = merge(state, child)
		}
		dp = append(dp, state)
	}
	return dp[0].cost
}
