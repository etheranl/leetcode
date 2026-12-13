# [2864. 最大二进制奇数 (Maximum Odd Binary Number)](https://leetcode.cn/problems/maximum-odd-binary-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-odd-binary-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-odd-binary-number/description/) | 源码：[JavaScript](./2864%20Maximum%20Odd%20Binary%20Number.js) · [Go](./2864%20Maximum%20Odd%20Binary%20Number.go) · [Rust](./2864%20Maximum%20Odd%20Binary%20Number.rs)

## 题目描述

<p>给你一个 <strong>二进制</strong> 字符串 <code>s</code> ，其中至少包含一个 <code>'1'</code> 。</p>

<p>你必须按某种方式 <strong>重新排列</strong> 字符串中的位，使得到的二进制数字是可以由该组合生成的 <strong>最大二进制奇数</strong> 。</p>

<p>以字符串形式，表示并返回可以由给定组合生成的最大二进制奇数。</p>

<p><strong>注意 </strong>返回的结果字符串 <strong>可以</strong> 含前导零。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "010"
<strong>输出：</strong>"001"
<strong>解释：</strong>因为字符串 s 中仅有一个 '1' ，其必须出现在最后一位上。所以答案是 "001" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "0101"
<strong>输出：</strong>"1001"
<strong>解释：</strong>其中一个 '1' 必须出现在最后一位上。而由剩下的数字可以生产的最大数字是 "100" 。所以答案是 "1001" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成</li>
	<li><code>s</code> 中至少包含一个 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 奇数二进制数末位必须为 $1$，其余 $1$ 放在高位才能最大。统计 $1$ 的个数后，将 $\textit{cnt}-1$ 个 $1$ 置于开头，中间填 $0$，末尾再放一个 $1$。

我们先统计字符串 $s$ 中 $1$ 的个数，记为 $\textit{cnt}$。那么我们将 $\textit{cnt} - 1$ 个 $1$ 放在最高位，剩下的 $|s| - \textit{cnt}$ 个 $0$ 放在后面，最后再加上一个 $1$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> An odd binary number must end with $1$, and the remaining ones should sit in the highest bits. After counting ones, emit $\textit{cnt}-1$ leading ones, then the zeros, then a final $1$.

First, we count the number of '1's in the string $s$, denoted as $\textit{cnt}$. Then, we place $\textit{cnt} - 1$ '1's at the highest position, followed by the remaining $|s| - \textit{cnt}$ '0's, and finally add one '1'.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["统计字符串中字符 1 的个数 cnt"]
    A --> B["高位放置 cnt - 1 个字符 1"]
    B --> C["中间放置 len(s) - cnt 个字符 0"]
    C --> D["最低位放置 1 个字符 1 保证为奇数"]
    D --> Z(["拼接并返回最大二进制奇数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2864 Maximum Odd Binary Number.js](./2864%20Maximum%20Odd%20Binary%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-odd-binary-number/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function maximumOddBinaryNumber(s) {
    const cnt = s.length - s.replace(/1/g, '').length;
    return '1'.repeat(cnt - 1) + '0'.repeat(s.length - cnt) + '1';
}
```

### Go

> 源码：[2864 Maximum Odd Binary Number.go](./2864%20Maximum%20Odd%20Binary%20Number.go)

```go
// @desc see:https://leetcode.com/problems/maximum-odd-binary-number/description/

func maximumOddBinaryNumber(s string) string {
	cnt := strings.Count(s, "1")
	return strings.Repeat("1", cnt-1) + strings.Repeat("0", len(s)-cnt) + "1"
}
```

### Rust

> 源码：[2864 Maximum Odd Binary Number.rs](./2864%20Maximum%20Odd%20Binary%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-odd-binary-number/description/

impl Solution {
    pub fn maximum_odd_binary_number(s: String) -> String {
        let cnt = s.chars().filter(|&c| c == '1').count();
        "1".repeat(cnt - 1) + &"0".repeat(s.len() - cnt) + "1"
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2864](https://leetcode.cn/problems/maximum-odd-binary-number/description/) · [LeetCode #2864](https://leetcode.com/problems/maximum-odd-binary-number/description/)。
