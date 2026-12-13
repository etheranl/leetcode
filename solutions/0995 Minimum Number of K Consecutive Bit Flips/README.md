# [995. K 连续位的最小翻转次数 (Minimum Number of K Consecutive Bit Flips)](https://leetcode.cn/problems/minimum-number-of-k-consecutive-bit-flips/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`队列`、`数组`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-k-consecutive-bit-flips/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/description/) | 源码：[JavaScript](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.js) · [Go](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.go) · [Rust](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.rs)

## 题目描述

<p>给定一个二进制数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p><strong>k位翻转</strong> 就是从 <code>nums</code> 中选择一个长度为 <code>k</code> 的 <strong>子数组</strong> ，同时把子数组中的每一个 <code>0</code> 都改成 <code>1</code> ，把子数组中的每一个 <code>1</code> 都改成 <code>0</code> 。</p>

<p>返回数组中不存在 <code>0</code> 所需的最小 <strong>k位翻转</strong> 次数。如果不可能，则返回&nbsp;<code>-1</code>&nbsp;。</p>

<p><strong>子数组</strong> 是数组的 <strong>连续</strong> 部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,0], K = 1
<strong>输出：</strong>2
<strong>解释：</strong>先翻转 A[0]，然后翻转 A[2]。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,0], K = 2
<strong>输出：</strong>-1
<strong>解释：</strong>无论我们怎样翻转大小为 2 的子数组，我们都不能使数组变为 [1,1,1]。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,0,1,0,1,1,0], K = 3
<strong>输出：</strong>3
<strong>解释：</strong>
翻转 A[0],A[1],A[2]:&nbsp;A变成 [1,1,1,1,0,1,1,0]
翻转 A[4],A[5],A[6]:&nbsp;A变成 [1,1,1,1,1,0,0,0]
翻转 A[5],A[6],A[7]:&nbsp;A变成 [1,1,1,1,1,1,1,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每次翻转长度为 $k$ 的连续段，使全数组变为 $1$，次数最少。 $n\le 10^5$，不能模拟每次翻转。从左到右贪心：当前位在此前翻转次数后仍为 $0$，则必须在此开一段。差分数组 $O(1)$ 标记 $[i,i+k)$ 的翻转。

我们注意到，对于若干个连续的元素进行反转，其结果与对这些元素进行反转的次序无关。因此我们可以贪心地考虑每个位置需要进行反转的次数。

我们不妨从左到右处理数组。

假设当前我们需要处理位置 $i$，而位置 $i$ 左侧的元素已经被处理完毕，如果 $i$ 位置的元素为 $0$，那么我们必须进行反转操作，我们需要将 $[i,..i+k-1]$ 区间内的元素进行反转。这里我们用一个差分数组 $d$ 来维护每个位置的反转次数，那么判断当前位置 $i$ 是否需要反转，只需要看 $s = \sum_{j=0}^{i}d[j]$ 以及 $\textit{nums}[i]$ 的奇偶性，如果 $s$ 与 $\textit{nums}[i]$ 奇偶性相同，那么位置 $i$ 的元素仍然为 $0$，需要进行反转。此时我们判断一下 $i+k$ 是否超出了数组的长度，如果超出了数组的长度，那么就无法完成目标，返回 $-1$。否则我们令 $d[i]$ 增加 $1$，同时令 $d[i+k]$ 减少 $1$，然后将答案增加 $1$，并且 $s$ 增加 $1$。

这样当我们处理完数组中的所有元素时，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each move flips $k$ consecutive bits; we want the array all ones with as few moves as possible. $n\le 10^5$, so simulating flips is too slow. Greedily, if index $i$ is still $0$ after earlier flips, a new flip must start here. A difference array marks $[i,i+k)$ in $O(1)$.

We notice that the result of reversing several consecutive elements is independent of the order of the reversals. Therefore, we can greedily consider the number of reversals needed at each position.

We can process the array from left to right.

Suppose we need to process position $i$, and the elements to the left of position $i$ have been processed. If the element at position $i$ is $0$, then we must perform a reversal operation, we need to reverse the elements in the interval $[i,..i+k-1]$. Here we use a difference array $d$ to maintain the number of reversals at each position, then to determine whether the current position $i$ needs to be reversed, we only need to see $s = \sum_{j=0}^{i}d[j]$ and the parity of $\textit{nums}[i]$. If $s$ and $\textit{nums}[i]$ have the same parity, then the element at position $i$ is still $0$ and needs to be reversed. At this time, we check whether $i+k$ exceeds the length of the array. If it exceeds the length of the array, then the target cannot be achieved, return $-1$. Otherwise, we increase $d[i]$ by $1$, decrease $d[i+k]$ by $1$, increase the answer by $1$, and increase $s$ by $1$.

In this way, when we have processed all the elements in the array, we can return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums 与 k"]) --> A["初始化差分数组 d 与累计翻转 s = 0"]
    A --> B["从左到右遍历下标 i, 令 s += d[i]"]
    B --> C{"(s + nums[i]) % 2 等于 0?"}
    C -->|"否"| B
    C -->|"是"| D{"i + k 大于 n?"}
    D -->|"是"| E(["无法翻转返回 -1"])
    D -->|"否"| F["更新 d[i]++, d[i+k]--, s++, ans++"]
    F --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[995 Minimum Number of K Consecutive Bit Flips.js](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minKBitFlips(nums, k) {
    const n = nums.length;
    const d = Array(n + 1).fill(0);
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        s += d[i];
        if (s % 2 === nums[i] % 2) {
            if (i + k > n) {
                return -1;
            }
            d[i]++;
            d[i + k]--;
            s++;
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[995 Minimum Number of K Consecutive Bit Flips.go](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/description/

func minKBitFlips(nums []int, k int) (ans int) {
	n := len(nums)
	d := make([]int, n+1)
	s := 0
	for i, x := range nums {
		s += d[i]
		if s%2 == x {
			if i+k > n {
				return -1
			}
			d[i]++
			d[i+k]--
			s++
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[995 Minimum Number of K Consecutive Bit Flips.rs](./995%20Minimum%20Number%20of%20K%20Consecutive%20Bit%20Flips.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/description/

impl Solution {
    pub fn min_k_bit_flips(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let mut d = vec![0; n + 1];
        let mut ans = 0;
        let mut s = 0;
        for i in 0..n {
            s += d[i];
            if s % 2 == nums[i] {
                if i + (k as usize) > n {
                    return -1;
                }
                d[i] += 1;
                d[i + (k as usize)] -= 1;
                s += 1;
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #995](https://leetcode.cn/problems/minimum-number-of-k-consecutive-bit-flips/description/) · [LeetCode #995](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/description/)。
