# [2968. 执行操作使频率分数最大 (Apply Operations to Maximize Frequency Score)](https://leetcode.cn/problems/apply-operations-to-maximize-frequency-score/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/apply-operations-to-maximize-frequency-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/) | 源码：[JavaScript](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.js) · [Go](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.go) · [Rust](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p>你可以对数组执行 <strong>至多</strong>&nbsp;<code>k</code>&nbsp;次操作：</p>

<ul>
	<li>从数组中选择一个下标 <code>i</code>&nbsp;，将&nbsp;<code>nums[i]</code> <strong>增加</strong>&nbsp;或者&nbsp;<strong>减少</strong>&nbsp;<code>1</code>&nbsp;。</li>
</ul>

<p>最终数组的频率分数定义为数组中众数的 <strong>频率</strong>&nbsp;。</p>

<p>请你返回你可以得到的 <strong>最大</strong>&nbsp;频率分数。</p>

<p>众数指的是数组中出现次数最多的数。一个元素的频率指的是数组中这个元素的出现次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,6,4], k = 3
<b>输出：</b>3
<b>解释：</b>我们可以对数组执行以下操作：
- 选择 i = 0 ，将 nums[0] 增加 1 。得到数组 [2,2,6,4] 。
- 选择 i = 3 ，将 nums[3] 减少 1 ，得到数组 [2,2,6,3] 。
- 选择 i = 3 ，将 nums[3] 减少 1 ，得到数组 [2,2,6,2] 。
元素 2 是最终数组中的众数，出现了 3 次，所以频率分数为 3 。
3 是所有可行方案里的最大频率分数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,4,4,2,4], k = 0
<b>输出：</b>3
<b>解释：</b>我们无法执行任何操作，所以得到的频率分数是原数组中众数的频率 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>14</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找

> **思考**
>
> 最多花 $k$ 次 $\pm 1$ 把尽量多的数变成同一个值。排序后最优是一段连续子数组都改到其中位数。长度 $\textit{mid}$ 可行则更短也可行，故二分长度。
>
> 前缀和在 $O(1)$ 内算一段改到中位的代价。 $n \le 10^5$ 时 $O(n \log n)$ 次检查可接受。

题目求的是在最多进行 $k$ 次操作的情况下，我们能得到的众数的最大频率。如果我们将数组 $\textit{nums}$ 按照从小到大的顺序排列，那么最好就是将一段连续的数字都变成同一个数，这样可以使得操作次数较少，并且众数的频率较高。

因此，我们不妨先对数组 $\textit{nums}$ 进行排序。

接下来，我们再分析，如果一个频率 $x$ 是可行的，那么对于任意 $y \le x$，频率 $y$ 也是可行的，这存在着单调性。因此，我们可以通过二分查找，找到最大的满足条件的频率。

我们二分枚举频率，定义二分查找的左边界 $l = 0$，右边界 $r = n$，其中 $n$ 是数组的长度。每次二分查找的过程中，我们取中间值 $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$，然后判断 $\textit{nums}$ 中是否存在一个长度为 $\textit{mid}$ 的连续子数组，使得这个子数组中的所有元素都变成这个子数组的中位数，且操作次数不超过 $k$。如果存在，那么我们就将左边界 $l$ 更新为 $\textit{mid}$，否则我们就将右边界 $r$ 更新为 $\textit{mid} - 1$。

为了判断是否存在这样的子数组，我们可以使用前缀和。我们首先定义两个指针 $i$ 和 $j$，初始时 $i = 0$, $j = i + \textit{mid}$。那么 $\textit{nums}[i]$ 到 $\textit{nums}[j - 1]$ 这一段的元素都变成 $\textit{nums}[(i + j) / 2]$，所需要的操作次数为 $\textit{left} + \textit{right}$，其中：

$$
\begin{aligned}
\textit{left} &= \sum_{k = i}^{(i + j) / 2 - 1} (\textit{nums}[(i + j) / 2] - \textit{nums}[k]) \\
&= ((i + j) / 2 - i) \times \textit{nums}[(i + j) / 2] - \sum_{k = i}^{(i + j) / 2 - 1} \textit{nums}[k]
\end{aligned}
$$

$$
\begin{aligned}
\textit{right} &= \sum_{k = (i + j) / 2 + 1}^{j} (\textit{nums}[k] - \textit{nums}[(i + j) / 2]) \\
&= \sum_{k = (i + j) / 2 + 1}^{j} \textit{nums}[k] - (j - (i + j) / 2) \times \textit{nums}[(i + j) / 2]
\end{aligned}
$$

我们可以通过前缀和数组 $s$ 来计算 $\sum_{k = i}^{j} \textit{nums}[k]$，从而在 $O(1)$ 的时间内计算出 $\textit{left}$ 和 $\textit{right}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Sum + Binary Search

> **Thinking**
>
> At most $k$ increments or decrements should make as many values equal as possible. After sorting, an optimum is a contiguous segment moved onto its median. Feasibility is monotone in the length, so binary-search that length.
>
> Prefix sums cost a median move in $O(1)$. $n \le 10^5$ admits $O(n \log n)$ checks.

The problem asks for the maximum frequency of the mode we can get after performing at most $k$ operations. If we sort the array $\textit{nums}$ in ascending order, it would be best to turn a continuous segment of numbers into the same number, which can reduce the number of operations and increase the frequency of the mode.

Therefore, we might as well sort the array $\textit{nums}$ first.

