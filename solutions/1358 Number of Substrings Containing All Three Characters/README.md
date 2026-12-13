# [1358. 包含所有三种字符的子字符串数目 (Number of Substrings Containing All Three Characters)](https://leetcode.cn/problems/number-of-substrings-containing-all-three-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-substrings-containing-all-three-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/description/) | 源码：[JavaScript](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.js) · [Go](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.go) · [Rust](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>&nbsp;，它只包含三种字符 a, b 和 c 。</p>

<p>请你返回 a，b 和 c 都&nbsp;<strong>至少&nbsp;</strong>出现过一次的子字符串数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcabc"
<strong>输出：</strong>10
<strong>解释：</strong>包含 a，b 和 c 各至少一次的子字符串为<em> "</em>abc<em>", "</em>abca<em>", "</em>abcab<em>", "</em>abcabc<em>", "</em>bca<em>", "</em>bcab<em>", "</em>bcabc<em>", "</em>cab<em>", "</em>cabc<em>" </em>和<em> "</em>abc<em>" </em>(<strong>相同</strong><strong>字符串算多次</strong>)<em>。</em>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaacb"
<strong>输出：</strong>3
<strong>解释：</strong>包含 a，b 和 c 各至少一次的子字符串为<em> "</em>aaacb<em>", "</em>aacb<em>" </em>和<em> "</em>acb<em>" 。</em>
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abc"
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 5 x 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含字符 <code>'a'</code>，<code>'b'</code> 和 <code>'c'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 统计同时含 $a,b,c$ 的子串个数。 $n \le 5 \times 10^4$，枚举两端为平方级。以 $i$ 为右端时，左端只需落到三个字母最近出现位置的最小值（含）之前。维护三个字母的最后下标，每次加上 $\min(d[a],d[b],d[c])+1$。

我们用一个长度为 $3$ 的数组 $d$ 记录三种字符最近一次出现的位置，初始时均为 $-1$。

遍历字符串 $s$，对于当前位置 $i$，我们先更新 $d[s[i]]=i$，然后合法的字符串个数为 $\min(d[0], d[1], d[2]) + 1$，累加到答案中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Count substrings that contain $a$, $b$, and $c$. $n \le 5 \times 10^4$ rules out both endpoints. With right end $i$, every left end at most the earliest of the three last-seen positions is valid. Tracking those three indices, we add $\min(d[a],d[b],d[c])+1$ at each $i$.

We use an array $d$ of length $3$ to record the most recent occurrence of the three characters, initially all set to $-1$.

We traverse the string $s$. For the current position $i$, we first update $d[s[i]]=i$, then the number of valid strings is $\min(d[0], d[1], d[2]) + 1$, which is accumulated to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入由 a, b, c 组成的字符串 s"]) --> A["数组 d = [-1, -1, -1] 记录三字母最近位置"]
    A --> B["遍历下标 i 更新 d[s[i]] = i"]
    B --> C["当前以 i 结尾的合法左端数为 min(d[0], d[1], d[2]) + 1"]
    C --> D["将合法左端数累加到 ans"]
    D --> Z(["返回包含三种字符的子串总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1358 Number of Substrings Containing All Three Characters.js](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numberOfSubstrings(s) {
    const d = [
        -1,
        -1,
        -1
    ];
    let ans = 0;
    for(let i = 0; i < s.length; i++){
        const c = s.charCodeAt(i) - 97;
        d[c] = i;
        ans += Math.min(d[0], Math.min(d[1], d[2])) + 1;
    }
    return ans;
}
```

### Go

> 源码：[1358 Number of Substrings Containing All Three Characters.go](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/description/

func numberOfSubstrings(s string) (ans int) {
	d := [3]int{-1, -1, -1}
	for i, c := range s {
		d[c-'a'] = i
		ans += min(d[0], min(d[1], d[2])) + 1
	}
	return
}
```

### Rust

> 源码：[1358 Number of Substrings Containing All Three Characters.rs](./1358%20Number%20of%20Substrings%20Containing%20All%20Three%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/description/

impl Solution {
    pub fn number_of_substrings(s: String) -> i32 {
        let bytes = s.as_bytes();
        let mut d = [-1i32; 3];
        let mut ans: i32 = 0;

        for i in 0..bytes.len() {
            let c = (bytes[i] - b'a') as usize;
            d[c] = i as i32;

            let mn = d[0].min(d[1]).min(d[2]);
            ans += mn + 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1358](https://leetcode.cn/problems/number-of-substrings-containing-all-three-characters/description/) · [LeetCode #1358](https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/description/)。
