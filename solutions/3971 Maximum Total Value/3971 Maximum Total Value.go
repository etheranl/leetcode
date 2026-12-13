// @desc see:https://leetcode.com/problems/maximum-total-value/description/

func maxTotalValue(value []int, decay []int, m int) int {
	n := len(value)
	mx := 0
	for _, v := range value {
		if v > mx {
			mx = v
		}
	}

	m64 := int64(m)
	countAtLeast := func(x int) int64 {
		var cnt int64
		for i := 0; i < n; i++ {
			if value[i] >= x {
				cnt += int64((value[i]-x)/decay[i] + 1)
				if cnt > m64 {
					return cnt
				}
			}
		}
		return cnt
	}

	const mod = int64(1000000007)
	sumAtLeast := func(x int) (int64, int64) {
		var sum, cnt int64
		for i := 0; i < n; i++ {
			if value[i] >= x {
				t := int64((value[i]-x)/decay[i] + 1)
				cnt += t
				first := int64(value[i])
				last := first - int64(decay[i])*(t-1)
				a, b := first+last, t
				if a&1 == 0 {
					a /= 2
				} else {
					b /= 2
				}
				term := ((a % mod) * (b % mod)) % mod
				sum = (sum + term) % mod
			}
		}
		return sum, cnt
	}

	if countAtLeast(1) <= m64 {
		s, _ := sumAtLeast(1)
		return int(s)
	}

	left, right := 2, mx
	for left <= right {
		mid := left + (right-left)/2
		if countAtLeast(mid) <= m64 {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	sum, cnt := sumAtLeast(left)
	rem := (m64 - cnt) % mod
	ans := (sum + (rem*int64(left-1))%mod) % mod
	return int(ans)
}
