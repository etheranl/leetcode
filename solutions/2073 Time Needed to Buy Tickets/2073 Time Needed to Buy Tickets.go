// @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/

func timeRequiredToBuy(tickets []int, k int) (ans int) {
	for i, x := range tickets {
		t := tickets[k]
		if i > k {
			t--
		}
		ans += min(x, t)
	}
	return
}
