// @desc see:https://leetcode.com/problems/design-auction-system/description/

type bidEntry3815 struct {
	amount int
	userId int
}

type bidHeap3815 []bidEntry3815

func (h *bidHeap3815) less(i, j int) bool {
	if (*h)[i].amount != (*h)[j].amount {
		return (*h)[i].amount > (*h)[j].amount
	}
	return (*h)[i].userId > (*h)[j].userId
}

func (h *bidHeap3815) push(v bidEntry3815) {
	*h = append(*h, v)
	i := len(*h) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.less(i, p) {
			break
		}
		(*h)[i], (*h)[p] = (*h)[p], (*h)[i]
		i = p
	}
}

func (h *bidHeap3815) pop() bidEntry3815 {
	s := *h
	top := s[0]
	last := s[len(s)-1]
	s = s[:len(s)-1]
	n := len(s)
	if n > 0 {
		s[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && h.less(l, best) {
				best = l
			}
			if r < n && h.less(r, best) {
				best = r
			}
			if best == i {
				break
			}
			s[i], s[best] = s[best], s[i]
			i = best
		}
	}
	*h = s
	return top
}

type auctionItem3815 struct {
	bids map[int]int
	heap bidHeap3815
}

type AuctionSystem struct {
	items map[int]*auctionItem3815
}

func Constructor() AuctionSystem {
	return AuctionSystem{
		items: make(map[int]*auctionItem3815),
	}
}

func (this *AuctionSystem) AddBid(userId int, itemId int, bidAmount int) {
	entry, ok := this.items[itemId]
	if !ok {
		entry = &auctionItem3815{
			bids: make(map[int]int),
		}
		this.items[itemId] = entry
	}
	entry.bids[userId] = bidAmount
	entry.heap.push(bidEntry3815{amount: bidAmount, userId: userId})
}

func (this *AuctionSystem) UpdateBid(userId int, itemId int, newAmount int) {
	entry := this.items[itemId]
	entry.bids[userId] = newAmount
	entry.heap.push(bidEntry3815{amount: newAmount, userId: userId})
}

func (this *AuctionSystem) RemoveBid(userId int, itemId int) {
	entry := this.items[itemId]
	delete(entry.bids, userId)
}

func (this *AuctionSystem) GetHighestBidder(itemId int) int {
	entry, ok := this.items[itemId]
	if !ok {
		return -1
	}
	for len(entry.heap) > 0 {
		top := entry.heap[0]
		if cur, exists := entry.bids[top.userId]; exists && cur == top.amount {
			return top.userId
		}
		entry.heap.pop()
	}
	return -1
}
