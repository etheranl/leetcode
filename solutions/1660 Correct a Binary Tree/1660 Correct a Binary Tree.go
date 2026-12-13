// @desc see:https://leetcode.com/problems/correct-a-binary-tree/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func correctBinaryTree(root *TreeNode) *TreeNode {
	vis := make(map[*TreeNode]bool)
	var dfs func(*TreeNode) *TreeNode
	dfs = func(node *TreeNode) *TreeNode {
		if node == nil || vis[node.Right] {
			return nil
		}
		vis[node] = true
		node.Right = dfs(node.Right)
		node.Left = dfs(node.Left)
		return node
	}
	return dfs(root)
}
