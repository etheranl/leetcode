// @desc see:https://leetcode.com/problems/check-if-two-expression-trees-are-equivalent/description/

/**
 * Definition for a binary tree node.
 * type Node struct {
 *     Val byte
 *     Left *Node
 *     Right *Node
 * }
 */

func checkEquivalence(root1 *Node, root2 *Node) bool {
	var cnt [26]int
	var dfs func(root *Node, v int)
	dfs = func(root *Node, v int) {
		if root == nil {
			return
		}
		if root.Val != '+' {
			cnt[root.Val-'a'] += v
		}
		dfs(root.Left, v)
		dfs(root.Right, v)
	}
	dfs(root1, 1)
	dfs(root2, -1)
	for _, x := range cnt {
		if x != 0 {
			return false
		}
	}
	return true
}
