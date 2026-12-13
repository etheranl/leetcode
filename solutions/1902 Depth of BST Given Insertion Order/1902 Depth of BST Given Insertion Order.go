// @desc see:https://leetcode.com/problems/depth-of-bst-given-insertion-order/description/

func maxDepthBST(order []int) int {
	n := len(order)
	parents := make([]int, n+1)
	insertOrders := make([]int, n+1)
	for i, v := range order {
		insertOrders[v] = i + 1
	}

	var stack []int
	for node := 0; node <= n; node++ {
		insertOrder := insertOrders[node]
		for len(stack) > 0 && insertOrders[stack[len(stack)-1]] > insertOrder {
			prevNode := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			if insertOrders[parents[prevNode]] < insertOrder {
				parents[prevNode] = node
			}
		}
		if len(stack) > 0 {
			parents[node] = stack[len(stack)-1]
		}
		stack = append(stack, node)
	}

	depths := make([]int, n+1)
	ans := 0
	for _, num := range order {
		depths[num] = depths[parents[num]] + 1
		if depths[num] > ans {
			ans = depths[num]
		}
	}
	return ans
}
