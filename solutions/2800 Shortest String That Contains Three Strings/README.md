# [2800. 包含三个字符串的最短字符串 (Shortest String That Contains Three Strings)](https://leetcode.cn/problems/shortest-string-that-contains-three-strings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-string-that-contains-three-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/) | 源码：[JavaScript](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.js) · [Go](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.go) · [Rust](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.rs)

## 题目描述

给你三个字符串&nbsp;<code>a</code>&nbsp;，<code>b</code>&nbsp;和&nbsp;<code>c</code>&nbsp;， 你的任务是找到长度&nbsp;<strong>最短</strong>&nbsp;的字符串，且这三个字符串都是它的 <strong>子字符串</strong>&nbsp;。
<p>如果有多个这样的字符串，请你返回 <strong>字典序最小</strong>&nbsp;的一个。</p>

<p>请你返回满足题目要求的字符串。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>两个长度相同的字符串 <code>a</code>&nbsp;和 <code>b</code>&nbsp;，如果在第一个不相同的字符处，<code>a</code>&nbsp;的字母在字母表中比 <code>b</code>&nbsp;的字母 <strong>靠前</strong>&nbsp;，那么字符串&nbsp;<code>a</code>&nbsp;比字符串&nbsp;<code>b</code> <strong>字典序小</strong>&nbsp;。</li>
	<li><strong>子字符串</strong>&nbsp;是一个字符串中一段连续的字符序列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><code><span style=""><b>输入：</b></span>a</code> = "abc", <code>b</code> = "bca", <code>c</code> = "aaa"
<b>输出：</b>"aaabca"
<b>解释：</b>字符串 "aaabca" 包含所有三个字符串：a = ans[2...4] ，b = ans[3..5] ，c = ans[0..2] 。结果字符串的长度至少为 6 ，且"aaabca" 是字典序最小的一个。</pre>

<p><strong>示例 2：</strong></p>

<pre><code><span style=""><b>输入：</b></span>a</code> = "ab", <code>b</code> = "ba", <code>c</code> = "aba"
<b>输出：</b>"aba"
<strong>解释：</strong>字符串 "aba" 包含所有三个字符串：a = ans[0..1] ，b = ans[1..2] ，c = ans[0..2] 。由于 c 的长度为 3 ，结果字符串的长度至少为 3 。"aba" 是字典序最小的一个。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length, b.length, c.length &lt;= 100</code></li>
	<li><code>a</code>&nbsp;，<code>b</code>&nbsp;，<code>c</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 三个字符串长度均不超过 $100$，排列只有 $6$ 种，因而可以穷尽所有拼接顺序。答案须同时最短且字典序最小，包含关系与首尾重叠都会改变候选。若某一串已是另一串的子串，则不必再单独拼接；否则最优超串对应某一种排列下的依次合并。函数 $f$ 先处理包含，再从大到小检查后缀与前缀的重合，并按长度与字典序维护最优解。

我们枚举三个字符串的所有排列，然后对于每个排列，对三个字符串进行合并，找到最短的且字典序最小的字符串。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是三个字符串的长度的最大值。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Each string has length at most $100$, so all six concatenation orders can be tried. The answer must be shortest and then lexicographically smallest, so containment and overlap both matter. If one string already sits inside another, it need not be appended; otherwise an optimal superstring corresponds to some permutation merged in order. Function $f$ handles containment first, then searches the longest suffix–prefix overlap, and we keep the best string by length and order.

We enumerate all permutations of the three strings, and for each permutation, we merge the three strings to find the shortest string with the smallest lexicographical order.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the maximum length of the three strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 a, b, c"]) --> A["枚举三串的全部 6 种排列组合"]
    A --> B["编写合并函数 f(s, t)：若相互包含则直接返回长串"]
    B --> C["否则从 min(|s|, |t|) 向下枚举最长后缀与前缀重叠并拼接"]
    C --> D["按当前排列依次执行 f(f(x, y), z) 生成候选串"]
    D --> E["按长度更短或同长字典序更小更新最优解 ans"]
    E --> F{"是否枚举完 6 种排列?"}
    F -->|"否"| A
    F -->|"是"| Z(["返回最短字典序最小超串 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2800 Shortest String That Contains Three Strings.js](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @param {string} c
 * @return {string}
 */
function minimumString(a, b, c) {
    const f = (s, t)=>{
        if (s.includes(t)) {
            return s;
        }
        if (t.includes(s)) {
            return t;
        }
        const m = s.length;
        const n = t.length;
        for(let i = Math.min(m, n); i > 0; --i){
            if (s.slice(-i) === t.slice(0, i)) {
                return s + t.slice(i);
            }
        }
        return s + t;
    };
    const s = [
        a,
        b,
        c
    ];
    const perm = [
        [
            0,
            1,
            2
        ],
        [
            0,
            2,
            1
        ],
        [
            1,
            0,
            2
        ],
        [
            1,
            2,
            0
        ],
        [
            2,
            0,
            1
        ],
        [
            2,
            1,
            0
        ]
    ];
    let ans = '';
    for (const [i, j, k] of perm){
        const t = f(f(s[i], s[j]), s[k]);
        if (ans === '' || t.length < ans.length || t.length === ans.length && t < ans) {
            ans = t;
        }
    }
    return ans;
}
```

### Go

> 源码：[2800 Shortest String That Contains Three Strings.go](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/

func minimumString(a string, b string, c string) string {
	f := func(s, t string) string {
		if strings.Contains(s, t) {
			return s
		}
		if strings.Contains(t, s) {
			return t
		}
		m, n := len(s), len(t)
		for i := min(m, n); i > 0; i-- {
			if s[m-i:] == t[:i] {
				return s + t[i:]
			}
		}
		return s + t
	}
	s := [3]string{a, b, c}
	ans := ""
	for _, p := range [][]int{{0, 1, 2}, {0, 2, 1}, {1, 0, 2}, {1, 2, 0}, {2, 0, 1}, {2, 1, 0}} {
		i, j, k := p[0], p[1], p[2]
		t := f(f(s[i], s[j]), s[k])
		if ans == "" || len(t) < len(ans) || (len(t) == len(ans) && t < ans) {
			ans = t
		}
	}
	return ans
}
```

### Rust

> 源码：[2800 Shortest String That Contains Three Strings.rs](./2800%20Shortest%20String%20That%20Contains%20Three%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/

impl Solution {
    fn f(s1: String, s2: String) -> String {
        if s1.contains(&s2) {
            return s1;
        }
        if s2.contains(&s1) {
            return s2;
        }
        for i in 0..s1.len() {
            let s = &s1[i..];
            if s2.starts_with(s) {
                let n = s.len();
                return s1 + &s2[n..];
            }
        }
        s1 + s2.as_str()
    }

    pub fn minimum_string(a: String, b: String, c: String) -> String {
        let s = [&a, &b, &c];
        let perm = [
            [0, 1, 2],
            [0, 2, 1],
            [1, 0, 2],
            [1, 2, 0],
            [2, 0, 1],
            [2, 1, 0],
        ];
        let mut ans = String::new();
        for [i, j, k] in perm.iter() {
            let r = Self::f(Self::f(s[*i].clone(), s[*j].clone()), s[*k].clone());
            if ans == "" || r.len() < ans.len() || (r.len() == ans.len() && r < ans) {
                ans = r;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2800](https://leetcode.cn/problems/shortest-string-that-contains-three-strings/description/) · [LeetCode #2800](https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/)。
