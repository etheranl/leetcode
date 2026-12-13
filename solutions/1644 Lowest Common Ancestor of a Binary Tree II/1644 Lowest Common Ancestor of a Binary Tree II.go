// @desc see:https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func lowestCommonAncestor(root *TreeNode, p *TreeNode, q *TreeNode) *TreeNode {
	var ans *TreeNode
	var dfs func(*TreeNode) bool
	dfs = func(node *TreeNode) bool {
		if node == nil {
			return false
		}
		l := dfs(node.Left)
		r := dfs(node.Right)
		self := (p != nil && node.Val == p.Val) || (q != nil && node.Val == q.Val)
		if (l && r) || ((l || r) && self) {
			ans = node
		}
		return l || r || self
	}
	dfs(root)
	return ans
}
