# [3048. 标记所有下标的最早秒数 I (Earliest Second to Mark Indices I)](https://leetcode.cn/problems/earliest-second-to-mark-indices-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/earliest-second-to-mark-indices-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/) | 源码：[JavaScript](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.js) · [Go](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.go) · [Rust](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.rs)

## 题目描述

<p>给你两个下标从 <strong>1</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code> 和&nbsp;<code>changeIndices</code>&nbsp;，数组的长度分别为&nbsp;<code>n</code> 和&nbsp;<code>m</code>&nbsp;。</p>

<p>一开始，<code>nums</code>&nbsp;中所有下标都是未标记的，你的任务是标记 <code>nums</code>&nbsp;中 <strong>所有</strong>&nbsp;下标。</p>

<p>从第 <code>1</code>&nbsp;秒到第 <code>m</code>&nbsp;秒（<b>包括&nbsp;</b>第&nbsp;<code>m</code>&nbsp;秒），对于每一秒 <code>s</code>&nbsp;，你可以执行以下操作 <strong>之一</strong>&nbsp;：</p>

<ul>
	<li>选择范围&nbsp;<code>[1, n]</code>&nbsp;中的一个下标 <code>i</code>&nbsp;，并且将&nbsp;<code>nums[i]</code> <strong>减少</strong>&nbsp;<code>1</code>&nbsp;。</li>
	<li>如果&nbsp;<code>nums[changeIndices[s]]</code>&nbsp;<strong>等于</strong>&nbsp;<code>0</code>&nbsp;，<strong>标记</strong>&nbsp;下标&nbsp;<code>changeIndices[s]</code>&nbsp;。</li>
	<li>什么也不做。</li>
</ul>

