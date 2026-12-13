# [674. 最长连续递增序列 (Longest Continuous Increasing Subsequence)](https://leetcode.cn/problems/longest-continuous-increasing-subsequence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-continuous-increasing-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/) | 源码：[JavaScript](./674%20Longest%20Continuous%20Increasing%20Subsequence.js) · [Go](./674%20Longest%20Continuous%20Increasing%20Subsequence.go) · [Rust](./674%20Longest%20Continuous%20Increasing%20Subsequence.rs)

## 题目描述

<p>给定一个未经排序的整数数组，找到最长且<strong> 连续递增的子序列</strong>，并返回该序列的长度。</p>

<p><strong>连续递增的子序列</strong> 可以由两个下标 <code>l</code> 和 <code>r</code>（<code>l < r</code>）确定，如果对于每个 <code>l <= i < r</code>，都有 <code>nums[i] < nums[i + 1]</code> ，那么子序列 <code>[nums[l], nums[l + 1], ..., nums[r - 1], nums[r]]</code> 就是连续递增子序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,3,5,4,7]
<strong>输出：</strong>3
<strong>解释：</strong>最长连续递增序列是 [1,3,5], 长度为3。
尽管 [1,3,5,7] 也是升序的子序列, 但它不是连续的，因为 5 和 7 在原数组里被 4 隔开。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,2,2]
<strong>输出：</strong>1
<strong>解释：</strong>最长连续递增序列是 [2], 长度为1。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 连续递增子数组必须相邻，不必做一般 LIS。一次扫描即可。
>
> 用 $\textit{cnt}$ 记当前段长度，相邻递增则加一并更新答案，否则重置为 $1$。

我们可以遍历数组 $\textit{nums}$，用变量 $\textit{cnt}$ 记录当前连续递增序列的长度。初始时 $\textit{cnt} = 1$。

然后，我们从下标 $i = 1$ 开始，向右遍历数组 $\textit{nums}$。每次遍历时，如果 $\textit{nums}[i - 1] < \textit{nums}[i]$，则说明当前元素可以加入到连续递增序列中，因此令 $\textit{cnt} = \textit{cnt} + 1$，然后更新答案为 $\textit{ans} = \max(\textit{ans}, \textit{cnt})$。否则，说明当前元素无法加入到连续递增序列中，因此令 $\textit{cnt} = 1$。

遍历结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: One-pass Scan

> **Thinking**
>
> The subsequence must be contiguous, so a classic LIS is unnecessary.
>
> Track the current run length: extend on $\textit{nums}[i-1]<\textit{nums}[i]$, otherwise reset to $1$.

We can traverse the array $\textit{nums}$, using a variable $\textit{cnt}$ to record the length of the current consecutive increasing sequence. Initially, $\textit{cnt} = 1$.

Then, we start from index $i = 1$ and traverse the array $\textit{nums}$ to the right. Each time we traverse, if $\textit{nums}[i - 1] < \textit{nums}[i]$, it means that the current element can be added to the consecutive increasing sequence, so we set $\textit{cnt} = \textit{cnt} + 1$, and then update the answer to $\textit{ans} = \max(\textit{ans}, \textit{cnt})$. Otherwise, it means that the current element cannot be added to the consecutive increasing sequence, so we set $\textit{cnt} = 1$.

After the traversal ends, we return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化 ans = 1, 当前连续长度 cnt = 1"]
    A --> B{"遍历 i 从 1 到 n - 1?"}
    B -->|"否"| Z(["返回最长连续递增长度 ans"])
    B -->|"是"| C{"nums[i - 1] 小于 nums[i]?"}
    C -->|"是"| D["cnt 加 1 并更新 ans = max(ans, cnt)"]
    C -->|"否"| E["连续中断，重置 cnt = 1"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[674 Longest Continuous Increasing Subsequence.js](./674%20Longest%20Continuous%20Increasing%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findLengthOfLCIS(nums) {
    let [ans, cnt] = [
        1,
        1
    ];
    for(let i = 1; i < nums.length; ++i){
        if (nums[i - 1] < nums[i]) {
            ans = Math.max(ans, ++cnt);
        } else {
            cnt = 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[674 Longest Continuous Increasing Subsequence.go](./674%20Longest%20Continuous%20Increasing%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/

func findLengthOfLCIS(nums []int) int {
	ans, cnt := 1, 1
	for i, x := range nums[1:] {
		if nums[i] < x {
			cnt++
			ans = max(ans, cnt)
		} else {
			cnt = 1
		}
	}
	return ans
}
```

### Rust

> 源码：[674 Longest Continuous Increasing Subsequence.rs](./674%20Longest%20Continuous%20Increasing%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/

impl Solution {
    pub fn find_length_of_lcis(nums: Vec<i32>) -> i32 {
        let mut ans = 1;
        let mut cnt = 1;
        for i in 1..nums.len() {
            if nums[i - 1] < nums[i] {
                ans = ans.max(cnt + 1);
                cnt += 1;
            } else {
                cnt = 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #674](https://leetcode.cn/problems/longest-continuous-increasing-subsequence/description/) · [LeetCode #674](https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/)。
