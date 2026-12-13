# [1829. 每个查询的最大异或值 (Maximum XOR for Each Query)](https://leetcode.cn/problems/maximum-xor-for-each-query/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-for-each-query/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-for-each-query/description/) | 源码：[JavaScript](./1829%20Maximum%20XOR%20for%20Each%20Query.js) · [Go](./1829%20Maximum%20XOR%20for%20Each%20Query.go) · [Rust](./1829%20Maximum%20XOR%20for%20Each%20Query.rs)

## 题目描述

<p>给你一个 <strong>有序</strong> 数组 <code>nums</code> ，它由 <code>n</code> 个非负整数组成，同时给你一个整数 <code>maximumBit</code> 。你需要执行以下查询 <code>n</code> 次：</p>

<ol>
	<li>找到一个非负整数 <code>k < 2<sup>maximumBit</sup></code> ，使得 <code>nums[0] XOR nums[1] XOR ... XOR nums[nums.length-1] XOR k</code> 的结果 <strong>最大化</strong> 。<code>k</code> 是第 <code>i</code> 个查询的答案。</li>
	<li>从当前数组 <code>nums</code> 删除 <strong>最后</strong> 一个元素。</li>
</ol>

<p>请你返回一个数组 <code>answer</code> ，其中<em> </em><code>answer[i]</code>是第 <code>i</code> 个查询的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [0,1,1,3], maximumBit = 2
<b>输出：</b>[0,3,2,3]
<b>解释：</b>查询的答案如下：
第一个查询：nums = [0,1,1,3]，k = 0，因为 0 XOR 1 XOR 1 XOR 3 XOR 0 = 3 。
第二个查询：nums = [0,1,1]，k = 3，因为 0 XOR 1 XOR 1 XOR 3 = 3 。
第三个查询：nums = [0,1]，k = 2，因为 0 XOR 1 XOR 2 = 3 。
第四个查询：nums = [0]，k = 3，因为 0 XOR 3 = 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,4,7], maximumBit = 3
<b>输出：</b>[5,2,6,5]
<b>解释：</b>查询的答案如下：
第一个查询：nums = [2,3,4,7]，k = 5，因为 2 XOR 3 XOR 4 XOR 7 XOR 5 = 7。
第二个查询：nums = [2,3,4]，k = 2，因为 2 XOR 3 XOR 4 XOR 2 = 7 。
第三个查询：nums = [2,3]，k = 6，因为 2 XOR 3 XOR 6 = 7 。
第四个查询：nums = [2]，k = 5，因为 2 XOR 5 = 7 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [0,1,2,2,5,7], maximumBit = 3
<b>输出：</b>[4,3,6,4,6,7]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= maximumBit <= 20</code></li>
	<li><code>0 <= nums[i] < 2<sup>maximumBit</sup></code></li>
	<li><code>nums</code>​​​ 中的数字已经按 <strong>升序</strong> 排好序。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算 + 枚举

> **思考**
>
> 每次要选 $k<2^{\textit{maximumBit}}$ 使当前前缀异或与 $k$ 的异或最大，再删掉末尾元素。若对每个查询重新扫描数组，时间为 $O(n^2)$。 $n\le 10^5$，无法通过。
>
> 先求出全数组异或 $xs$。从后往前删除时， $k$ 应在 $\textit{maximumBit}$ 位内尽量把 $xs$ 的 $0$ 翻成 $1$。按位检查 $xs$ 即可构造 $k$，再用 $xs\oplus x$ 回退末尾。

我们先预处理出数组 $\textit{nums}$ 的异或和 $xs$，即 $xs=\textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1]$。

接下来，我们从后往前枚举数组 $\textit{nums}$ 中的每个元素 $x$，当前的异或和为 $xs$，我们需要找到一个数 $k$，使得 $xs \oplus k$ 的值尽可能大，并且 $k \lt 2^{\textit{maximumBit}}$。

也即是说，我们从 $xs$ 的第 $\textit{maximumBit} - 1$ 位开始，往低位枚举，如果 $xs$ 的某一位为 $0$，那么我们就将 $k$ 的对应位设置为 $1$，否则我们就将 $k$ 的对应位设置为 $0$。这样，最终得到的 $k$ 就是每一次查询的答案。然后，我们将 $xs$ 更新为 $xs \oplus x$，继续枚举下一个元素。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和 $\textit{maximumBit}$ 的值。

