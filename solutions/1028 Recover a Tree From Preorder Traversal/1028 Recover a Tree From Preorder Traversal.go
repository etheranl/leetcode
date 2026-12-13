// @desc see:https://leetcode.com/problems/recover-a-tree-from-preorder-traversal/description/

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func recoverFromPreorder(traversal string) *TreeNode {
	var stack []*TreeNode
	i := 0
	for i < len(traversal) {
		depth := 0
		for i < len(traversal) && traversal[i] == '-' {
			depth++
			i++
		}
		num := 0
		for i < len(traversal) && traversal[i] >= '0' && traversal[i] <= '9' {
			num = num*10 + int(traversal[i]-'0')
			i++
		}
		newNode := &TreeNode{Val: num}
		for len(stack) > depth {
			stack = stack[:len(stack)-1]
		}
		if len(stack) > 0 {
			parent := stack[len(stack)-1]
			if parent.Left == nil {
				parent.Left = newNode
			} else {
				parent.Right = newNode
			}
		}
		stack = append(stack, newNode)
	}
	if len(stack) == 0 {
		return nil
	}
	return stack[0]
}
