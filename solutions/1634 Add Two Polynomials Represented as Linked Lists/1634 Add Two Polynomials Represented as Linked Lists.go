// @desc see:https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/description/

/**
 * Definition for polynomial singly-linked list.
 * type PolyNode struct {
 *     Coefficient int
 *     Power int
 *     Next *PolyNode
 * }
 */

func addPoly(poly1 *PolyNode, poly2 *PolyNode) *PolyNode {
	dummy := &PolyNode{}
	curr := dummy
	for poly1 != nil && poly2 != nil {
		if poly1.Power > poly2.Power {
			curr.Next = poly1
			poly1 = poly1.Next
			curr = curr.Next
		} else if poly1.Power < poly2.Power {
			curr.Next = poly2
			poly2 = poly2.Next
			curr = curr.Next
		} else {
			c := poly1.Coefficient + poly2.Coefficient
			if c != 0 {
				curr.Next = &PolyNode{Coefficient: c, Power: poly1.Power}
				curr = curr.Next
			}
			poly1 = poly1.Next
			poly2 = poly2.Next
		}
	}
	if poly1 != nil {
		curr.Next = poly1
	} else {
		curr.Next = poly2
	}
	return dummy.Next
}
