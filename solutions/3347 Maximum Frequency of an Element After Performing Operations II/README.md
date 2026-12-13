# [3347. 执行操作后元素的最高频率 II (Maximum Frequency of an Element After Performing Operations II)](https://leetcode.cn/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/) | 源码：[JavaScript](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.js) · [Go](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.go) · [Rust](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和两个整数&nbsp;<code>k</code> 和&nbsp;<code>numOperations</code>&nbsp;。</p>

<p>你必须对 <code>nums</code>&nbsp;执行 <strong>操作</strong>&nbsp; <code>numOperations</code>&nbsp;次。每次操作中，你可以：</p>

<ul>
	<li>选择一个下标&nbsp;<code>i</code>&nbsp;，它在之前的操作中 <strong>没有</strong>&nbsp;被选择过。</li>
	<li>将 <code>nums[i]</code>&nbsp;增加范围&nbsp;<code>[-k, k]</code>&nbsp;中的一个整数。</li>
</ul>

<p>在执行完所有操作以后，请你返回 <code>nums</code>&nbsp;中出现 <strong>频率最高</strong>&nbsp;元素的出现次数。</p>

<p>一个元素 <code>x</code>&nbsp;的 <strong>频率</strong>&nbsp;指的是它在数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,4,5], k = 1, numOperations = 2</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>通过以下操作得到最高频率 2 ：</p>

<ul>
	<li>将&nbsp;<code>nums[1]</code>&nbsp;增加 0 ，<code>nums</code> 变为&nbsp;<code>[1, 4, 5]</code>&nbsp;。</li>
	<li>将&nbsp;<code>nums[2]</code>&nbsp;增加 -1 ，<code>nums</code> 变为&nbsp;<code>[1, 4, 4]</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,11,20,20], k = 5, numOperations = 1</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>通过以下操作得到最高频率 2 ：</p>

<ul>
	<li>将&nbsp;<code>nums[1]</code>&nbsp;增加 0 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= numOperations &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分

> **思考**
>
> 题意与 I 相同，但 $x$ 与 $k$ 可至 $10^9$，不能开真实数组，只能用有序映射做离散差分。
>
> 覆盖关系不变：仍在 $x-k$、 $x+k+1$ 与 $x$ 三处打点，排序后扫前缀和。
>
> 频率公式同为 $\min(s,\textit{cnt}[x]+\textit{numOperations})$，实现与 I 共用。

根据题目描述，对于数组 $\textit{nums}$ 中的每个元素 $x$，我们可以将其变为 $[x-k, x+k]$ 范围内的任意整数。我们希望通过对 $\textit{nums}$ 中的若干元素进行操作，使得某个整数在数组中出现的次数最多。

题目可以转化为，将每个元素 $x$ 对应的区间 $[x-k, x+k]$ 的所有元素进行合并，找出合并后区间中包含最多原始元素的整数。这可以通过差分数组来实现。

我们使用一个字典 $d$ 来记录差分数组。对于每个元素 $x$，我们在差分数组中执行以下操作：

- 在位置 $x-k$ 处加 $1$，表示从这个位置开始，有一个新的区间开始。
- 在位置 $x+k+1$ 处减 $1$，表示从这个位置开始，有一个区间结束。
- 在位置 $x$ 处加 $0$，确保位置 $x$ 存在于差分数组中，方便后续计算。

同时，我们还需要记录每个元素在原始数组中出现的次数，使用字典 $\textit{cnt}$ 来实现。

接下来，我们对差分数组进行前缀和计算，得到每个位置上有多少个区间覆盖。对于每个位置 $x$，我们计算其覆盖的区间数 $s$。接下来分类讨论：

- 如果 $x$ 在原始数组中出现过，对于 $x$ 自身的操作，没有意义，因此会有 $s - \textit{cnt}[x]$ 个其他的元素可以通过操作变为 $x$，但最多只能操作 $\textit{numOperations}$ 次，所以该位置的最大频率为 $\textit{cnt}[x] + \min(s - \textit{cnt}[x], \textit{numOperations})$。
- 如果 $x$ 在原始数组中没有出现过，那么最多只能通过操作 $\textit{numOperations}$ 次将其他元素变为 $x$，因此该位置的最大频率为 $\min(s, \textit{numOperations})$。

综合以上两种情况，我们可以统一表示为 $\min(s, \textit{cnt}[x] + \textit{numOperations})$。

最后，我们遍历所有位置，计算出每个位置的最大频率，并取其中的最大值作为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> The rule matches part I, but values and $k$ reach $10^9$, so the difference array must be a sorted map rather than a dense table.
>
> Coverage is unchanged: we still mark $x-k$, $x+k+1$, and $x$, then sweep the prefix sums.
>
> The frequency is again $\min(s,\textit{cnt}[x]+\textit{numOperations})$, so the code is the same as part I.

