// @desc see:https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/description/

/**
 * Definition for a Node.
 * type Node struct {
 *     Val int
 *     Prev *Node
 *     Next *Node
 *     Child *Node
 * }
 */
func flatten(root *Node) *Node {
	for node := root; node != nil; node = node.Next {
		if node.Child == nil {
			continue
		}
		tail := node.Child
		for tail.Next != nil {
			tail = tail.Next
		}
		tail.Next = node.Next
		if node.Next != nil {
			node.Next.Prev = tail
		}
		node.Next = node.Child
		node.Child.Prev = node
		node.Child = nil
	}
	return root
}
