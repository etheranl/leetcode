# [2098. 长度为 K 的最大偶数和子序列 (Subsequence of Size K With the Largest Even Sum) 🔒](https://leetcode.cn/problems/subsequence-of-size-k-with-the-largest-even-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequence-of-size-k-with-the-largest-even-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/) | 源码：[JavaScript](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.js) · [Go](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.go) · [Rust](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> 。找出&nbsp;<code>nums</code> 长度为 <code>k</code> 的所有子序列中的 <strong>最大偶数和</strong> 。<br />
返回<strong>此总和</strong>，如果此总和不存在，则返回 <code>-1</code>。<br />
<strong>子序列</strong> 是一个数组，可以通过删除一些元素或不删除任何元素而从另一个数组派生，而不改变其余元素的顺序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> nums = [4,1,5,3,1], k = 3
<strong>输出:</strong> 12
<strong>解释:</strong>
具有最大可能偶数和的子序列是[4,5,3]。它的和为 4 + 5 + 3 = 12
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,6,2], k = 3
<strong>输出:</strong> 12
<strong>解释:</strong>
具有最大可能偶数和的子序列是[4,6,2]。它的和为 4 + 6 + 2 = 12
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,3,5], k = 1
<strong>输出:</strong> -1
<strong>解释:</strong>
长度为 1 的 NUM 的子序列没有偶数和。
</pre>

<p>&nbsp;</p>

<p><strong>Constraints:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 子序列不要求连续，和的奇偶由奇数个数决定。先取最大的 $k$ 个数；若已为偶数则最优。否则须换一个数以改变奇偶，且尽量少损失。
>
> 两种替换：在已选中用最小偶数换未选最大奇数，或用最小奇数换未选最大偶数。取较大者；无法换成偶数则 $-1$。

我们注意到，题目选取的是子序列，因此我们可以考虑先对数组进行排序。

接下来，我们先贪心地选取最大的 $k$ 个数，如果这些数的和为偶数，则直接返回这个和 $\textit{ans}$。

否则，我们有两种贪心策略：

1. 在最大的 $k$ 个数中，找到一个最小的偶数 $\textit{mi1}$，然后在剩下的 $n - k$ 个数中，找到一个最大的奇数 $\textit{mx1}$，将 $\textit{mi1}$ 替换为 $\textit{mx1}$，如果存在这样的替换，那么替换后的和 $\textit{ans} - \textit{mi1} + \textit{mx1}$ 一定是偶数；
1. 在最大的 $k$ 个数中，找到一个最小的奇数 $\textit{mi2}$，然后在剩下的 $n - k$ 个数中，找到一个最大的偶数 $\textit{mx2}$，将 $\textit{mi2}$ 替换为 $\textit{mx2}$，如果存在这样的替换，那么替换后的和 $\textit{ans} - \textit{mi2} + \textit{mx2}$ 一定是偶数。

我们取最大的偶数和作为答案。如果不存在偶数和，则返回 $-1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Order does not matter; parity of the sum is the number of odds. Take the $k$ largest numbers; if even, stop. Otherwise swap one value to flip parity with minimal loss.
>
> Either replace the smallest chosen even by the largest leftover odd, or the smallest chosen odd by the largest leftover even. Keep the better; if neither works, return $-1$.

We notice that the problem involves selecting a subsequence, so we can consider sorting the array first.

Next, we greedily select the largest $k$ numbers. If the sum of these numbers is even, we directly return this sum $\textit{ans}$.

Otherwise, we have two greedy strategies:

1. Among the largest $k$ numbers, find the smallest even number $\textit{mi1}$, and then among the remaining $n - k$ numbers, find the largest odd number $\textit{mx1}$. Replace $\textit{mi1}$ with $\textit{mx1}$. If such a replacement exists, then the sum after replacement $\textit{ans} - \textit{mi1} + \textit{mx1}$ is guaranteed to be even;
2. Among the largest $k$ numbers, find the smallest odd number $\textit{mi2}$, and then among the remaining $n - k$ numbers, find the largest even number $\textit{mx2}$. Replace $\textit{mi2}$ with $\textit{mx2}$. If such a replacement exists, then the sum after replacement $\textit{ans} - \textit{mi2} + \textit{mx2}$ is guaranteed to be even.

