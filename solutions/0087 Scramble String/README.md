# [87. 扰乱字符串 (Scramble String)](https://leetcode.cn/problems/scramble-string/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/scramble-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/scramble-string/description/) | 源码：[JavaScript](./87%20Scramble%20String.js) · [Go](./87%20Scramble%20String.go) · [Rust](./87%20Scramble%20String.rs)

## 题目描述

使用下面描述的算法可以扰乱字符串 <code>s</code> 得到字符串 <code>t</code> ：
<ol>
	<li>如果字符串的长度为 1 ，算法停止</li>
	<li>如果字符串的长度 > 1 ，执行下述步骤：
	<ul>
		<li>在一个随机下标处将字符串分割成两个非空的子字符串。即，如果已知字符串 <code>s</code> ，则可以将其分成两个子字符串 <code>x</code> 和 <code>y</code> ，且满足 <code>s = x + y</code> 。</li>
		<li><strong>随机</strong> 决定是要「交换两个子字符串」还是要「保持这两个子字符串的顺序不变」。即，在执行这一步骤之后，<code>s</code> 可能是 <code>s = x + y</code> 或者 <code>s = y + x</code> 。</li>
		<li>在 <code>x</code> 和 <code>y</code> 这两个子字符串上继续从步骤 1 开始递归执行此算法。</li>
	</ul>
	</li>
</ol>

<p>给你两个 <strong>长度相等</strong> 的字符串 <code>s1</code><em> </em>和 <code>s2</code>，判断 <code>s2</code><em> </em>是否是 <code>s1</code><em> </em>的扰乱字符串。如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s1 = "great", s2 = "rgeat"
<strong>输出：</strong>true
<strong>解释：</strong>s1 上可能发生的一种情形是：
"great" --> "gr/eat" // 在一个随机下标处分割得到两个子字符串
"gr/eat" --> "gr/eat" // 随机决定：「保持这两个子字符串的顺序不变」
"gr/eat" --> "g/r / e/at" // 在子字符串上递归执行此算法。两个子字符串分别在随机下标处进行一轮分割
"g/r / e/at" --> "r/g / e/at" // 随机决定：第一组「交换两个子字符串」，第二组「保持这两个子字符串的顺序不变」
"r/g / e/at" --> "r/g / e/ a/t" // 继续递归执行此算法，将 "at" 分割得到 "a/t"
"r/g / e/ a/t" --> "r/g / e/ a/t" // 随机决定：「保持这两个子字符串的顺序不变」
算法终止，结果字符串和 s2 相同，都是 "rgeat"
这是一种能够扰乱 s1 得到 s2 的情形，可以认为 s2 是 s1 的扰乱字符串，返回 true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s1 = "abcde", s2 = "caebd"
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s1 = "a", s2 = "a"
<strong>输出：</strong>true
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s1.length == s2.length</code></li>
	<li><code>1 <= s1.length <= 30</code></li>
	<li><code>s1</code> 和 <code>s2</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 按定义递归：枚举分割点，尝试交换或不交换后再递归两边，语义正确。同一对子串却会被反复询问。 $n \le 30$，若不记忆化，搜索树规模过大。
>
> 子问题重叠，状态只取决于「 $s_1$ 从 $i$ 起长 $k$ 的段，能否扰成 $s_2$ 从 $j$ 起长 $k$ 的段」。扰乱对应某次切分后选择交换或不交换：枚举切分长度 $h$，要么两段各自对应，要么交叉对应。
>
> 将 $\textit{dfs}(i, j, k)$ 记忆化后，状态数为 $O(n^3)$，每层再枚举切分 $O(n)$，总时间 $O(n^4)$。

我们设计一个函数 $\textit{dfs}(i, j, k)$，表示字符串 $s_1$ 从 $i$ 开始长度为 $k$ 的子串是否能变换为字符串 $s_2$ 从 $j$ 开始长度为 $k$ 的子串。如果能变换，返回 `true`，否则返回 `false`。那么答案就是 $\textit{dfs}(0, 0, n)$，其中 $n$ 是字符串的长度。

函数 $\textit{dfs}(i, j, k)$ 的计算方式如下：

- 如果 $k=1$，那么只需要判断 $s_1[i]$ 和 $s_2[j]$ 是否相等，如果相等返回 `true`，否则返回 `false`；
- 如果 $k \gt 1$，我们枚举分割部分的长度 $h$，那么有两种情况：如果不交换分割的两个子字符串，那么就是 $\textit{dfs}(i, j, h) \land \textit{dfs}(i+h, j+h, k-h)$；如果交换了分割的两个子字符串，那么就是 $\textit{dfs}(i, j+k-h, h) \land \textit{dfs}(i+h, j, k-h)$。如果两种情况中有一种情况成立，那么就说明 $\textit{dfs}(i, j, k)$ 成立，返回 `true`，否则返回 `false`。

最后，我们返回 $\textit{dfs}(0, 0, n)$。

为了避免重复计算，我们可以使用记忆化搜索的方式。

