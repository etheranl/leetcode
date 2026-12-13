# [1980. 找出不同的二进制字符串 (Find Unique Binary String)](https://leetcode.cn/problems/find-unique-binary-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/find-unique-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-unique-binary-string/description/) | 源码：[JavaScript](./1980%20Find%20Unique%20Binary%20String.js) · [Go](./1980%20Find%20Unique%20Binary%20String.go) · [Rust](./1980%20Find%20Unique%20Binary%20String.rs)

## 题目描述

<p>给你一个字符串数组 <code>nums</code> ，该数组由 <code>n</code> 个 <strong>互不相同</strong> 的二进制字符串组成，且每个字符串长度都是 <code>n</code> 。请你找出并返回一个长度为&nbsp;<code>n</code>&nbsp;且&nbsp;<strong>没有出现</strong> 在 <code>nums</code> 中的二进制字符串<em>。</em>如果存在多种答案，只需返回 <strong>任意一个</strong> 即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = ["01","10"]
<strong>输出：</strong>"11"
<strong>解释：</strong>"11" 没有出现在 nums 中。"00" 也是正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = ["00","01"]
<strong>输出：</strong>"11"
<strong>解释：</strong>"11" 没有出现在 nums 中。"10" 也是正确答案。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = ["111","011","001"]
<strong>输出：</strong>"101"
<strong>解释：</strong>"101" 没有出现在 nums 中。"000"、"010"、"100"、"110" 也是正确答案。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 16</code></li>
	<li><code>nums[i].length == n</code></li>
	<li><code>nums[i] </code>为 <code>'0'</code> 或 <code>'1'</code></li>
	<li><code>nums</code> 中的所有字符串 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> $n$ 个长为 $n$ 的串，全集有 $2^n$ 个，必存在未出现者。按 Hamming 重量分类： $0$ 到 $n$ 共 $n+1$ 种重量，而串只有 $n$ 个，必缺一种重量。
>
> 用掩码记下已出现的 $1$ 的个数，再构造该个数个 $1$ 后补 $0$。

由于 `'1'` 在长度为 $n$ 的二进制字符串中出现的次数可以为 $0, 1, 2, \cdots, n$（共有 $n + 1$ 种可能），因此我们一定可以找出一个新的二进制字符串，满足 `'1'` 在字符串中出现次数与 $\textit{nums}$ 中每个字符串不同。

我们可以用一个整数 $\textit{mask}$ 记录所有字符串中 `'1'` 出现次数的情况，即 $\textit{mask}$ 的第 $i$ 位为 $1$ 表示长度为 $n$ 的二进制字符串中 `'1'` 出现次数为 $i$ 的字符串存在，否则不存在。

然后我们从 $0$ 开始枚举长度为 $n$ 的二进制字符串中 `'1'` 出现的次数 $i$，如果 $\textit{mask}$ 的第 $i$ 位为 $0$，则说明长度为 $n$ 的二进制字符串中 `'1'` 出现次数为 $i$ 的字符串不存在，我们可以将这个字符串作为答案返回。

时间复杂度 $O(L)$，空间复杂度 $O(1)$。其中 $L$ 为 $\textit{nums}$ 中字符串的总长度。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> There are $n$ strings of length $n$ but $2^n$ possible ones. Among $n+1$ possible Hamming weights only $n$ appear, so one weight is missing.
>
> A bit mask records seen counts of ones; we return that many ones padded with zeros.

Since the number of `'1'`s in a binary string of length $n$ can be $0, 1, 2, \cdots, n$ (a total of $n + 1$ possibilities), we can always find a new binary string whose count of `'1'`s differs from every string in $\textit{nums}$.

We use an integer $\textit{mask}$ to record the counts of `'1'`s across all strings, where the $i$-th bit of $\textit{mask}$ being $1$ indicates that a binary string of length $n$ with exactly $i$ occurrences of `'1'` exists in $\textit{nums}$, and $0$ otherwise.

We then enumerate $i$ starting from $0$, representing the count of `'1'`s in a binary string of length $n$. If the $i$-th bit of $\textit{mask}$ is $0$, it means no binary string of length $n$ with exactly $i$ occurrences of `'1'` exists, and we can return that string as the answer.

The time complexity is $O(L)$, and the space complexity is $O(1)$, where $L$ is the total length of all strings in $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 个二进制串 nums"]) --> A["初始化位掩码 mask = 0 记录已出现的 1 的个数"]
    A --> B["遍历每个串 x，统计其中 '1' 的数量 cnt"]
    B --> C["将 mask 第 cnt 位置 1（mask |= 1 左移 cnt）"]
    C --> B
    B -->|"遍历结束"| D["枚举重量 i = 0 到 n"]
    D --> E{"mask 第 i 位为 0?"}
    E -->|"是"| Z(["返回 i 个 '1' 拼接 (n - i) 个 '0'"])
    E -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1980 Find Unique Binary String.js](./1980%20Find%20Unique%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-unique-binary-string/description/
 */

/**
 * @param {string[]} nums
 * @return {string}
 */
var findDifferentBinaryString = function (nums) {
    let mask = 0;
    for (let x of nums) {
        const cnt = x.split('').filter(c => c === '1').length;
        mask |= 1 << cnt;
    }
    for (let i = 0; ; ++i) {
        if (((mask >> i) & 1) === 0) {
            return '1'.repeat(i) + '0'.repeat(nums.length - i);
        }
    }
};
```

### Go

> 源码：[1980 Find Unique Binary String.go](./1980%20Find%20Unique%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-unique-binary-string/description/

func findDifferentBinaryString(nums []string) string {
	mask := 0
	for _, x := range nums {
		mask |= 1 << strings.Count(x, "1")
	}
	for i := 0; ; i++ {
		if mask>>i&1 == 0 {
			return strings.Repeat("1", i) + strings.Repeat("0", len(nums)-i)
		}
	}
}
```

### Rust

> 源码：[1980 Find Unique Binary String.rs](./1980%20Find%20Unique%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-unique-binary-string/description/

impl Solution {
    pub fn find_different_binary_string(nums: Vec<String>) -> String {
        String::from_utf8(
            nums.into_iter()
                .enumerate()
                .map(|(i, s)| b'0' + b'1' - s.as_bytes()[i])
                .collect(),
        )
        .unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1980](https://leetcode.cn/problems/find-unique-binary-string/description/) · [LeetCode #1980](https://leetcode.com/problems/find-unique-binary-string/description/)。
