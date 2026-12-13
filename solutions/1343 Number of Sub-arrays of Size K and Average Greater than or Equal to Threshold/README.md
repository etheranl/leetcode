# [1343. 大小为 K 且平均值大于等于阈值的子数组数目 (Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold)](https://leetcode.cn/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/) | 源码：[JavaScript](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.js) · [Go](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.go) · [Rust](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>&nbsp;和两个整数 <code>k</code>&nbsp;和 <code>threshold</code>&nbsp;。</p>

<p>请你返回长度为 <code>k</code>&nbsp;且平均值大于等于&nbsp;<code>threshold</code>&nbsp;的子数组数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,2,2,2,5,5,5,8], k = 3, threshold = 4
<strong>输出：</strong>3
<strong>解释：</strong>子数组 [2,5,5],[5,5,5] 和 [5,5,8] 的平均值分别为 4，5 和 6 。其他长度为 3 的子数组的平均值都小于 4 （threshold 的值)。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [11,13,17,23,29,31,7,5,2,3], k = 3, threshold = 5
<strong>输出：</strong>6
<strong>解释：</strong>前 6 个长度为 3 的子数组平均值都大于 5 。注意平均值不是整数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= k &lt;= arr.length</code></li>
	<li><code>0 &lt;= threshold &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 定长 $k$ 的子数组平均数 $\ge \textit{threshold}$。 $n \le 10^5$，不可每次重算窗口。平均数比较等价于窗口和与 $k \times \textit{threshold}$ 比较。维护长为 $k$ 的滑动和，右进左出，线性统计达标窗口。

不妨将 $\textit{threshold}$ 乘以 $k$，这样我们就可以直接比较窗口内的和与 $\textit{threshold}$ 的大小关系。

我们维护一个长度为 $k$ 的滑动窗口，每次计算窗口内的和 $s$，如果 $s$ 大于等于 $\textit{threshold}$，则答案加一。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Count windows of length $k$ whose average is at least $\textit{threshold}$. $n \le 10^5$ forbids rebuilding each window. The average test is the sum versus $k \times \textit{threshold}$. A sliding sum of width $k$ updates in $O(1)$ and counts qualifying windows in one pass.

We can multiply $\textit{threshold}$ by $k$, so that we can directly compare the sum within the window with $\textit{threshold}$.

We maintain a sliding window of length $k$, and for each window, we calculate the sum $s$. If $s$ is greater than or equal to $\textit{threshold}$, we increment the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr、k 与 threshold"]) --> A["计算目标和阈值 target = k * threshold"]
    A --> B["求首个长度为 k 的窗口和 s"]
    B --> C["窗口右滑: 加上 arr[i] 减去 arr[i-k]"]
    C --> D{"当前窗口和 s ≥ target?"}
    D -->|"是"| E["计数 ans 加 1"]
    D -->|"否"| F["继续滑动下一窗口"]
    E --> Z(["返回满足条件的子数组数 ans"])
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1343 Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold.js](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
function numOfSubarrays(arr, k, threshold) {
    threshold *= k;
    let s = arr.slice(0, k).reduce((acc, cur)=>acc + cur, 0);
    let ans = s >= threshold ? 1 : 0;
    for(let i = k; i < arr.length; ++i){
        s += arr[i] - arr[i - k];
        ans += s >= threshold ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[1343 Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold.go](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.go)

```go
// @desc see:https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/

func numOfSubarrays(arr []int, k int, threshold int) (ans int) {
	threshold *= k
	s := 0
	for _, x := range arr[:k] {
		s += x
	}
	if s >= threshold {
		ans++
	}
	for i := k; i < len(arr); i++ {
		s += arr[i] - arr[i-k]
		if s >= threshold {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1343 Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold.rs](./1343%20Number%20of%20Sub-arrays%20of%20Size%20K%20and%20Average%20Greater%20than%20or%20Equal%20to%20Threshold.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/

impl Solution {
    pub fn num_of_subarrays(arr: Vec<i32>, k: i32, threshold: i32) -> i32 {
        let threshold = threshold * k;
        let (left, right) = arr.split_at(k as _);
        let mut sum = left.iter().sum::<i32>();
        let mut result = i32::from(sum >= threshold);

        for (old, new) in arr.iter().zip(right) {
            sum += new - old;

            if sum >= threshold {
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1343](https://leetcode.cn/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/) · [LeetCode #1343](https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/description/)。
