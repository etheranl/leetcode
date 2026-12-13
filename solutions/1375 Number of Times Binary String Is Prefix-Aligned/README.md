# [1375. 二进制字符串前缀一致的次数 (Number of Times Binary String Is Prefix-Aligned)](https://leetcode.cn/problems/number-of-times-binary-string-is-prefix-aligned/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-times-binary-string-is-prefix-aligned/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/) | 源码：[JavaScript](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.js) · [Go](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.go) · [Rust](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 、下标从 <strong>1</strong> 开始的二进制字符串，所有位最开始都是 <code>0</code> 。我们会按步翻转该二进制字符串的所有位（即，将 <code>0</code> 变为 <code>1</code>）。</p>

<p>给你一个下标从 <strong>1</strong> 开始的整数数组 <code>flips</code> ，其中 <code>flips[i]</code> 表示对应下标 <code>i</code> 的位将会在第 <code>i</code> 步翻转。</p>

<p>二进制字符串 <strong>前缀一致</strong> 需满足：在第 <code>i</code> 步之后，在 <strong>闭</strong> 区间&nbsp;<code>[1, i]</code> 内的所有位都是 1 ，而其他位都是 0 。</p>

<p>返回二进制字符串在翻转过程中 <strong>前缀一致</strong> 的次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>flips = [3,2,4,1,5]
<strong>输出：</strong>2
<strong>解释：</strong>二进制字符串最开始是 "00000" 。
执行第 1 步：字符串变为 "00100" ，不属于前缀一致的情况。
执行第 2 步：字符串变为 "01100" ，不属于前缀一致的情况。
执行第 3 步：字符串变为 "01110" ，不属于前缀一致的情况。
执行第 4 步：字符串变为 "11110" ，属于前缀一致的情况。
执行第 5 步：字符串变为 "11111" ，属于前缀一致的情况。
在翻转过程中，前缀一致的次数为 2 ，所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>flips = [4,1,2,3]
<strong>输出：</strong>1
<strong>解释：</strong>二进制字符串最开始是 "0000" 。
执行第 1 步：字符串变为 "0001" ，不属于前缀一致的情况。
执行第 2 步：字符串变为 "1001" ，不属于前缀一致的情况。
执行第 3 步：字符串变为 "1101" ，不属于前缀一致的情况。
执行第 4 步：字符串变为 "1111" ，属于前缀一致的情况。
在翻转过程中，前缀一致的次数为 1 ，所以返回 1 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == flips.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>flips</code> 是范围 <code>[1, n]</code> 中所有整数构成的一个排列</li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> $\textit{flips}$ 是 $1..n$ 的排列，第 $i$ 步把第 $\textit{flips}[i]$ 位翻成 $1$，问有多少时刻前缀 $[1..i]$ 全为 $1$。这等价于前 $i$ 次翻转的最大值恰好为 $i$。维护扫描过的最大值 $mx$，当 $mx=i$ 时计入一次。

我们可以遍历数组 $\textit{flips}$，记录当前遍历过的元素的最大值 $mx$，若 $mx$ 等于当前遍历到的下标 $i$，则说明前 $i$ 个元素都被翻转过了，即前缀一致，答案累加。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{flips}$ 的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> $\textit{flips}$ is a permutation of $1..n$; step $i$ turns bit $\textit{flips}[i]$ on. The prefix $[1..i]$ is all ones iff the maximum among the first $i$ flips equals $i$. Tracking that maximum and comparing it with $i$ counts the moments.

We can traverse the array $\textit{flips}$, keeping track of the maximum value $mx$ of the elements we have traversed so far. If $mx$ equals the current index $i$ we are traversing, it means that the first $i$ elements have all been flipped, i.e., the prefix is consistent, and we increment the answer.

After the traversal is finished, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{flips}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入翻转排列 flips"]) --> A["初始化最大翻转位置 mx = 0 与计数 ans = 0"]
    A --> B["第 i 步（1..n）将 flips[i-1] 翻成 1"]
    B --> C["更新 mx = max(mx, flips[i-1])"]
    C --> D{"mx 恰好等于当前步数 i?"}
    D -->|"是"| E["说明前 i 位全为 1, ans 加 1"]
    D -->|"否"| F["继续下一步翻转"]
    E --> Z(["返回前缀一致的次数 ans"])
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1375 Number of Times Binary String Is Prefix-Aligned.js](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/
 */

/**
 * @param {number[]} flips
 * @return {number}
 */
function numTimesAllBlue(flips) {
    let ans = 0;
    let mx = 0;
    for(let i = 1; i <= flips.length; ++i){
        mx = Math.max(mx, flips[i - 1]);
        if (mx === i) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1375 Number of Times Binary String Is Prefix-Aligned.go](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.go)

```go
// @desc see:https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/

func numTimesAllBlue(flips []int) (ans int) {
	mx := 0
	for i, x := range flips {
		mx = max(mx, x)
		if mx == i+1 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1375 Number of Times Binary String Is Prefix-Aligned.rs](./1375%20Number%20of%20Times%20Binary%20String%20Is%20Prefix-Aligned.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/

impl Solution {
    pub fn num_times_all_blue(flips: Vec<i32>) -> i32 {
        let mut max = 0;
        let mut result = 0;

        for (i, flip) in (1..).zip(flips) {
            max = max.max(flip.cast_unsigned());

            result += i32::from(max == i);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1375](https://leetcode.cn/problems/number-of-times-binary-string-is-prefix-aligned/description/) · [LeetCode #1375](https://leetcode.com/problems/number-of-times-binary-string-is-prefix-aligned/description/)。
