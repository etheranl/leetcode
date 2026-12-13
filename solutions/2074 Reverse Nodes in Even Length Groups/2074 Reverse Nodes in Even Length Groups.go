// @desc see:https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */

func reverseEvenLengthGroups(head *ListNode) *ListNode {
	var nums []int
	for cur := head; cur != nil; cur = cur.Next {
		nums = append(nums, cur.Val)
	}

	n := len(nums)
	for i, k := 0, 1; i < n; i, k = i+k, k+1 {
		if n-i < k {
			k = n - i
		}
		if k%2 == 0 {
			for l, r := i, i+k-1; l < r; l, r = l+1, r-1 {
				nums[l], nums[r] = nums[r], nums[l]
			}
		}
	}

	cur := head
	for _, num := range nums {
		cur.Val = num
		cur = cur.Next
	}
	return head
}
