// @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/

func minThreshold(nums []int, k int) int {
	minVal, maxVal := nums[0], nums[0]
	for _, x := range nums[1:] {
		if x < minVal {
			minVal = x
		}
		if x > maxVal {
			maxVal = x
		}
	}
	maxThreshold := maxVal - minVal + 1

	binarySearchLeft := func(arr []int, target int) int {
		l, r := 0, len(arr)
		for l < r {
			mid := (l + r) >> 1
			if arr[mid] < target {
				l = mid + 1
			} else {
				r = mid
			}
		}
		return l
	}

	countInversions := func(threshold int) bool {
		count := 0
		sortedList := make([]int, 0, len(nums))
		for i := len(nums) - 1; i >= 0; i-- {
			num := nums[i]
			leftIndex := binarySearchLeft(sortedList, num-threshold)
			rightIndex := binarySearchLeft(sortedList, num)
			count += rightIndex - leftIndex
			if count >= k {
				return true
			}
			sortedList = append(sortedList, 0)
			copy(sortedList[rightIndex+1:], sortedList[rightIndex:])
			sortedList[rightIndex] = num
		}
		return false
	}

	if !countInversions(maxThreshold) {
		return -1
	}

	left, right := 0, maxThreshold
	for left < right {
		mid := (left + right) >> 1
		if countInversions(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
