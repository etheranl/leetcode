# [2488. 统计中位数为 K 的子数组 (Count Subarrays With Median K)](https://leetcode.cn/problems/count-subarrays-with-median-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-median-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-median-k/description/) | 源码：[JavaScript](./2488%20Count%20Subarrays%20With%20Median%20K.js) · [Go](./2488%20Count%20Subarrays%20With%20Median%20K.go) · [Rust](./2488%20Count%20Subarrays%20With%20Median%20K.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的数组 <code>nums</code> ，该数组由从 <code>1</code> 到 <code>n</code> 的 <strong>不同</strong> 整数组成。另给你一个正整数 <code>k</code> 。</p>

<p>统计并返回 <code>nums</code> 中的 <strong>中位数</strong> 等于 <code>k</code> 的非空子数组的数目。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>数组的中位数是按 <strong>递增</strong> 顺序排列后位于 <strong>中间</strong> 的那个元素，如果数组长度为偶数，则中位数是位于中间靠 <strong>左</strong> 的那个元素。
    <ul>
    	<li>例如，<code>[2,3,1,4]</code> 的中位数是 <code>2</code> ，<code>[8,4,3,5,1]</code> 的中位数是 <code>4</code> 。</li>
    </ul>
    </li>
    <li>子数组是数组中的一个连续部分。</li>

</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1,4,5], k = 4
<strong>输出：</strong>3
<strong>解释：</strong>中位数等于 4 的子数组有：[4]、[4,5] 和 [1,4,5] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,1], k = 3
<strong>输出：</strong>1
<strong>解释：</strong>[3] 是唯一一个中位数等于 3 的子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= n</code></li>
	<li><code>nums</code> 中的整数互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：遍历 + 计数

> **思考**
>
> 数组是 $1..n$ 的排列，中位数为 $k$ 的子数组必须包含 $k$，且其中大于 $k$ 与小于 $k$ 的个数之差为 $0$（奇数长）或 $1$（偶数长）。 $n \le 10^5$，从 $k$ 的位置向右统计差 $x$ 的出现次数，再向左用 $-x$ 与 $-x+1$ 配对。
>
> 单独一侧差在 $\{0,1\}$ 的段也计入。哈希表存右侧差的频次。

我们先找到中位数 $k$ 在数组中的位置 $i$，然后从 $i$ 开始向两边遍历，统计中位数为 $k$ 的子数组的数目。

定义一个答案变量 $\textit{ans}$，表示中位数为 $k$ 的子数组的数目。初始时 $\textit{ans} = 1$，表示当前有一个长度为 $1$ 的子数组，其中位数为 $k$。另外，定义一个计数器 $\textit{cnt}$，用于统计当前遍历过的数组中，「比 $k$ 大的元素的个数」与「比 $k$ 小的元素的个数」的差值的个数。

接下来，从 $i + 1$ 开始向右遍历，我们维护一个变量 $x$，表示当前右侧子数组中「比 $k$ 大的元素的个数」与「比 $k$ 小的元素的个数」的差值。如果 $x \in [0, 1]$，则当前右侧子数组的中位数为 $k$，答案变量 $\textit{ans}$ 自增 $1$。然后，我们将 $x$ 的值加入计数器 $\textit{cnt}$ 中。

同理，从 $i - 1$ 开始向左遍历，同样维护一个变量 $x$，表示当前左侧子数组中「比 $k$ 大的元素的个数」与「比 $k$ 小的元素的个数」的差值。如果 $x \in [0, 1]$，则当前左侧子数组的中位数为 $k$，答案变量 $\textit{ans}$ 自增 $1$。如果 $-x$ 或 $-x + 1$ 也在计数器中，说明当前存在跨越 $i$ 左右两侧的子数组，其中位数为 $k$，答案变量 $\textit{ans}$ 增加计数器中对应的值，即 $\textit{ans} += \textit{cnt}[-x] + \textit{cnt}[-x + 1]$。

最后，返回答案变量 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

> 在编码上，我们可以直接开一个长度为 $2 \times n + 1$ 的数组，用于统计当前数组中，比 $k$ 大的元素的个数与比 $k$ 小的元素的个数的差值，每一次我们将差值加上 $n$，即可将差值的范围从 $[-n, n]$ 转换为 $[0, 2n]$。

## Solution Explanation (English)

### Solution 1: Traversal + Counting

> **Thinking**
>
> $\textit{nums}$ is a permutation. A subarray with median $k$ contains $k$, and the count of values $>k$ minus those $<k$ is $0$ (odd length) or $1$ (even). At $n\le 10^5$, walk right from $k$ recording the balance $x$, then walk left pairing with $-x$ and $-x+1$.
>
> A one-sided balance in $\{0,1\}$ also counts. A map stores right-hand frequencies.

