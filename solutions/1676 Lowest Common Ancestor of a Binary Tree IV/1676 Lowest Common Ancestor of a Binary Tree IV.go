// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-iv/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func lowestCommonAncestor(root *TreeNode, nodes []*TreeNode) *TreeNode {
	s := make(map[int]bool, len(nodes))
	for _, node := range nodes {
		s[node.Val] = true
	}
	var dfs func(*TreeNode) *TreeNode
	dfs = func(node *TreeNode) *TreeNode {
		if node == nil || s[node.Val] {
			return node
		}
		left, right := dfs(node.Left), dfs(node.Right)
		if left != nil && right != nil {
			return node
		}
		if left != nil {
			return left
		}
		return right
	}
	return dfs(root)
}
