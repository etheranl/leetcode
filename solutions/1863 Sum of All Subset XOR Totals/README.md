# [1863. 找出所有子集的异或总和再求和 (Sum of All Subset XOR Totals)](https://leetcode.cn/problems/sum-of-all-subset-xor-totals/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`回溯`、`组合数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-all-subset-xor-totals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-all-subset-xor-totals/description/) | 源码：[JavaScript](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.js) · [Go](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.go) · [Rust](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.rs)

## 题目描述

<p>一个数组的<strong> 异或总和</strong> 定义为数组中所有元素按位 <code>XOR</code> 的结果；如果数组为 <strong>空</strong> ，则异或总和为 <code>0</code> 。</p>

<ul>
	<li>例如，数组 <code>[2,5,6]</code> 的 <strong>异或总和</strong> 为 <code>2 XOR 5 XOR 6 = 1</code> 。</li>
</ul>

<p>给你一个数组 <code>nums</code> ，请你求出 <code>nums</code> 中每个 <strong>子集</strong> 的 <strong>异或总和</strong> ，计算并返回这些值相加之 <strong>和</strong> 。</p>

<p><strong>注意：</strong>在本题中，元素 <strong>相同</strong> 的不同子集应 <strong>多次</strong> 计数。</p>

<p>数组 <code>a</code> 是数组 <code>b</code> 的一个 <strong>子集</strong> 的前提条件是：从 <code>b</code> 删除几个（也可能不删除）元素能够得到 <code>a</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,3]
<strong>输出：</strong>6
<strong>解释：</strong>[1,3] 共有 4 个子集：
- 空子集的异或总和是 0 。
- [1] 的异或总和为 1 。
- [3] 的异或总和为 3 。
- [1,3] 的异或总和为 1 XOR 3 = 2 。
0 + 1 + 3 + 2 = 6
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [5,1,6]
<strong>输出：</strong>28
<strong>解释：</strong>[5,1,6] 共有 8 个子集：
- 空子集的异或总和是 0 。
- [5] 的异或总和为 5 。
- [1] 的异或总和为 1 。
- [6] 的异或总和为 6 。
- [5,1] 的异或总和为 5 XOR 1 = 4 。
- [5,6] 的异或总和为 5 XOR 6 = 3 。
- [1,6] 的异或总和为 1 XOR 6 = 7 。
- [5,1,6] 的异或总和为 5 XOR 1 XOR 6 = 2 。
0 + 5 + 1 + 6 + 4 + 3 + 7 + 2 = 28
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [3,4,5,6,7,8]
<strong>输出：</strong>480
<strong>解释：</strong>每个子集的全部异或总和值之和为 480 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 12</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 20</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 求所有子集异或和的总和。 $n\le 12$，子集只有 $2^n$ 个，枚举可以通过。
>
> 用掩码 $i\in[0,2^n)$ 表示子集，按位把选中元素异或起来并累加。实现无需递归。

我们可以用二进制枚举的方法，枚举出所有的子集，然后计算每个子集的异或总和。

具体地，我们在 $[0, 2^n)$ 的范围内枚举 $i$，其中 $n$ 是数组 $\textit{nums}$ 的长度。如果 $i$ 的二进制表示的第 $j$ 位为 $1$，那么代表着 $\textit{nums}$ 的第 $j$ 个元素在当前枚举的子集中；如果第 $j$ 位为 $0$，那么代表着 $\textit{nums}$ 的第 $j$ 个元素不在当前枚举的子集中。我们可以根据 $i$ 的二进制表示，得到当前子集对应的异或总和，将其加到答案中即可。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> We need the sum of XOR totals over all subsets. With $n\le 12$ there are only $2^n$ subsets, so enumeration is acceptable.
>
> Let mask $i\in[0,2^n)$ be a subset, XOR the selected elements, and add the total. No recursion is required.

We can use binary enumeration to enumerate all subsets, and then calculate the XOR sum of each subset.

Specifically, we enumerate $i$ in the range $[0, 2^n)$, where $n$ is the length of the array $\textit{nums}$. If the $j$th bit of the binary representation of $i$ is $1$, it means that the $j$th element of $\textit{nums}$ is in the current subset; if the $j$th bit is $0$, it means that the $j$th element of $\textit{nums}$ is not in the current subset. We can get the XOR sum of the current subset according to the binary representation of $i$, and add it to the answer.

The time complexity is $O(n 2^n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 的 nums, 初始化 ans = 0"]) --> A["枚举子集位掩码 i = 0..2^n - 1"]
    A --> B["初始化子集异或 s = 0, 遍历下标 j = 0..n-1"]
    B --> C{"掩码 i 的第 j 位为 1?"}
    C -->|"是"| D["异或选入 s ^= nums[j]"]
    C -->|"否"| E["跳过第 j 个元素"]
    D --> B
    E --> B
    B -->|"子集算完"| F["累加 ans += s"]
    F --> A
    A -->|"枚举完"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1863 Sum of All Subset XOR Totals.js](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-all-subset-xor-totals/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsetXORSum = function (nums) {
    let ans = 0;
    const n = nums.length;
    for (let i = 0; i < 1 << n; ++i) {
        let s = 0;
        for (let j = 0; j < n; ++j) {
            if ((i >> j) & 1) {
                s ^= nums[j];
            }
        }
        ans += s;
    }
    return ans;
};
```

### Go

> 源码：[1863 Sum of All Subset XOR Totals.go](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-all-subset-xor-totals/description/

func subsetXORSum(nums []int) (ans int) {
	n := len(nums)
	for i := 0; i < 1<<n; i++ {
		s := 0
		for j, x := range nums {
			if i>>j&1 == 1 {
				s ^= x
			}
		}
		ans += s
	}
	return
}
```

### Rust

> 源码：[1863 Sum of All Subset XOR Totals.rs](./1863%20Sum%20of%20All%20Subset%20XOR%20Totals.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-all-subset-xor-totals/description/

impl Solution {
    pub fn subset_xor_sum(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0;

        for i in 0..(1 << n) {
            let mut s = 0;
            for j in 0..n {
                if ((i >> j) & 1) == 1 {
                    s ^= nums[j];
                }
            }
            ans += s;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1863](https://leetcode.cn/problems/sum-of-all-subset-xor-totals/description/) · [LeetCode #1863](https://leetcode.com/problems/sum-of-all-subset-xor-totals/description/)。
