# [696. 计数二进制子串 (Count Binary Substrings)](https://leetcode.cn/problems/count-binary-substrings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-binary-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-binary-substrings/description/) | 源码：[JavaScript](./696%20Count%20Binary%20Substrings.js) · [Go](./696%20Count%20Binary%20Substrings.go) · [Rust](./696%20Count%20Binary%20Substrings.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>s</code>，统计并返回具有相同数量 <code>0</code> 和 <code>1</code> 的非空（连续）子字符串的数量，并且这些子字符串中的所有 <code>0</code> 和所有 <code>1</code> 都是成组连续的。</p>

<p>重复出现（不同位置）的子串也要统计它们出现的次数。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "00110011"
<strong>输出：</strong>6
<strong>解释：</strong>6 个子串满足具有相同数量的连续 1 和 0 ："0011"、"01"、"1100"、"10"、"0011" 和 "01" 。
注意，一些重复出现的子串（不同位置）要统计它们出现的次数。
另外，"00110011" 不是有效的子串，因为所有的 0（还有 1 ）没有组合在一起。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "10101"
<strong>输出：</strong>4
<strong>解释：</strong>有 4 个子串："10"、"01"、"10"、"01" ，具有相同数量的连续 1 和 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 统计由连续相同 $0$ 与连续相同 $1$ 组成、且两段长度相等的子串。枚举所有子串是平方级。
>
> 按连续段切分，相邻两段能贡献 $\min(\textit{pre},\textit{cur})$ 个合法子串。扫完所有段即可。

我们可以遍历字符串 $s$，用一个变量 $\textit{pre}$ 记录上一个连续字符的数量，另一个变量 $\textit{cur}$ 记录当前连续字符的数量。那么以当前字符结尾的满足条件的子串数量为 $\min(\textit{pre}, \textit{cur})$。我们将 $\min(\textit{pre}, \textit{cur})$ 累加到答案中，并将 $\textit{cur}$ 的值赋给 $\textit{pre}$，继续遍历字符串 $s$ 直到结束。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Iteration and Counting

> **Thinking**
>
> Count substrings made of a run of $0$s next to a run of $1$s of equal length. Checking every substring is quadratic.
>
> Split into runs. Adjacent runs contribute $\min(\textit{pre},\textit{cur})$ valid substrings. One pass over the runs is enough.

We can iterate through the string $s$, using a variable $\textit{pre}$ to record the count of the previous consecutive characters, and another variable $\textit{cur}$ to record the count of the current consecutive characters. The number of valid substrings ending with the current character is $\min(\textit{pre}, \textit{cur})$. We accumulate $\min(\textit{pre}, \textit{cur})$ to the answer, assign the value of $\textit{cur}$ to $\textit{pre}$, and continue iterating through string $s$ until the end.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 字符串 s"]) --> A["初始化 ans = 0, 上一段长度 pre = 0, 指针 i = 0"]
    A --> B{"i 小于 n?"}
    B -->|"否"| Z(["返回满足条件的子串总数 ans"])
    B -->|"是"| C["向右扫描连续相同字符直到边界 j，得 cur = j - i"]
    C --> D["累加贡献 ans += min(pre, cur)"]
    D --> E["更新 pre = cur, i = j"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[696 Count Binary Substrings.js](./696%20Count%20Binary%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-binary-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countBinarySubstrings(s) {
    const n = s.length;
    let ans = 0;
    let i = 0;
    let pre = 0;
    while(i < n){
        let j = i + 1;
        while(j < n && s[j] === s[i]){
            j++;
        }
        const cur = j - i;
        ans += Math.min(pre, cur);
        pre = cur;
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[696 Count Binary Substrings.go](./696%20Count%20Binary%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/count-binary-substrings/description/

func countBinarySubstrings(s string) (ans int) {
	n := len(s)
	i := 0
	pre := 0
	for i < n {
		j := i + 1
		for j < n && s[j] == s[i] {
			j++
		}
		cur := j - i
		ans += min(pre, cur)
		pre = cur
		i = j
	}
	return
}
```

### Rust

> 源码：[696 Count Binary Substrings.rs](./696%20Count%20Binary%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-binary-substrings/description/

impl Solution {
    pub fn count_binary_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n: usize = bytes.len();

        let mut ans: i32 = 0;
        let mut i: usize = 0;
        let mut pre: i32 = 0;

        while i < n {
            let mut j: usize = i + 1;
            while j < n && bytes[j] == bytes[i] {
                j += 1;
            }
            let cur: i32 = (j - i) as i32;
            ans += pre.min(cur);
            pre = cur;
            i = j;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #696](https://leetcode.cn/problems/count-binary-substrings/description/) · [LeetCode #696](https://leetcode.com/problems/count-binary-substrings/description/)。
