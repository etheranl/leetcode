# [467. 环绕字符串中唯一的子字符串 (Unique Substrings in Wraparound String)](https://leetcode.cn/problems/unique-substrings-in-wraparound-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-substrings-in-wraparound-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/) | 源码：[JavaScript](./467%20Unique%20Substrings%20in%20Wraparound%20String.js) · [Go](./467%20Unique%20Substrings%20in%20Wraparound%20String.go) · [Rust](./467%20Unique%20Substrings%20in%20Wraparound%20String.rs)

## 题目描述

<p>定义字符串&nbsp;<code>base</code>&nbsp;为一个&nbsp;<code>"abcdefghijklmnopqrstuvwxyz"</code>&nbsp;无限环绕的字符串，所以&nbsp;<code>base</code>&nbsp;看起来是这样的：</p>

<ul>
	<li><code>"...zabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcd...."</code>.</li>
</ul>

<p>给你一个字符串&nbsp;<code>s</code> ，请你统计并返回&nbsp;<code>s</code>&nbsp;中有多少&nbsp;<strong>不同</strong><strong>非空子串</strong>&nbsp;也在&nbsp;<code>base</code>&nbsp;中出现。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>s = "a"
<strong>输出：</strong>1
<strong>解释：</strong>字符串 s 的子字符串 "a" 在 base 中出现。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "cac"
<strong>输出：</strong>2
<strong>解释：</strong>字符串 s 有两个子字符串 ("a", "c") 在 base 中出现。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "zab"
<strong>输出：</strong>6
<strong>解释：</strong>字符串 s 有六个子字符串 ("z", "a", "b", "za", "ab", and "zab") 在 base 中出现。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><font color="#c7254e" face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size: 12.6px; background-color: rgb(249, 242, 244);">s</span></font> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 环形字母表中的唯一连续子串个数。枚举每个子串再去重，长度平方不可行。以同一字母结尾的连续段，短的被长的包含。
>
> 令 $f[c]$ 为以 $c$ 结尾的最长合法段长度，答案为所有 $f[c]$ 之和。扫描时维护当前连续长度 $k$（相邻差模 $26$ 为 $1$ 则加一，否则重置）。
>
> 只保留每个结尾字母的最大 $k$，重复子串不会被加两次。

我们不妨定义一个长度为 $26$ 的数组 $f$，其中 $f[i]$ 表示以第 $i$ 个字符结尾的最长连续子串的长度。那么答案就是 $f$ 中所有元素的和。

我们定义一个变量 $k$，表示以当前字符结尾的最长连续子串的长度。遍历字符串 $s$，对于每个字符 $c$，如果 $c$ 和前一个字符 $s[i - 1]$ 之间的差值为 $1$，那么 $k$ 就加 $1$，否则 $k$ 重置为 $1$。然后更新 $f[c]$ 为 $f[c]$ 和 $k$ 的较大值。

最后返回 $f$ 中所有元素的和即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，这里是小写字母集合。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Count unique contiguous substrings of the infinite wraparound string. Enumerating and hashing every substring is quadratic. Among runs that end with the same letter, a shorter one is contained in a longer one.
>
> Let $f[c]$ be the longest valid run ending at $c$; the answer is the sum of $f$. While scanning, grow $k$ when consecutive letters differ by $1$ modulo $26$, otherwise reset.
>
> Keeping only the maximum $k$ per ending letter drops duplicates.

We can define an array $f$ of length $26$, where $f[i]$ represents the length of the longest consecutive substring ending with the $i$th character. The answer is the sum of all elements in $f$.

We define a variable $k$ to represent the length of the longest consecutive substring ending with the current character. We iterate through the string $s$. For each character $c$, if the difference between $c$ and the previous character $s[i - 1]$ is $1$, then we increment $k$ by $1$, otherwise, we reset $k$ to $1$. Then we update $f[c]$ to be the larger value of $f[c]$ and $k$.

Finally, we return the sum of all elements in $f$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set, in this case, the set of lowercase letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化长度为 26 的数组 best 与当前连续长 run = 0"]
    A --> B["遍历 s 每个字符位置 i"]
    B --> C{"与前字符字母差模 26 等于 1?"}
    C -->|"是"| D["连续长度 run 加 1"]
    C -->|"否"| E["重置 run = 1"]
    D --> F["更新 best[cur] = max(best[cur], run)"]
    E --> F
    F --> B
    B -->|"遍历结束"| Z(["返回 best 数组元素之和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[467 Unique Substrings in Wraparound String.js](./467%20Unique%20Substrings%20in%20Wraparound%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var findSubstringInWraproundString = function (s) {
  const best = new Array(26).fill(0);
  let run = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = s.charCodeAt(i) - 97;
    run = i > 0 && (cur - (s.charCodeAt(i - 1) - 97) + 26) % 26 === 1 ? run + 1 : 1;
    best[cur] = Math.max(best[cur], run);
  }
  return best.reduce((a, b) => a + b, 0);
};
```

### Go

> 源码：[467 Unique Substrings in Wraparound String.go](./467%20Unique%20Substrings%20in%20Wraparound%20String.go)

```go
// @desc see:https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/

func findSubstringInWraproundString(s string) (ans int) {
	f := [26]int{}
	k := 0
	for i := range s {
		if i > 0 && (s[i]-s[i-1]+26)%26 == 1 {
			k++
		} else {
			k = 1
		}
		f[s[i]-'a'] = max(f[s[i]-'a'], k)
	}
	for _, x := range f {
		ans += x
	}
	return
}
```

### Rust

> 源码：[467 Unique Substrings in Wraparound String.rs](./467%20Unique%20Substrings%20in%20Wraparound%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/

impl Solution {
    pub fn find_substring_in_wrapround_string(s: String) -> i32 {
        let idx = |c: u8| -> usize { (c - b'a') as usize };
        let mut f = vec![0; 26];
        let n = s.len();
        let s = s.as_bytes();
        let mut k = 0;
        for i in 0..n {
            let j = idx(s[i]);
            if i > 0 && ((j as i32) - (idx(s[i - 1]) as i32) + 26) % 26 == 1 {
                k += 1;
            } else {
                k = 1;
            }
            f[j] = f[j].max(k);
        }

        f.iter().sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #467](https://leetcode.cn/problems/unique-substrings-in-wraparound-string/description/) · [LeetCode #467](https://leetcode.com/problems/unique-substrings-in-wraparound-string/description/)。
