# [2640. 一个数组所有前缀的分数 (Find the Score of All Prefixes of an Array)](https://leetcode.cn/problems/find-the-score-of-all-prefixes-of-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-score-of-all-prefixes-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/) | 源码：[JavaScript](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.js) · [Go](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.go) · [Rust](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.rs)

## 题目描述

<p>定义一个数组 <code>arr</code>&nbsp;的 <strong>转换数组</strong>&nbsp;<code>conver</code>&nbsp;为：</p>

<ul>
	<li><code>conver[i] = arr[i] + max(arr[0..i])</code>，其中&nbsp;<code>max(arr[0..i])</code>&nbsp;是满足 <code>0 &lt;= j &lt;= i</code>&nbsp;的所有&nbsp;<code>arr[j]</code>&nbsp;中的最大值。</li>
</ul>

<p>定义一个数组 <code>arr</code>&nbsp;的 <strong>分数</strong>&nbsp;为 <code>arr</code>&nbsp;转换数组中所有元素的和。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，请你返回一个长度为 <code>n</code>&nbsp;的数组<em>&nbsp;</em><code>ans</code>&nbsp;，其中&nbsp;<code>ans[i]</code>是前缀&nbsp;<code>nums[0..i]</code>&nbsp;的分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [2,3,7,5,10]
<b>输出：</b>[4,10,24,36,56]
<b>解释：</b>
对于前缀 [2] ，转换数组为 [4] ，所以分数为 4 。
对于前缀 [2, 3] ，转换数组为 [4, 6] ，所以分数为 10 。
对于前缀 [2, 3, 7] ，转换数组为 [4, 6, 14] ，所以分数为 24 。
对于前缀 [2, 3, 7, 5] ，转换数组为 [4, 6, 14, 12] ，所以分数为 36 。
对于前缀 [2, 3, 7, 5, 10] ，转换数组为 [4, 6, 14, 12, 20] ，所以分数为 56 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,1,2,4,8,16]
<b>输出：</b>[2,4,8,16,32,64]
<b>解释：</b>
对于前缀 [1] ，转换数组为 [2] ，所以分数为 2 。
对于前缀 [1, 1]，转换数组为 [2, 2] ，所以分数为 4 。
对于前缀 [1, 1, 2]，转换数组为 [2, 2, 4] ，所以分数为 8 。
对于前缀 [1, 1, 2, 4]，转换数组为 [2, 2, 4, 8] ，所以分数为 16 。
对于前缀 [1, 1, 2, 4, 8]，转换数组为 [2, 2, 4, 8, 16] ，所以分数为 32 。
对于前缀 [1, 1, 2, 4, 8, 16]，转换数组为 [2, 2, 4, 8, 16, 32] ，所以分数为 64 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 前缀分数定义为该前缀转换数组的前缀和，转换值是 $\textit{nums}[i]$ 加上截至 $i$ 的最大值。若每个前缀都重新求最大再求和， $n \le 10^5$ 会平方。
>
> 最大值 $mx$ 可在扫描中维护，当前转换值加上上一前缀分数即得 $\textit{ans}[i]$。一次遍历同时完成转换与前缀和。

我们用变量 $mx$ 记录数组 $\textit{nums}$ 中前 $i$ 个元素的最大值，用数组 $\textit{ans}[i]$ 记录数组 $\textit{nums}$ 中前 $i$ 个元素的分数。

接下来，遍历数组 $\textit{nums}$，对于每个元素 $\textit{nums}[i]$，我们更新 $mx$，即 $mx = \max(mx, \textit{nums}[i])$，然后更新 $\textit{ans}[i]$，如果 $i = 0$，则 $\textit{ans}[i] = \textit{nums}[i] + mx$，否则 $\textit{ans}[i] = \textit{nums}[i] + mx + \textit{ans}[i - 1]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The prefix score is the prefix sum of a conversion where each term is $\textit{nums}[i]$ plus the maximum up to $i$. Recomputing that maximum per prefix is quadratic for $n \le 10^5$.
>
> The running maximum $mx$ updates in one scan; adding the previous score yields $\textit{ans}[i]$. Conversion and prefix summation happen together.

We use a variable $mx$ to record the maximum value of the first $i$ elements in the array $\textit{nums}$, and use an array $\textit{ans}[i]$ to record the score of the first $i$ elements in the array $\textit{nums}$.

Next, we traverse the array $\textit{nums}$. For each element $\textit{nums}[i]$, we update $mx$, i.e., $mx = \max(mx, \textit{nums}[i])$, and then update $\textit{ans}[i]$. If $i = 0$, then $\textit{ans}[i] = \textit{nums}[i] + mx$, otherwise $\textit{ans}[i] = \textit{nums}[i] + mx + \textit{ans}[i - 1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化前缀最大值 mx = 0 与数组 ans"]
    A --> B["遍历下标 i = 0 到 n-1"]
    B --> C["更新最大值 mx = max(mx, nums[i])"]
    C --> D["累加前缀分数 ans[i] = nums[i] + mx + ans[i-1]"]
    D --> E{"是否到达末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回前缀分数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2640 Find the Score of All Prefixes of an Array.js](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findPrefixScore(nums) {
    const n = nums.length;
    const ans = new Array(n);
    let mx = 0;
    for(let i = 0; i < n; ++i){
        mx = Math.max(mx, nums[i]);
        ans[i] = nums[i] + mx + (i === 0 ? 0 : ans[i - 1]);
    }
    return ans;
}
```

### Go

> 源码：[2640 Find the Score of All Prefixes of an Array.go](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/

func findPrefixScore(nums []int) []int64 {
	n := len(nums)
	ans := make([]int64, n)
	mx := 0
	for i, x := range nums {
		mx = max(mx, x)
		ans[i] = int64(x + mx)
		if i > 0 {
			ans[i] += ans[i-1]
		}
	}
	return ans
}
```

### Rust

> 源码：[2640 Find the Score of All Prefixes of an Array.rs](./2640%20Find%20the%20Score%20of%20All%20Prefixes%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/

impl Solution {
    pub fn find_prefix_score(nums: Vec<i32>) -> Vec<i64> {
        let mut max = 0;
        let mut score = 0;

        nums.into_iter()
            .map(|num| {
                let num = num.cast_unsigned();

                max = max.max(num);
                score += u64::from(num + max);

                score as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2640](https://leetcode.cn/problems/find-the-score-of-all-prefixes-of-an-array/description/) · [LeetCode #2640](https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/)。