时间复杂度 $O(n^4)$，空间复杂度 $O(n^3)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> The first idea is recurse on the definition: try every split, swap or not, recurse on both sides. Correct, but the same substring pair is asked many times. $n \le 30$ explodes without memo.
>
> The bottleneck is overlapping subproblems. The state is only “can $s_1[i:i+k]$ scramble into $s_2[j:j+k]$.”
>
> A scramble only chooses to swap or not after a cut. Enumerate cut length $h$: either the two pieces line up, or they cross. Cache $\textit{dfs}(i, j, k)$: $O(n^3)$ states, $O(n)$ cuts each, $O(n^4)$ total.

We design a function $\textit{dfs}(i, j, k)$, which means whether the substring starting from $i$ with length $k$ in $s_1$ can be converted into the substring starting from $j$ with length $k$ in $s_2$. If it can be converted, return `true`, otherwise return `false`. The answer is $\textit{dfs}(0, 0, n)$, where $n$ is the length of the string.

The calculation method of function $\textit{dfs}(i, j, k)$ is as follows:

- If $k=1$, then we only need to judge whether $s_1[i]$ and $s_2[j]$ are equal. If they are equal, return `true`, otherwise return `false`;
- If $k \gt 1$, we enumerate the length of the split part $h$, then there are two cases: if the two substrings of the split are not swapped, then it is $\textit{dfs}(i, j, h) \land \textit{dfs}(i+h, j+h, k-h)$; if the two substrings of the split are swapped, then it is $\textit{dfs}(i, j+k-h, h) \land \textit{dfs}(i+h, j, k-h)$. If one of the two cases is true, then $\textit{dfs}(i, j, k)$ is true, return `true`, otherwise return `false`.

Finally, we return $\textit{dfs}(0, 0, n)$.

In order to avoid repeated calculation, we can use memory search.

The time complexity is $O(n^4)$, and the space complexity is $O(n^3)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s1 与 s2"]) --> A["查记忆化表 memo 并先校验长度与字符频次"]
    A --> B{"s1 等于 s2 或字符频次不等?"}
    B -->|"相等"| C["记录并返回 true"]
    B -->|"频次不等"| D["记录并返回 false"]
    B -->|"需继续判断"| E["枚举分割点 k 试直连与交叉两种递归"]
    E --> F["任一分割合法则记 true 否则记 false"]
    F --> Z(["返回判定结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[87 Scramble String.js](./87%20Scramble%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/scramble-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function (s1, s2) {
  const memo = new Map();
  const solve = (a, b) => {
    if (a === b) return true;
    const key = a + '|' + b;
    if (memo.has(key)) return memo.get(key);
    const count = new Array(26).fill(0);
    for (let i = 0; i < a.length; i++) {
      count[a.charCodeAt(i) - 97]++;
      count[b.charCodeAt(i) - 97]--;
    }
    let result = false;
    if (count.every((c) => c === 0)) {
      for (let i = 1; i < a.length && !result; i++) {
        result = (solve(a.slice(0, i), b.slice(0, i)) && solve(a.slice(i), b.slice(i))) ||
          (solve(a.slice(0, i), b.slice(b.length - i)) && solve(a.slice(i), b.slice(0, b.length - i)));
      }
    }
    memo.set(key, result);
    return result;
  };
  return solve(s1, s2);
};
```

### Go

> 源码：[87 Scramble String.go](./87%20Scramble%20String.go)

```go
// @desc see:https://leetcode.com/problems/scramble-string/description/

func isScramble(s1 string, s2 string) bool {
	n := len(s1)
	f := make([][][]int, n)
	for i := range f {
		f[i] = make([][]int, n)
		for j := range f[i] {
			f[i][j] = make([]int, n+1)
		}
	}
	var dfs func(i, j, k int) bool
	dfs = func(i, j, k int) bool {
		if k == 1 {
			return s1[i] == s2[j]
		}
		if f[i][j][k] != 0 {
			return f[i][j][k] == 1
		}
		f[i][j][k] = 2
		for h := 1; h < k; h++ {
			if (dfs(i, j, h) && dfs(i+h, j+h, k-h)) || (dfs(i+h, j, k-h) && dfs(i, j+k-h, h)) {
				f[i][j][k] = 1
				return true
			}
		}
		return false
	}
	return dfs(0, 0, n)
}
```

### Rust

> 源码：[87 Scramble String.rs](./87%20Scramble%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/scramble-string/description/

impl Solution {
    pub fn is_scramble(s1: String, s2: String) -> bool {
        let s1 = s1.into_bytes();
        let s2 = s2.into_bytes();
        let n = s1.len();
        let n_squared = n * n;
        let mut cache = vec![false; n_squared * n];
        let index = move |length, i, j| n_squared * (length - 1) + n * i + j;

        for i in 0..n {
            for j in 0..n {
                cache[n * i + j] = s1[i] == s2[j];
            }
        }

        for length in 2..=n {
            for i in 0..=n - length {
                for j in 0..=n - length {
                    cache[index(length, i, j)] = (1..length).any(|k| {
                        (cache[index(k, i, j)] && cache[index(length - k, i + k, j + k)])
                            || (cache[index(k, i, j + (length - k))] && cache[index(length - k, i + k, j)])
                    });
                }
            }
        }

        cache[index(n, 0, 0)]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #87](https://leetcode.cn/problems/scramble-string/description/) · [LeetCode #87](https://leetcode.com/problems/scramble-string/description/)。