First, we find the position $i$ of the median $k$ in the array, and then start traversing from $i$ to both sides, counting the number of subarrays with a median of $k$.

Define an answer variable $\textit{ans}$, which represents the number of subarrays with a median of $k$. Initially, $\textit{ans} = 1$, which means that there is currently a subarray of length $1$ with a median of $k$. In addition, define a counter $\textit{cnt}$, used to count the number of differences between the "number of elements larger than $k$" and the "number of elements smaller than $k$" in the currently traversed array.

Next, start traversing to the right from $i + 1$. We maintain a variable $x$, which represents the difference between the "number of elements larger than $k$" and the "number of elements smaller than $k$" in the current right subarray. If $x \in [0, 1]$, then the median of the current right subarray is $k$, and the answer variable $\textit{ans}$ is incremented by $1$. Then, we add the value of $x$ to the counter $\textit{cnt}$.

Similarly, start traversing to the left from $i - 1$, also maintaining a variable $x$, which represents the difference between the "number of elements larger than $k$" and the "number of elements smaller than $k$" in the current left subarray. If $x \in [0, 1]$, then the median of the current left subarray is $k$, and the answer variable $\textit{ans}$ is incremented by $1$. If $-x$ or $-x + 1$ is also in the counter, it means that there is currently a subarray that spans both sides of $i$, with a median of $k$, and the answer variable $\textit{ans}$ increases the corresponding value in the counter, that is, $\textit{ans} += \textit{cnt}[-x] + \textit{cnt}[-x + 1]$.

Finally, return the answer variable $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

> In coding, we can directly open an array of length $2 \times n + 1$, used to count the difference between the "number of elements larger than $k$" and the "number of elements smaller than $k$" in the current array. Each time we add the difference by $n$, we can convert the range of the difference from $[-n, n]$ to $[0, 2n]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums 与中位数 k"]) --> A["定位 k 的下标 i 并初始化差值计数表 cnt"]
    A --> B["从 i 向右扫描，大于 k 记 +1 否则 -1，记录频次 cnt[x]"]
    B --> C["同步累加仅含右半部分差为 0 或 1 的子数组"]
    C --> D["从 i 向左扫描维护左侧差 x，累加单独合法段"]
    D --> E["查表累加配对频次 cnt[-x] 与 cnt[-x + 1]"]
    E --> Z(["返回中位数为 k 的子数组数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2488 Count Subarrays With Median K.js](./2488%20Count%20Subarrays%20With%20Median%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-median-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    const i = nums.indexOf(k);
    const n = nums.length;
    const cnt = new Array(n << 1 | 1).fill(0);
    let ans = 1;
    let x = 0;
    for(let j = i + 1; j < n; ++j){
        x += nums[j] > k ? 1 : -1;
        ans += x >= 0 && x <= 1 ? 1 : 0;
        ++cnt[x + n];
    }
    x = 0;
    for(let j = i - 1; ~j; --j){
        x += nums[j] > k ? 1 : -1;
        ans += x >= 0 && x <= 1 ? 1 : 0;
        ans += cnt[-x + n] + cnt[-x + 1 + n];
    }
    return ans;
}
```

### Go

> 源码：[2488 Count Subarrays With Median K.go](./2488%20Count%20Subarrays%20With%20Median%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-subarrays-with-median-k/description/

func countSubarrays(nums []int, k int) int {
	i, n := 0, len(nums)
	for nums[i] != k {
		i++
	}
	ans := 1
	cnt := make([]int, n<<1|1)
	x := 0
	for j := i + 1; j < n; j++ {
		if nums[j] > k {
			x++
		} else {
			x--
		}
		if x >= 0 && x <= 1 {
			ans++
		}
		cnt[x+n]++
	}
	x = 0
	for j := i - 1; j >= 0; j-- {
		if nums[j] > k {
			x++
		} else {
			x--
		}
		if x >= 0 && x <= 1 {
			ans++
		}
		ans += cnt[-x+n] + cnt[-x+1+n]
	}
	return ans
}
```

### Rust

> 源码：[2488 Count Subarrays With Median K.rs](./2488%20Count%20Subarrays%20With%20Median%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-subarrays-with-median-k/description/

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2488](https://leetcode.cn/problems/count-subarrays-with-median-k/description/) · [LeetCode #2488](https://leetcode.com/problems/count-subarrays-with-median-k/description/)。
