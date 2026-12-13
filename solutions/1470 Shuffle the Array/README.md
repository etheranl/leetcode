# [1470. 重新排列数组 (Shuffle the Array)](https://leetcode.cn/problems/shuffle-the-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/shuffle-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shuffle-the-array/description/) | 源码：[JavaScript](./1470%20Shuffle%20the%20Array.js) · [Go](./1470%20Shuffle%20the%20Array.go) · [Rust](./1470%20Shuffle%20the%20Array.rs)

## 题目描述

<p>给你一个数组 <code>nums</code> ，数组中有 <code>2n</code> 个元素，按 <code>[x<sub>1</sub>,x<sub>2</sub>,...,x<sub>n</sub>,y<sub>1</sub>,y<sub>2</sub>,...,y<sub>n</sub>]</code> 的格式排列。</p>

<p>请你将数组按 <code>[x<sub>1</sub>,y<sub>1</sub>,x<sub>2</sub>,y<sub>2</sub>,...,x<sub>n</sub>,y<sub>n</sub>]</code> 格式重新排列，返回重排后的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [2,5,1,3,4,7], n = 3
<strong>输出：</strong>[2,3,5,4,1,7] 
<strong>解释：</strong>由于 x<sub>1</sub>=2, x<sub>2</sub>=5, x<sub>3</sub>=1, y<sub>1</sub>=3, y<sub>2</sub>=4, y<sub>3</sub>=7 ，所以答案为 [2,3,5,4,1,7]
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,4,3,2,1], n = 4
<strong>输出：</strong>[1,4,2,3,3,2,4,1]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,2,2], n = 2
<strong>输出：</strong>[1,2,1,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>nums.length == 2n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10^3</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要把 $[x_1,\ldots,x_n,y_1,\ldots,y_n]$ 交错。`zip` 前半与后半后展平即可。

我们在 $[0, n)$ 的范围内遍历下标 $i$，每次取出 $\textit{nums}[i]$ 和 $\textit{nums}[i+n]$，并将它们依次放入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Interleave $[x_1,\ldots,x_n]$ with $[y_1,\ldots,y_n]$. Zip the two halves and flatten.

We traverse the indices $i$ in the range $[0, n)$. Each time, we take $\textit{nums}[i]$ and $\textit{nums}[i+n]$ and place them sequentially into the answer array.

After the traversal is complete, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums（长 2n）与半长 n"]) --> A["初始化结果数组 ans"]
    A --> B["遍历下标 i = 0 到 n - 1"]
    B --> C["依次向 ans 末尾压入 nums[i] 与 nums[i + n]"]
    C --> D{"i 是否达到 n - 1?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回交错重排后的数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1470 Shuffle the Array.js](./1470%20Shuffle%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shuffle-the-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
function shuffle(nums, n) {
    const ans = [];
    for(let i = 0; i < n; ++i){
        ans.push(nums[i], nums[i + n]);
    }
    return ans;
}
```

### Go

> 源码：[1470 Shuffle the Array.go](./1470%20Shuffle%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/shuffle-the-array/description/

func shuffle(nums []int, n int) (ans []int) {
	for i := 0; i < n; i++ {
		ans = append(ans, nums[i])
		ans = append(ans, nums[i+n])
	}
	return
}
```

### Rust

> 源码：[1470 Shuffle the Array.rs](./1470%20Shuffle%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/shuffle-the-array/description/

impl Solution {
    pub fn shuffle(nums: Vec<i32>, n: i32) -> Vec<i32> {
        let n = n as usize;
        let mut ans = Vec::new();
        for i in 0..n {
            ans.push(nums[i]);
            ans.push(nums[i + n]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1470](https://leetcode.cn/problems/shuffle-the-array/description/) · [LeetCode #1470](https://leetcode.com/problems/shuffle-the-array/description/)。
