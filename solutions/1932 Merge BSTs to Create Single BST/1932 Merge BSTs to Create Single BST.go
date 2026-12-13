// @desc see:https://leetcode.com/problems/merge-bsts-to-create-single-bst/description/

import "math"

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */

func canMerge(trees []*TreeNode) *TreeNode {
	valueToTree := make(map[int]*TreeNode, len(trees))
	leafValues := make(map[int]bool)
	inDegree := make(map[int]int)

	for _, tree := range trees {
		valueToTree[tree.Val] = tree
		if tree.Left != nil {
			leafValues[tree.Left.Val] = true
		}
		if tree.Right != nil {
			leafValues[tree.Right.Val] = true
		}
	}

	var root *TreeNode
	for _, tree := range trees {
		if !leafValues[tree.Val] {
			if root != nil {
				return nil
			}
			root = tree
		}
		if tree.Left != nil {
			inDegree[tree.Left.Val]++
		}
		if tree.Right != nil {
			inDegree[tree.Right.Val]++
		}
	}

	if root == nil {
		return nil
	}

	var mergeTrees func(node *TreeNode) *TreeNode
	mergeTrees = func(node *TreeNode) *TreeNode {
		if node == nil {
			return nil
		}
		if node.Left == nil && node.Right == nil && valueToTree[node.Val] != nil && inDegree[node.Val] == 1 {
			tree := valueToTree[node.Val]
			if tree == node {
				return node
			}
			delete(valueToTree, node.Val)
			return mergeTrees(tree)
		}
		node.Left = mergeTrees(node.Left)
		node.Right = mergeTrees(node.Right)
		return node
	}

	var isValidBST func(node *TreeNode, mn, mx int) bool
	isValidBST = func(node *TreeNode, mn, mx int) bool {
		if node == nil {
			return true
		}
		if node.Val <= mn || node.Val >= mx {
			return false
		}
		return isValidBST(node.Left, mn, node.Val) && isValidBST(node.Right, node.Val, mx)
	}

	merged := mergeTrees(root)
	if merged == nil || len(valueToTree) > 1 || !isValidBST(merged, math.MinInt, math.MaxInt) {
		return nil
	}
	return merged
}
