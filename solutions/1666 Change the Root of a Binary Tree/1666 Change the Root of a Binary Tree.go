// @desc see:https://leetcode.com/problems/change-the-root-of-a-binary-tree/description/

/**
 * // Definition for a Node.
 * type Node struct {
 *     Val int
 *     Left *Node
 *     Right *Node
 *     Parent *Node
 * }
 */

func flipBinaryTree(root *Node, leaf *Node) *Node {
	cur := leaf
	p := cur.Parent
	for cur != root {
		gp := p.Parent
		if cur.Left != nil {
			cur.Right = cur.Left
		}
		cur.Left = p
		p.Parent = cur
		if p.Left == cur {
			p.Left = nil
		} else if p.Right == cur {
			p.Right = nil
		}
		cur = p
		p = gp
	}
	leaf.Parent = nil
	return leaf
}
