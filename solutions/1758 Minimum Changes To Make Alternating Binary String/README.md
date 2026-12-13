# [1758. 生成交替二进制字符串的最少操作数 (Minimum Changes To Make Alternating Binary String)](https://leetcode.cn/problems/minimum-changes-to-make-alternating-binary-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-changes-to-make-alternating-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/description/) | 源码：[JavaScript](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.js) · [Go](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.go) · [Rust](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.rs)

## 题目描述

<p>给你一个仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成的字符串 <code>s</code> 。一步操作中，你可以将任一 <code>'0'</code> 变成 <code>'1'</code> ，或者将 <code>'1'</code> 变成 <code>'0'</code> 。</p>

<p><strong>交替字符串</strong> 定义为：如果字符串中不存在相邻两个字符相等的情况，那么该字符串就是交替字符串。例如，字符串 <code>"010"</code> 是交替字符串，而字符串 <code>"0100"</code> 不是。</p>

<p>返回使 <code>s</code> 变成 <strong>交替字符串</strong> 所需的 <strong>最少</strong> 操作数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "0100"
<strong>输出：</strong>1
<strong>解释：</strong>如果将最后一个字符变为 '1' ，s 就变成 "0101" ，即符合交替字符串定义。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "10"
<strong>输出：</strong>0
<strong>解释：</strong>s 已经是交替字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = "1111"
<strong>输出：</strong>2
<strong>解释：</strong>需要 2 步操作得到 "0101" 或 "1010" 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s[i]</code> 是 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 目标只有两种交替串： $0101\ldots$ 与 $1010\ldots$。对其中一种的修改次数为 $\textit{cnt}$，另一种恰为 $n-\textit{cnt}$。
>
> 一次遍历统计与 $0101\ldots$ 的差异，答案取 $\textit{cnt}$ 与 $n-\textit{cnt}$ 的较小者。

根据题意，如果得到交替字符串 `01010101...` 所需要的操作数为 $\textit{cnt}$，那么得到交替字符串 `10101010...` 所需要的操作数为 $n - \textit{cnt}$。

因此，我们只需要遍历一次字符串 $s$，统计出 $\textit{cnt}$ 的值，那么答案即为 $\min(\textit{cnt}, n - \textit{cnt})$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Only two alternating targets exist: $0101\ldots$ and $1010\ldots$. If one needs $\textit{cnt}$ flips, the other needs $n-\textit{cnt}$.
>
> Count mismatches against $0101\ldots$ in one pass and return $\min(\textit{cnt},n-\textit{cnt})$.

According to the problem, if the number of operations needed to obtain the alternating string `01010101...` is $\textit{cnt}$, then the number of operations needed to obtain the alternating string `10101010...` is $n - \textit{cnt}$.

Therefore, we only need to traverse the string $s$ once, count the value of $\textit{cnt}$, and the answer is $\min(\textit{cnt}, n - \textit{cnt})$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["初始化差异数 cnt = 0，遍历下标 i"]
    A --> B{"s[i] ≠ '01'[i & 1]?"}
    B -->|"是"| C["cnt 加 1"]
    B -->|"否"| D["保持 cnt 不变"]
    C --> E{"遍历结束?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回 min(cnt, n - cnt)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1758 Minimum Changes To Make Alternating Binary String.js](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minOperations(s) {
    let cnt = 0;
    const n = s.length;
    for(let i = 0; i < n; ++i){
        if (s[i] !== '01'[i & 1]) {
            ++cnt;
        }
    }
    return Math.min(cnt, n - cnt);
}
```

### Go

> 源码：[1758 Minimum Changes To Make Alternating Binary String.go](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/description/

func minOperations(s string) int {
	cnt := 0
	for i, c := range s {
		if c != []rune("01")[i&1] {
			cnt++
		}
	}
	return min(cnt, len(s)-cnt)
}
```

### Rust

> 源码：[1758 Minimum Changes To Make Alternating Binary String.rs](./1758%20Minimum%20Changes%20To%20Make%20Alternating%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        let mut cnt: i32 = 0;
        let n: i32 = s.len() as i32;
        let bytes = s.as_bytes();

        for i in 0..n as usize {
            if bytes[i] != b"01"[i & 1] {
                cnt += 1;
            }
        }

        cnt.min(n - cnt)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1758](https://leetcode.cn/problems/minimum-changes-to-make-alternating-binary-string/description/) · [LeetCode #1758](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/description/)。
