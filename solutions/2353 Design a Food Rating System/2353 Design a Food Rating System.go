// @desc see:https://leetcode.com/problems/design-a-food-rating-system/description/

import "container/heap"

type foodItem struct {
	food   string
	rating int
}

type foodHeap []foodItem

func (h foodHeap) Len() int { return len(h) }
func (h foodHeap) Less(i, j int) bool {
	if h[i].rating != h[j].rating {
		return h[i].rating > h[j].rating
	}
	return h[i].food < h[j].food
}
func (h foodHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *foodHeap) Push(x interface{}) { *h = append(*h, x.(foodItem)) }
func (h *foodHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type FoodRatings struct {
	foodToCuisine  map[string]string
	foodToRating   map[string]int
	cuisineToFoods map[string]*foodHeap
}

func Constructor(foods []string, cuisines []string, ratings []int) FoodRatings {
	fr := FoodRatings{
		foodToCuisine:  make(map[string]string, len(foods)),
		foodToRating:   make(map[string]int, len(foods)),
		cuisineToFoods: make(map[string]*foodHeap),
	}
	for i, food := range foods {
		cuisine := cuisines[i]
		rating := ratings[i]
		fr.foodToCuisine[food] = cuisine
		fr.foodToRating[food] = rating
		h, ok := fr.cuisineToFoods[cuisine]
		if !ok {
			h = &foodHeap{}
			fr.cuisineToFoods[cuisine] = h
		}
		heap.Push(h, foodItem{food: food, rating: rating})
	}
	return fr
}

func (this *FoodRatings) ChangeRating(food string, newRating int) {
	cuisine := this.foodToCuisine[food]
	this.foodToRating[food] = newRating
	heap.Push(this.cuisineToFoods[cuisine], foodItem{food: food, rating: newRating})
}

func (this *FoodRatings) HighestRated(cuisine string) string {
	h := this.cuisineToFoods[cuisine]
	for h.Len() > 0 {
		top := (*h)[0]
		if this.foodToRating[top.food] == top.rating {
			return top.food
		}
		heap.Pop(h)
	}
	return ""
}