We take the largest even sum as the answer. If no even sum exists, return $-1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 k"]) --> A["将 nums 升序排序, 累加最大 k 个数之和 ans"]
    A --> B{"ans 为偶数?"}
    B -->|"是"| Z(["直接返回最大偶数和 ans"])
    B -->|"否"| C["记录未选区最大奇偶与已选区最小奇偶"]
    C --> D["尝试小奇换大偶或小偶换大奇, 取较大合法结果"]
    D --> E{"存在可行替换?"}
    E -->|"是"| F(["返回替换后最大偶数和"])
    E -->|"否"| G(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2098 Subsequence of Size K With the Largest Even Sum.js](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/
 */

function largestEvenSum(nums, k) {
    nums.sort((a, b)=>a - b);
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < k; ++i){
        ans += nums[n - i - 1];
    }
    if (ans % 2 === 0) {
        return ans;
    }
    const inf = 1 << 29;
    let mx1 = -inf, mx2 = -inf;
    for(let i = 0; i < n - k; ++i){
        if (nums[i] % 2 === 1) {
            mx1 = nums[i];
        } else {
            mx2 = nums[i];
        }
    }
    let mi1 = inf, mi2 = inf;
    for(let i = n - 1; i >= n - k; --i){
        if (nums[i] % 2 === 1) {
            mi2 = nums[i];
        } else {
            mi1 = nums[i];
        }
    }
    ans = Math.max(ans - mi1 + mx1, ans - mi2 + mx2);
    return ans < 0 ? -1 : ans;
}
```

### Go

> 源码：[2098 Subsequence of Size K With the Largest Even Sum.go](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/

func largestEvenSum(nums []int, k int) int64 {
	sort.Ints(nums)
	ans := 0
	n := len(nums)
	for i := 0; i < k; i++ {
		ans += nums[n-1-i]
	}
	if ans%2 == 0 {
		return int64(ans)
	}
	const inf = 1 << 29
	mx1, mx2 := -inf, -inf
	for _, x := range nums[:n-k] {
		if x%2 == 1 {
			mx1 = x
		} else {
			mx2 = x
		}
	}
	mi1, mi2 := inf, inf
	for i := n - 1; i >= n-k; i-- {
		if nums[i]%2 == 1 {
			mi2 = nums[i]
		} else {
			mi1 = nums[i]
		}
	}
	ans = max(-1, max(ans-mi1+mx1, ans-mi2+mx2))
	if ans%2 < 0 {
		return -1
	}
	return int64(ans)
}
```

### Rust

> 源码：[2098 Subsequence of Size K With the Largest Even Sum.rs](./2098%20Subsequence%20of%20Size%20K%20With%20the%20Largest%20Even%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/

impl Solution {
    pub fn largest_even_sum(mut nums: Vec<i32>, k: i32) -> i64 {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let sum: i64 = nums[n - k..].iter().map(|&x| x as i64).sum();
        if sum % 2 == 0 {
            return sum;
        }
        let mut mx_odd: Option<i64> = None;
        let mut mx_even: Option<i64> = None;
        for &x in &nums[..n - k] {
            if x % 2 == 1 {
                mx_odd = Some(x as i64);
            } else {
                mx_even = Some(x as i64);
            }
        }
        let mut mi_odd: Option<i64> = None;
        let mut mi_even: Option<i64> = None;
        for &x in nums[n - k..].iter().rev() {
            if x % 2 == 1 {
                mi_odd = Some(x as i64);
            } else {
                mi_even = Some(x as i64);
            }
        }
        let mut ans = -1i64;
        if let (Some(mi_e), Some(mx_o)) = (mi_even, mx_odd) {
            ans = ans.max(sum - mi_e + mx_o);
        }
        if let (Some(mi_o), Some(mx_e)) = (mi_odd, mx_even) {
            ans = ans.max(sum - mi_o + mx_e);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2098](https://leetcode.cn/problems/subsequence-of-size-k-with-the-largest-even-sum/description/) · [LeetCode #2098](https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/)。