## Solution Explanation (English)

### Solution 1: Bitwise Operation + Enumeration

> **Thinking**
>
> Each query asks for a $k<2^{\textit{maximumBit}}$ maximizing the XOR with the current prefix XOR, then drops the last element. Recomputing the XOR from scratch is $O(n^2)$. With $n\le 10^5$ this will not pass.
>
> Precompute the XOR $xs$ of the whole array. When deleting from the back, $k$ should flip every $0$-bit of $xs$ inside the allowed width. Build $k$ bit by bit, then fold the removed value out of $xs$.

First, we preprocess the XOR sum $xs$ of the array $\textit{nums}$, i.e., $xs=\textit{nums}[0] \oplus \textit{nums}[1] \oplus \cdots \oplus \textit{nums}[n-1]$.

Next, we enumerate each element $x$ in the array $\textit{nums}$ from back to front. The current XOR sum is $xs$. We need to find a number $k$ such that the value of $xs \oplus k$ is as large as possible, and $k \lt 2^{\textit{maximumBit}}$.

That is to say, we start from the $\textit{maximumBit} - 1$ bit of $xs$ and enumerate to the lower bit. If a bit of $xs$ is $0$, then we set the corresponding bit of $k$ to $1$. Otherwise, we set the corresponding bit of $k$ to $0$. In this way, the final $k$ is the answer to each query. Then, we update $xs$ to $xs \oplus x$ and continue to enumerate the next element.

The time complexity is $O(nm)$, and the space complexity is $O(1)$, where $n$ and $m$ are the values of the array $\textit{nums}$ and $\textit{maximumBit}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["计算全数组异或和 xs"]) --> A["从末尾依次取出元素 x"]
    A --> B["按位检查 xs 的 0..maximumBit-1 位"]
    B --> C["把 xs 中为 0 的位在 k 中置 1"]
    C --> D["记录 k, 回退异或 xs ^= x"]
    D --> A
    A -->|"处理完 n 次"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1829 Maximum XOR for Each Query.js](./1829%20Maximum%20XOR%20for%20Each%20Query.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-for-each-query/description/
 */

/**
 * @param {number[]} nums
 * @param {number} maximumBit
 * @return {number[]}
 */
var getMaximumXor = function (nums, maximumBit) {
    let xs = 0;
    for (const x of nums) {
        xs ^= x;
    }
    const n = nums.length;
    const ans = new Array(n);
    for (let i = 0; i < n; ++i) {
        const x = nums[n - i - 1];
        let k = 0;
        for (let j = maximumBit - 1; j >= 0; --j) {
            if (((xs >> j) & 1) == 0) {
                k |= 1 << j;
            }
        }
        ans[i] = k;
        xs ^= x;
    }
    return ans;
};
```

### Go

> 源码：[1829 Maximum XOR for Each Query.go](./1829%20Maximum%20XOR%20for%20Each%20Query.go)

```go
// @desc see:https://leetcode.com/problems/maximum-xor-for-each-query/description/

func getMaximumXor(nums []int, maximumBit int) (ans []int) {
	xs := 0
	for _, x := range nums {
		xs ^= x
	}
	for i := range nums {
		x := nums[len(nums)-i-1]
		k := 0
		for j := maximumBit - 1; j >= 0; j-- {
			if xs>>j&1 == 0 {
				k |= 1 << j
			}
		}
		ans = append(ans, k)
		xs ^= x
	}
	return
}
```

### Rust

> 源码：[1829 Maximum XOR for Each Query.rs](./1829%20Maximum%20XOR%20for%20Each%20Query.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-xor-for-each-query/description/

impl Solution {
    pub fn get_maximum_xor(nums: Vec<i32>, maximum_bit: i32) -> Vec<i32> {
        let mut nums = nums;
        let mut value = (1 << maximum_bit) - 1;

        for num in &mut nums {
            value ^= *num;
            *num = value;
        }

        nums.reverse();

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1829](https://leetcode.cn/problems/maximum-xor-for-each-query/description/) · [LeetCode #1829](https://leetcode.com/problems/maximum-xor-for-each-query/description/)。
