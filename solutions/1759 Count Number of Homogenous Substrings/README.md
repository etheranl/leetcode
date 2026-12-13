# [1759. 统计同质子字符串的数目 (Count Number of Homogenous Substrings)](https://leetcode.cn/problems/count-number-of-homogenous-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-homogenous-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-homogenous-substrings/description/) | 源码：[JavaScript](./1759%20Count%20Number%20of%20Homogenous%20Substrings.js) · [Go](./1759%20Count%20Number%20of%20Homogenous%20Substrings.go) · [Rust](./1759%20Count%20Number%20of%20Homogenous%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，返回<em> </em><code>s</code><em> </em>中 <strong>同质子字符串</strong> 的数目。由于答案可能很大，只需返回对 <code>10<sup>9</sup> + 7</code> <strong>取余 </strong>后的结果。</p>

<p><strong>同质字符串</strong> 的定义为：如果一个字符串中的所有字符都相同，那么该字符串就是同质字符串。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abbcccaa"
<strong>输出：</strong>13
<strong>解释：</strong>同质子字符串如下所列：
"a"   出现 3 次。
"aa"  出现 1 次。
"b"   出现 2 次。
"bb"  出现 1 次。
"c"   出现 3 次。
"cc"  出现 2 次。
"ccc" 出现 1 次。
3 + 1 + 2 + 1 + 3 + 2 + 1 = 13</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "xy"
<strong>输出：</strong>2
<strong>解释：</strong>同质子字符串是 "x" 和 "y" 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "zzzzz"
<strong>输出：</strong>15
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写字符串组成。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 同构子串必落在一段连续相同字符内。长为 $\textit{cnt}$ 的段贡献 $\textit{cnt}(\textit{cnt}+1)/2$。 $n\le 10^5$，按段扫描即可。
>
> 双指针圈出每段，累加三角形数并对 $10^9+7$ 取模。

遍历字符串 $s$，用指针 $i$ 指向当前字符，指针 $j$ 指向下一个不同的字符，那么 $[i,..j-1]$ 区间内的字符都是相同的，假设 $\textit{cnt}=j-i$，那么该区间内的同构子字符串个数为 $\frac{(1 + \textit{cnt}) \times \textit{cnt}}{2}$，将其累加到答案中即可。继续遍历，直到指针 $i$ 到达字符串末尾。

遍历完字符串 $s$ 后，返回答案即可。注意答案的取模操作。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A homogenous substring lies inside a run of equal characters. A run of length $\textit{cnt}$ contributes $\textit{cnt}(\textit{cnt}+1)/2$. $n\le 10^5$, so scan by runs.
>
> Two pointers bound each run, add the triangular number, and reduce modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化左指针 i = 0，结果 ans = 0"]
    A --> B["右指针 j 从 0 向右遍历"]
    B --> C{"s[i] ≠ s[j]?"}
    C -->|"是"| D["重置同质段起点 i = j"]
    C -->|"否"| E["保持当前段起点 i"]
    D --> F["累加贡献 (j - i + 1) 并对 10^9+7 取模"]
    E --> F
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1759 Count Number of Homogenous Substrings.js](./1759%20Count%20Number%20of%20Homogenous%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-homogenous-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countHomogenous(s) {
    const mod = 1e9 + 7;
    const n = s.length;
    let ans = 0;
    for(let i = 0, j = 0; j < n; j++){
        if (s[i] !== s[j]) {
            i = j;
        }
        ans = (ans + j - i + 1) % mod;
    }
    return ans;
}
```

### Go

> 源码：[1759 Count Number of Homogenous Substrings.go](./1759%20Count%20Number%20of%20Homogenous%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-homogenous-substrings/description/

func countHomogenous(s string) (ans int) {
	n := len(s)
	const mod int = 1e9 + 7
	for i, j := 0, 0; i < n; i = j {
		j = i
		for j < n && s[j] == s[i] {
			j++
		}
		cnt := j - i
		ans += (1 + cnt) * cnt / 2
		ans %= mod
	}
	return
}
```

### Rust

> 源码：[1759 Count Number of Homogenous Substrings.rs](./1759%20Count%20Number%20of%20Homogenous%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-homogenous-substrings/description/

impl Solution {
    pub fn count_homogenous(s: String) -> i32 {
        const MOD: usize = (1e9 as usize) + 7;
        let s = s.as_bytes();
        let n = s.len();
        let mut ans = 0;
        let mut i = 0;
        for j in 0..n {
            if s[i] != s[j] {
                i = j;
            }
            ans = (ans + j - i + 1) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1759](https://leetcode.cn/problems/count-number-of-homogenous-substrings/description/) · [LeetCode #1759](https://leetcode.com/problems/count-number-of-homogenous-substrings/description/)。