According to the problem description, for each element $x$ in the array $\textit{nums}$, we can change it to any integer within the range $[x-k, x+k]$. We want to perform operations on some elements in $\textit{nums}$ to maximize the frequency of a certain integer in the array.

The problem can be transformed into merging all elements in the interval $[x-k, x+k]$ corresponding to each element $x$, and finding the integer that contains the most original elements in the merged intervals. This can be implemented using a difference array.

We use a dictionary $d$ to record the difference array. For each element $x$, we perform the following operations on the difference array:

- Add $1$ at position $x-k$, indicating that a new interval starts from this position.
- Subtract $1$ at position $x+k+1$, indicating that an interval ends from this position.
- Add $0$ at position $x$, ensuring that position $x$ exists in the difference array for subsequent calculations.

At the same time, we need to record the number of occurrences of each element in the original array, using a dictionary $\textit{cnt}$ to implement this.

Next, we perform prefix sum calculation on the difference array to get how many intervals cover each position. For each position $x$, we calculate the number of intervals covering it as $s$. Then we discuss by cases:

- If $x$ appears in the original array, operations on $x$ itself are meaningless. Therefore, there are $s - \textit{cnt}[x]$ other elements that can be changed to $x$ through operations, but at most $\textit{numOperations}$ operations can be performed. So the maximum frequency at this position is $\textit{cnt}[x] + \min(s - \textit{cnt}[x], \textit{numOperations})$.
- If $x$ does not appear in the original array, then at most $\textit{numOperations}$ operations can be performed to change other elements to $x$. Therefore, the maximum frequency at this position is $\min(s, \textit{numOperations})$.

Combining the above two cases, we can uniformly express it as $\min(s, \textit{cnt}[x] + \textit{numOperations})$.

Finally, we traverse all positions, calculate the maximum frequency at each position, and take the maximum value among them as the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, k, numOperations"]) --> A["因值域达 10^9，用哈希映射做离散差分"]
    A --> B["遍历 x 记频次 cnt[x]，更新 d[x-k]+=1, d[x+k+1]-=1, d[x]+=0"]
    B --> C["提取并升序排列离散差分点坐标"]
    C --> D["扫描坐标累加差分值得到覆盖区间数 s"]
    D --> E["更新 ans = max(ans, min(s, cnt[x] + numOperations))"]
    E --> D
    D --> Z(["返回最高频率 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3347 Maximum Frequency of an Element After Performing Operations II.js](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} numOperations
 * @return {number}
 */
function maxFrequency(nums, k, numOperations) {
    const cnt = {};
    const d = {};
    for (const x of nums){
        cnt[x] = (cnt[x] || 0) + 1;
        d[x] = d[x] || 0;
        d[x - k] = (d[x - k] || 0) + 1;
        d[x + k + 1] = (d[x + k + 1] || 0) - 1;
    }
    let [ans, s] = [
        0,
        0
    ];
    const keys = Object.keys(d).map(Number).sort((a, b)=>a - b);
    for (const x of keys){
        s += d[x];
        ans = Math.max(ans, Math.min(s, (cnt[x] || 0) + numOperations));
    }
    return ans;
}
```

### Go

> 源码：[3347 Maximum Frequency of an Element After Performing Operations II.go](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/

func maxFrequency(nums []int, k int, numOperations int) (ans int) {
	cnt := make(map[int]int)
	d := make(map[int]int)
	for _, x := range nums {
		cnt[x]++
		d[x] = d[x]
		d[x-k]++
		d[x+k+1]--
	}

	s := 0
	keys := make([]int, 0, len(d))
	for key := range d {
		keys = append(keys, key)
	}
	sort.Ints(keys)
	for _, x := range keys {
		s += d[x]
		ans = max(ans, min(s, cnt[x]+numOperations))
	}

	return
}
```

### Rust

> 源码：[3347 Maximum Frequency of an Element After Performing Operations II.rs](./3347%20Maximum%20Frequency%20of%20an%20Element%20After%20Performing%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/

use std::collections::{BTreeMap, HashMap};

impl Solution {
    pub fn max_frequency(nums: Vec<i32>, k: i32, num_operations: i32) -> i32 {
        let mut cnt = HashMap::new();
        let mut d = BTreeMap::new();

        for &x in &nums {
            *cnt.entry(x).or_insert(0) += 1;
            d.entry(x).or_insert(0);
            *d.entry(x - k).or_insert(0) += 1;
            *d.entry(x + k + 1).or_insert(0) -= 1;
        }

        let mut ans = 0;
        let mut s = 0;
        for (&x, &t) in d.iter() {
            s += t;
            let cur = s.min(cnt.get(&x).copied().unwrap_or(0) + num_operations);
            ans = ans.max(cur);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3347](https://leetcode.cn/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/) · [LeetCode #3347](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/description/)。
