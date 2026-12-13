# [1177. 构建回文串检测 (Can Make Palindrome from Substring)](https://leetcode.cn/problems/can-make-palindrome-from-substring/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/can-make-palindrome-from-substring/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-make-palindrome-from-substring/description/) | 源码：[JavaScript](./1177%20Can%20Make%20Palindrome%20from%20Substring.js) · [Go](./1177%20Can%20Make%20Palindrome%20from%20Substring.go) · [Rust](./1177%20Can%20Make%20Palindrome%20from%20Substring.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>，请你对&nbsp;<code>s</code>&nbsp;的子串进行检测。</p>

<p>每次检测，待检子串都可以表示为&nbsp;<code>queries[i] = [left, right, k]</code>。我们可以 <strong>重新排列</strong> 子串&nbsp;<code>s[left], ..., s[right]</code>，并从中选择 <strong>最多</strong> <code>k</code>&nbsp;项替换成任何小写英文字母。&nbsp;</p>

<p>如果在上述检测过程中，子串可以变成回文形式的字符串，那么检测结果为&nbsp;<code>true</code>，否则结果为&nbsp;<code>false</code>。</p>

<p>返回答案数组&nbsp;<code>answer[]</code>，其中&nbsp;<code>answer[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个待检子串&nbsp;<code>queries[i]</code>&nbsp;的检测结果。</p>

<p>注意：在替换时，子串中的每个字母都必须作为 <strong>独立的</strong> 项进行计数，也就是说，如果&nbsp;<code>s[left..right] = &quot;aaa&quot;</code>&nbsp;且&nbsp;<code>k = 2</code>，我们只能替换其中的两个字母。（另外，任何检测都不会修改原始字符串 <code>s</code>，可以认为每次检测都是独立的）</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入：</strong>s = &quot;abcda&quot;, queries = [[3,3,0],[1,2,0],[0,3,1],[0,3,2],[0,4,1]]
<strong>输出：</strong>[true,false,false,true,true]
<strong>解释：</strong>
queries[0] : 子串 = &quot;d&quot;，回文。
queries[1] :&nbsp;子串 = &quot;bc&quot;，不是回文。
queries[2] :&nbsp;子串 = &quot;abcd&quot;，只替换 1 个字符是变不成回文串的。
queries[3] :&nbsp;子串 = &quot;abcd&quot;，可以变成回文的 &quot;abba&quot;。 也可以变成 &quot;baab&quot;，先重新排序变成 &quot;bacd&quot;，然后把 &quot;cd&quot; 替换为 &quot;ab&quot;。
queries[4] :&nbsp;子串 = &quot;abcda&quot;，可以变成回文的 &quot;abcba&quot;。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length,&nbsp;queries.length&nbsp;&lt;= 10^5</code></li>
	<li><code>0 &lt;= queries[i][0] &lt;= queries[i][1] &lt;&nbsp;s.length</code></li>
	<li><code>0 &lt;= queries[i][2] &lt;= s.length</code></li>
	<li><code>s</code> 中只有小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 子串经至多 $k$ 次替换成回文，本质是奇数次字符的个数：每次替换可消掉两个奇数（或把一个奇数改成另一个）。查询多，不宜每次重扫子串。 $26$ 维前缀计数给出区间奇偶，奇数个数的一半与 $k$ 比较即可。

我们先考虑一个子串能否在经过最多 $k$ 次替换后变成回文串，显然，我们需要统计子串中每个字符出现的次数，这可以通过前缀和来实现。对于出现偶数次的字符，我们不需要进行替换，对于出现奇数次的字符，我们需要进行替换，替换的次数为 $\lfloor \frac{x}{2} \rfloor$，其中 $x$ 为出现奇数次的字符的个数。如果 $\lfloor \frac{x}{2} \rfloor \leq k$，那么这个子串就可以变成回文串。

因此，我们定义一个前缀和数组 $ss$，其中 $ss[i][j]$ 表示字符串 $s$ 的前 $i$ 个字符中，字符 $j$ 出现的次数。那么对于一个子串 $s[l..r]$，我们可以通过 $ss[r + 1][j] - ss[l][j]$ 得到子串中字符 $j$ 出现的次数。我们遍历所有的查询，对于每个查询 $[l, r, k]$，我们统计子串 $s[l..r]$ 中出现奇数次的字符的个数 $x$，如果 $\lfloor \frac{x}{2} \rfloor \leq k$，那么这个子串就可以变成回文串。

时间复杂度 $O((n + m)C)$，空间复杂度 $O(n \times C)$。其中 $n$ 和 $m$ 分别为字符串 $s$ 和查询数组的长度；而 $C$ 为字符集的大小，本题中字符集为小写英文字母，因此 $C = 26$。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> A substring becomes a palindrome with at most $k$ replacements iff we can pair off odd-count letters; each replacement fixes two odds. Many queries forbid rescanning. A $26$-wide prefix count yields interval parities; half the odd count compared with $k$ answers each query.

First, consider whether a substring can become a palindrome after at most $k$ replacements. Obviously, we need to count the number of times each character appears in the substring, which can be implemented through prefix sum. For characters that appear an even number of times, we do not need to replace them. For characters that appear an odd number of times, we need to replace them. The number of replacements is $\lfloor \frac{x}{2} \rfloor$, where $x$ is the number of characters that appear an odd number of times. If $\lfloor \frac{x}{2} \rfloor \leq k$, then this substring can become a palindrome.

Therefore, we define a prefix sum array $ss$, where $ss[i][j]$ represents the number of times character $j$ appears in the first $i$ characters of string $s$. Then for a substring $s[l..r]$, we can get the number of times character $j$ appears in the substring through $ss[r + 1][j] - ss[l][j]$. We traverse all queries. For each query $[l, r, k]$, we count the number of characters $x$ that appear an odd number of times in the substring $s[l..r]$. If $\lfloor \frac{x}{2} \rfloor \leq k$, then this substring can become a palindrome.

The time complexity is $O((n + m)C)$, and the space complexity is $O(n \times C)$, where $n$ and $m$ are the lengths of the string $s$ and the query array respectively; and $C$ is the size of the character set. In this problem, the character set is lowercase English letters, so $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与查询列表 queries"]) --> A["预处理 26 维字母前缀计数矩阵 ss"]
    A --> B["遍历查询 [left, right, k]"]
    B --> C["用 ss[right+1] - ss[left] 统计奇数频次字母数 odd"]
    C --> D{"odd 整除 2 ≤ k?"}
    D -->|"是"| E["当前查询记录 true"]
    D -->|"否"| F["当前查询记录 false"]
    E --> Z(["返回全部查询布尔数组"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1177 Can Make Palindrome from Substring.js](./1177%20Can%20Make%20Palindrome%20from%20Substring.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-make-palindrome-from-substring/description/
 */

/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function canMakePaliQueries(s, queries) {
    const n = s.length;
    const ss = Array(n + 1).fill(0).map(()=>Array(26).fill(0));
    for(let i = 1; i <= n; ++i){
        ss[i] = ss[i - 1].slice();
        ++ss[i][s.charCodeAt(i - 1) - 97];
    }
    const ans = [];
    for (const [l, r, k] of queries){
        let x = 0;
        for(let j = 0; j < 26; ++j){
            x += ss[r + 1][j] - ss[l][j] & 1;
        }
        ans.push(x >> 1 <= k);
    }
    return ans;
}
```

### Go

> 源码：[1177 Can Make Palindrome from Substring.go](./1177%20Can%20Make%20Palindrome%20from%20Substring.go)

```go
// @desc see:https://leetcode.com/problems/can-make-palindrome-from-substring/description/

func canMakePaliQueries(s string, queries [][]int) (ans []bool) {
	n := len(s)
	ss := make([][26]int, n+1)
	for i := 1; i <= n; i++ {
		for j := 0; j < 26; j++ {
			ss[i][j] = ss[i-1][j]
		}
		ss[i][s[i-1]-'a']++
	}
	for _, q := range queries {
		l, r, k := q[0], q[1], q[2]
		x := 0
		for j := 0; j < 26; j++ {
			x += (ss[r+1][j] - ss[l][j]) & 1
		}
		ans = append(ans, x/2 <= k)
	}
	return
}
```

### Rust

> 源码：[1177 Can Make Palindrome from Substring.rs](./1177%20Can%20Make%20Palindrome%20from%20Substring.rs)

```rust
// @desc see:https://leetcode.com/problems/can-make-palindrome-from-substring/description/

impl Solution {
    pub fn can_make_pali_queries(s: String, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let length = queries.iter().map(|query| query[1]).max().unwrap() as usize + 1;
        let mut state = 0_u32;

        let states = s
            .bytes()
            .take(length)
            .map(|c| {
                state ^= 1 << (c - b'a');

                state
            })
            .collect::<Vec<_>>();

        drop(s);

        queries
            .iter()
            .map(|query| {
                let [left, right, k] = query.as_slice().try_into().unwrap();

                let (left, right, k) = (
                    left.cast_unsigned() as usize,
                    right.cast_unsigned() as usize,
                    k.cast_unsigned(),
                );

                let state = states[right] ^ states.get(left.wrapping_sub(1)).copied().unwrap_or(0);

                state.count_ones() / 2 <= k
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1177](https://leetcode.cn/problems/can-make-palindrome-from-substring/description/) · [LeetCode #1177](https://leetcode.com/problems/can-make-palindrome-from-substring/description/)。
