# [1437. 是否所有 1 都至少相隔 k 个元素 (Check If All 1's Are at Least Length K Places Away)](https://leetcode.cn/problems/check-if-all-1s-are-at-least-length-k-places-away/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-all-1s-are-at-least-length-k-places-away/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/) | 源码：[JavaScript](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.js) · [Go](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.go) · [Rust](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.rs)

## 题目描述

<p>给你一个由若干 <code>0</code> 和 <code>1</code> 组成的数组 <code>nums</code> 以及整数 <code>k</code>。如果所有 <code>1</code> 都至少相隔 <code>k</code> 个元素，则返回 <font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">true</span></font>&nbsp;；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/sample_1_1791.png" style="width: 214px;" /></strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,0,0,1,0,0,1], k = 2
<strong>输出：</strong>true
<strong>解释：</strong>每个 1 都至少相隔 2 个元素。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_2_1791.png" style="height: 86px; width: 160px;" /></strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,0,1,0,1], k = 2
<strong>输出：</strong>false
<strong>解释：</strong>第二个 1 和第三个 1 之间只隔了 1 个元素。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
	<li><code>nums[i]</code> 的值为 <code>0</code> 或 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> $n\le 10^5$，记录上一个 $1$ 的下标 $j$，遇到新的 $1$ 时检查中间 $0$ 的个数 $i-j-1$ 是否小于 $k$。一遍扫描即可。

我们可以遍历数组 $\textit{nums}$，用变量 $j$ 记录上一个 $1$ 的下标，那么当前位置 $i$ 的元素为 $1$ 时，只需要判断 $i - j - 1$ 是否小于 $k$ 即可。如果小于 $k$，则说明存在两个 $1$ 之间的 $0$ 的个数小于 $k$，返回 $\textit{false}$；否则，将 $j$ 更新为 $i$，继续遍历数组。

遍历结束后，返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> $n\le 10^5$. Remember the previous $1$ at index $j$. On a new $1$, the gap is $i-j-1$; reject if it is less than $k$. One pass suffices.

We can iterate through the array $\textit{nums}$ and use a variable $j$ to record the index of the previous $1$. When the element at the current position $i$ is $1$, we just need to check if $i - j - 1$ is less than $k$. If it is less than $k$, it means there exists a pair of $1$s with fewer than $k$ zeros between them, so we return $\textit{false}$. Otherwise, we update $j$ to $i$ and continue iterating through the array.

After the iteration is complete, we return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 数组 nums 与距离 k"]) --> A["初始化上一个 1 的下标 j = -(k + 1)"]
    A --> B["顺序扫描下标 i = 0 到 n - 1"]
    B --> C{"nums[i] 等于 1?"}
    C -->|"否"| D["继续扫描下一位置"]
    C -->|"是"| E{"间隔 i - j - 1 小于 k?"}
    E -->|"是"| F(["间距不足，返回 false"])
    E -->|"否"| G["更新 j = i 并继续扫描"]
    D --> B
    G --> B
    B -->|"扫描完成"| Z(["全部满足间距，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1437 Check If All 1's Are at Least Length K Places Away.js](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function kLengthApart(nums, k) {
    let j = -(k + 1);
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] === 1) {
            if (i - j - 1 < k) {
                return false;
            }
            j = i;
        }
    }
    return true;
}
```

### Go

> 源码：[1437 Check If All 1's Are at Least Length K Places Away.go](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.go)

```go
// @desc see:https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/

func kLengthApart(nums []int, k int) bool {
	j := -(k + 1)
	for i, x := range nums {
		if x == 1 {
			if i-j-1 < k {
				return false
			}
			j = i
		}
	}
	return true
}
```

### Rust

> 源码：[1437 Check If All 1's Are at Least Length K Places Away.rs](./1437%20Check%20If%20All%201's%20Are%20at%20Least%20Length%20K%20Places%20Away.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/

impl Solution {
    pub fn k_length_apart(nums: Vec<i32>, k: i32) -> bool {
        let mut j = -(k + 1);
        for (i, &x) in nums.iter().enumerate() {
            if x == 1 {
                if (i as i32) - j - 1 < k {
                    return false;
                }
                j = i as i32;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1437](https://leetcode.cn/problems/check-if-all-1s-are-at-least-length-k-places-away/description/) · [LeetCode #1437](https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/description/)。