<p>请你返回范围 <code>[1, m]</code>&nbsp;中的一个整数，表示最优操作下，标记&nbsp;<code>nums</code>&nbsp;中 <strong>所有</strong>&nbsp;下标的 <strong>最早秒数</strong>&nbsp;，如果无法标记所有下标，返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,2,0], changeIndices = [2,2,2,2,3,2,2,1]
<b>输出：</b>8
<b>解释：</b>这个例子中，我们总共有 8 秒。按照以下操作标记所有下标：
第 1 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [1,2,0] 。
第 2 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [0,2,0] 。
第 3 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [0,1,0] 。
第 4 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [0,0,0] 。
第 5 秒，标​​​​​记 changeIndices[5] ，也就是标记下标 3 ，因为 nums[3] 等于 0 。
第 6 秒，标​​​​​记 changeIndices[6] ，也就是标记下标 2 ，因为 nums[2] 等于 0 。
第 7 秒，什么也不做。
第 8 秒，标记 changeIndices[8] ，也就是标记下标 1 ，因为 nums[1] 等于 0 。
现在所有下标已被标记。
最早可以在第 8 秒标记所有下标。
所以答案是 8 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,3], changeIndices = [1,1,1,2,1,1,1]
<b>输出：</b>6
<b>解释：</b>这个例子中，我们总共有 7 秒。按照以下操作标记所有下标：
第 1 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,2] 。
第 2 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,1] 。
第 3 秒：选择下标 2 ，将 nums[2] 减少 1 。nums 变为 [1,0] 。
第 4 秒：标​​​​​记 changeIndices[4] ，也就是标记下标 2 ，因为 nums[2] 等于 0 。
第 5 秒：选择下标 1 ，将 nums[1] 减少 1 。nums 变为 [0,0] 。
第 6 秒：标​​​​​记 changeIndices[6] ，也就是标记下标 1 ，因为 nums[1] 等于 0 。
现在所有下标已被标记。
最早可以在第 6 秒标记所有下标。
所以答案是 6 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>Input:</strong> nums = [0,1], changeIndices = [2,2,2]
<strong>Output:</strong> -1
<strong>Explanation:</strong> 这个例子中，无法标记所有下标，因为下标 1 不在 changeIndices 中。
所以答案是 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 2000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= m == changeIndices.length &lt;= 2000</code></li>
	<li><code>1 &lt;= changeIndices[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 第 $s$ 秒只能把 $\textit{changeIndices}[s]$ 对应的值减一或标记（需已为 $0$）。 $n,m \le 2000$。能在 $t$ 秒完成则更长时间也能完成。
>
> 每个下标应尽量在其于前 $t$ 秒中最后一次出现时再标记，以便把更早的秒用来减其它数。
>
> 对 $t$ 二分：用最后出现时刻表模拟，非最后出现的秒当作一次减一额度；最后出现时额度必须够 $\textit{nums}[i]$。

我们注意到，如果我们能够在 $t$ 秒内标记所有下标，那么我们也能在 $t' \geq t$ 秒内标记所有下标。因此，我们可以使用二分查找的方法找到最早的秒数。

我们定义二分查找的左右边界分别为 $l = 1$ 和 $r = m + 1$，其中 $m$ 是数组 $\textit{changeIndices}$ 的长度。对于每一个 $t = \frac{l + r}{2}$，我们检查是否能在 $t$ 秒内标记所有下标。如果能，我们将右边界移动到 $t$，否则我们将左边界移动到 $t + 1$。最终，我们判定左边界是否大于 $m$，如果是则返回 $-1$，否则返回左边界。

题目的关键在于如何判断是否能在 $t$ 秒内标记所有下标。我们可以使用一个数组 $\textit{last}$ 记录每一个下标最晚需要被标记的时间，用一个变量 $\textit{decrement}$ 记录当前可以减少的次数，用一个变量 $\textit{marked}$ 记录已经被标记的下标的数量。

我们遍历数组 $\textit{changeIndices}$ 的前 $t$ 个元素，对于每一个元素 $i$，如果 $\textit{last}[i] = s$，那么我们需要检查 $\textit{decrement}$ 是否大于等于 $\textit{nums}[i - 1]$，如果是，我们将 $\textit{decrement}$ 减去 $\textit{nums}[i - 1]$，并且将 $\textit{marked}$ 加一；否则，我们返回 `False`。如果 $\textit{last}[i] \neq s$，那么我们可以暂时不标记下标，因此将 $\textit{decrement}$ 加一。最后，我们检查 $\textit{marked}$ 是否等于 $n$，如果是，我们返回 `True`，否则返回 `False`。

时间复杂度 $O(m \log m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{changeIndices}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Second $s$ may decrement $\textit{changeIndices}[s]$ or mark it once it is $0$. $n,m \le 2000$. Feasibility is monotone in $t$.
>
> Each index should be marked at its last occurrence among the first $t$ seconds, so earlier seconds can decrement other values.
>
> We binary-search $t$ and simulate with those last-occurrence times: other seconds become decrement tokens, and a last occurrence must have enough tokens for $\textit{nums}[i]$.

We notice that if we can mark all indices within $t$ seconds, then we can also mark all indices within $t' \geq t$ seconds. Therefore, we can use binary search to find the earliest seconds.

We define the left and right boundaries of binary search as $l = 1$ and $r = m + 1$, where $m$ is the length of the array $\textit{changeIndices}$. For each $t = \frac{l + r}{2}$, we check whether we can mark all indices within $t$ seconds. If we can, we move the right boundary to $t$, otherwise we move the left boundary to $t + 1$. Finally, we judge whether the left boundary is greater than $m$, if it is, return $-1$, otherwise return the left boundary.

The key to the problem is how to judge whether we can mark all indices within $t$ seconds. We can use an array $\textit{last}$ to record the latest time each index needs to be marked, use a variable $\textit{decrement}$ to record the current number of times that can be reduced, and use a variable $\textit{marked}$ to record the number of indices that have been marked.

We traverse the first $t$ elements of the array $\textit{changeIndices}$, for each element $i$, if $\textit{last}[i] = s$, then we need to check whether $\textit{decrement}$ is greater than or equal to $\textit{nums}[i - 1]$, if it is, we subtract $\textit{nums}[i - 1]$ from $\textit{decrement}$, and add one to $\textit{marked}$; otherwise, we return `False`. If $\textit{last}[i] \neq s$, then we can temporarily not mark the index, so we add one to $\textit{decrement}$. Finally, we check whether $\textit{marked}$ is equal to $n$, if it is, we return `True`, otherwise return `False`.

The time complexity is $O(m \log m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of $\textit{nums}$ and $\textit{changeIndices}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 changeIndices"]) --> A["在 [1, m+1] 区间二分查找最早秒数 mid"]
    A --> B["记录前 mid 秒各下标最后出现时刻 last"]
    B --> C["扫描前 mid 秒: 非 last 时刻积攒减一额度, last 时刻扣除 nums[i]"]
    C --> D{"全下标均出现且额度始终够扣?"}
    D -->|"是"| E["mid 可行, 令 r = mid"]
    D -->|"否"| F["mid 不可行, 令 l = mid + 1"]
    E --> G{"l 小于 r?"}
    F --> G
    G -->|"是"| A
    G -->|"否"| Z(["若 l ≤ m 返回 l, 否则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3048 Earliest Second to Mark Indices I.js](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} changeIndices
 * @return {number}
 */
function earliestSecondToMarkIndices(nums, changeIndices) {
    const [n, m] = [
        nums.length,
        changeIndices.length
    ];
    let [l, r] = [
        1,
        m + 1
    ];
    const check = (t)=>{
        const last = Array(n + 1).fill(0);
        for(let s = 0; s < t; ++s){
            last[changeIndices[s]] = s;
        }
        let [decrement, marked] = [
            0,
            0
        ];
        for(let s = 0; s < t; ++s){
            const i = changeIndices[s];
            if (last[i] === s) {
                if (decrement < nums[i - 1]) {
                    return false;
                }
                decrement -= nums[i - 1];
                ++marked;
            } else {
                ++decrement;
            }
        }
        return marked === n;
    };
    while(l < r){
        const mid = l + r >> 1;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return l > m ? -1 : l;
}
```

### Go

> 源码：[3048 Earliest Second to Mark Indices I.go](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.go)

```go
// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/

func earliestSecondToMarkIndices(nums []int, changeIndices []int) int {
	n, m := len(nums), len(changeIndices)
	l := sort.Search(m+1, func(t int) bool {
		last := make([]int, n+1)
		for s, i := range changeIndices[:t] {
			last[i] = s
		}
		decrement, marked := 0, 0
		for s, i := range changeIndices[:t] {
			if last[i] == s {
				if decrement < nums[i-1] {
					return false
				}
				decrement -= nums[i-1]
				marked++
			} else {
				decrement++
			}
		}
		return marked == n
	})
	if l > m {
		return -1
	}
	return l
}
```

### Rust

> 源码：[3048 Earliest Second to Mark Indices I.rs](./3048%20Earliest%20Second%20to%20Mark%20Indices%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/

impl Solution {
    pub fn earliest_second_to_mark_indices(nums: Vec<i32>, change_indices: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = change_indices.len();
        let check = |t: usize| -> bool {
            let mut last = vec![usize::MAX; n];
            for s in 0..t {
                last[change_indices[s] as usize - 1] = s;
            }
            let mut decrement = 0i64;
            let mut marked = 0usize;
            for s in 0..t {
                let idx = change_indices[s] as usize - 1;
                if last[idx] == s {
                    if decrement < nums[idx] as i64 {
                        return false;
                    }
                    decrement -= nums[idx] as i64;
                    marked += 1;
                } else {
                    decrement += 1;
                }
            }
            marked == n
        };

        let mut l = 0usize;
        let mut r = m + 1;
        while l < r {
            let mid = l + (r - l) / 2;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if l > m { -1 } else { l as i32 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3048](https://leetcode.cn/problems/earliest-second-to-mark-indices-i/description/) · [LeetCode #3048](https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/)。
