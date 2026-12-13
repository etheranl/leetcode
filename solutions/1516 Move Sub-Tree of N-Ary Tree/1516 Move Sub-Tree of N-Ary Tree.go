// @desc see:https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Children []*Node
 * }
 */

func moveSubTree(root *Node, p *Node, q *Node) *Node {
	for _, child := range q.Children {
		if child == p {
			return root
		}
	}

	var findParent func(node, target *Node) *Node
	findParent = func(node, target *Node) *Node {
		if node == nil {
			return nil
		}
		for _, child := range node.Children {
			if child == target {
				return node
			}
			if parent := findParent(child, target); parent != nil {
				return parent
			}
		}
		return nil
	}

	var isDescendant func(target, node *Node) bool
	isDescendant = func(target, node *Node) bool {
		if node == nil {
			return false
		}
		if node == target {
			return true
		}
		for _, child := range node.Children {
			if isDescendant(target, child) {
				return true
			}
		}
		return false
	}

	removeChild := func(parent, target *Node) {
		next := make([]*Node, 0, len(parent.Children))
		for _, child := range parent.Children {
			if child != target {
				next = append(next, child)
			}
		}
		parent.Children = next
	}

	pParent := findParent(root, p)
	qParent := findParent(root, q)

	if isDescendant(q, p) {
		removeChild(qParent, q)
		q.Children = append(q.Children, p)
		if pParent == nil {
			return q
		}
		for i, child := range pParent.Children {
			if child == p {
				pParent.Children[i] = q
				break
			}
		}
	} else {
		q.Children = append(q.Children, p)
		removeChild(pParent, p)
	}

	return root
}