Next, we analyze that if a frequency $x$ is feasible, then for any $y \le x$, the frequency $y$ is also feasible, which shows monotonicity. Therefore, we can use binary search to find the maximum feasible frequency.

We binary search the frequency, define the left boundary of the binary search as $l = 0$, and the right boundary as $r = n$, where $n$ is the length of the array. In each binary search process, we take the middle value $\textit{mid} = \lfloor \frac{l + r + 1}{2} \rfloor$, and then determine whether there exists a continuous subarray of length $\textit{mid}$ in $\textit{nums}$, such that all elements in this subarray become the median of this subarray, and the number of operations does not exceed $k$. If it exists, then we update the left boundary $l$ to $\textit{mid}$, otherwise we update the right boundary $r$ to $\textit{mid} - 1$.

To determine whether such a subarray exists, we can use prefix sum. We first define two pointers $i$ and $j$, initially $i = 0$, $j = i + \textit{mid}$. Then all elements from $\textit{nums}[i]$ to $\textit{nums}[j - 1]$ are changed to $\textit{nums}[(i + j) / 2]$, and the number of operations required is $\textit{left} + \textit{right}$, where:

$$
\begin{aligned}
\textit{left} &= \sum_{k = i}^{(i + j) / 2 - 1} (\textit{nums}[(i + j) / 2] - \textit{nums}[k]) \\
&= ((i + j) / 2 - i) \times \textit{nums}[(i + j) / 2] - \sum_{k = i}^{(i + j) / 2 - 1} \textit{nums}[k]
\end{aligned}
$$

$$
\begin{aligned}
\textit{right} &= \sum_{k = (i + j) / 2 + 1}^{j} (\textit{nums}[k] - \textit{nums}[(i + j) / 2]) \\
&= \sum_{k = (i + j) / 2 + 1}^{j} \textit{nums}[k] - (j - (i + j) / 2) \times \textit{nums}[(i + j) / 2]
\end{aligned}
$$

We can use the prefix sum array $s$ to calculate $\sum_{k = i}^{j} \textit{nums}[k]$, so as to calculate $\textit{left}$ and $\textit{right}$ in $O(1)$ time.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["排序 nums 并计算前缀和 s，二分目标频率区间 [0, n]"]
    A --> B["取中点 mid，滑窗枚举所有长为 mid 的子数组"]
    B --> C["用前缀和 s 在 O(1) 内计算该段改至中位数的代价"]
    C --> D{"存在代价 ≤ k 的窗口?"}
    D -->|"是"| E["可行：下界 l = mid"]
    D -->|"否"| F["不可行：上界 r = mid - 1"]
    E --> G{"二分结束?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最大频率 l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2968 Apply Operations to Maximize Frequency Score.js](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxFrequencyScore(nums, k) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 1; i <= n; i++){
        s[i] = s[i - 1] + nums[i - 1];
    }
    let l = 0;
    let r = n;
    while(l < r){
        const mid = l + r + 1 >> 1;
        let ok = false;
        for(let i = 0; i <= n - mid; i++){
            const j = i + mid;
            const x = nums[Math.floor((i + j) / 2)];
            const left = (Math.floor((i + j) / 2) - i) * x - (s[Math.floor((i + j) / 2)] - s[i]);
            const right = s[j] - s[Math.floor((i + j) / 2)] - (j - Math.floor((i + j) / 2)) * x;
            if (left + right <= k) {
                ok = true;
                break;
            }
        }
        if (ok) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l;
}
```

### Go

> 源码：[2968 Apply Operations to Maximize Frequency Score.go](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.go)

```go
// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/

func maxFrequencyScore(nums []int, k int64) int {
	sort.Ints(nums)
	n := len(nums)
	s := make([]int64, n+1)
	for i := 1; i <= n; i++ {
		s[i] = s[i-1] + int64(nums[i-1])
	}

	l, r := 0, n
	for l < r {
		mid := (l + r + 1) >> 1
		ok := false

		for i := 0; i <= n-mid; i++ {
			j := i + mid
			x := int64(nums[(i+j)/2])
			left := (int64((i+j)/2-i) * x) - (s[(i+j)/2] - s[i])
			right := (s[j] - s[(i+j)/2]) - (int64(j-(i+j)/2) * x)

			if left+right <= k {
				ok = true
				break
			}
		}

		if ok {
			l = mid
		} else {
			r = mid - 1
		}
	}

	return l
}
```

### Rust

> 源码：[2968 Apply Operations to Maximize Frequency Score.rs](./2968%20Apply%20Operations%20to%20Maximize%20Frequency%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/

impl Solution {
    pub fn max_frequency_score(mut nums: Vec<i32>, k: i64) -> i32 {
        nums.sort_unstable();
        let n = nums.len();
        let mut s = vec![0i64; n + 1];
        for i in 1..=n {
            s[i] = s[i - 1] + nums[i - 1] as i64;
        }
        let mut l = 0usize;
        let mut r = n;
        while l < r {
            let mid = (l + r + 1) >> 1;
            let mut ok = false;
            for i in 0..=(n - mid) {
                let j = i + mid;
                let m = (i + j) / 2;
                let x = nums[m] as i64;
                let left = (m - i) as i64 * x - (s[m] - s[i]);
                let right = (s[j] - s[m]) - (j - m) as i64 * x;
                if left + right <= k {
                    ok = true;
                    break;
                }
            }
            if ok {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2968](https://leetcode.cn/problems/apply-operations-to-maximize-frequency-score/description/) · [LeetCode #2968](https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/description/)。
