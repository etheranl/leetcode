# [131. 分割回文串 (Palindrome Partitioning)](https://leetcode.cn/problems/palindrome-partitioning/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/palindrome-partitioning/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindrome-partitioning/description/) | 源码：[JavaScript](./131%20Palindrome%20Partitioning.js) · [Go](./131%20Palindrome%20Partitioning.go) · [Rust](./131%20Palindrome%20Partitioning.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>，请你将<em> </em><code>s</code><em> </em>分割成一些 <span data-keyword="substring-nonempty">子串</span>，使每个子串都是 <strong><span data-keyword="palindrome-string">回文串</span></strong> 。返回 <code>s</code> 所有可能的分割方案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aab"
<strong>输出：</strong>[["a","a","b"],["aa","b"]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "a"
<strong>输出：</strong>[["a"]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 16</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + DFS(回溯)

> **思考**
>
> 要列出把 $s$ 切成回文子串的全部方案。 $n\le 16$，分割方案至多 $2^{n-1}$ 种，回溯可以接受。每次切一刀再判断回文会重复扫描同一区间。
>
> 先用 DP 预处理 $f[i][j]$ 表示 $s[i..j]$ 是否回文，再从左到右枚举下一个切点：只有 $f[i][j]$ 为真才进入下一层。

我们可以使用动态规划，预处理出字符串中的任意子串是否为回文串，即 $f[i][j]$ 表示子串 $s[i..j]$ 是否为回文串。

接下来，我们设计一个函数 $\textit{dfs}(i)$，表示从字符串的第 $i$ 个字符开始，分割成若干回文串，当前分割方案为 $t$。

如果 $i=|s|$，说明已经分割完成，我们将 $t$ 放入答案数组中，然后返回。

否则，我们可以从 $i$ 开始，从小到大依次枚举结束位置 $j$，如果 $s[i..j]$ 是回文串，那么就把 $s[i..j]$ 加入到 $t$ 中，然后继续递归 $\textit{dfs}(j+1)$，回溯的时候要弹出 $s[i..j]$。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Preprocessing + DFS (Backtracking)

> **Thinking**
>
> List every way to cut $s$ into palindromic pieces. $n\le 16$, so at most $2^{n-1}$ partitions; backtracking is fine. Checking palindromes at each cut rescans the same spans.
>
> Precompute $f[i][j]$ whether $s[i..j]$ is a palindrome, then try the next cut only when $f[i][j]$ is true.

We can use dynamic programming to preprocess whether any substring in the string is a palindrome, i.e., $f[i][j]$ indicates whether the substring $s[i..j]$ is a palindrome.

Next, we design a function $\textit{dfs}(i)$, which represents starting from the $i$-th character of the string and partitioning it into several palindromic substrings, with the current partition scheme being $t$.

If $i = |s|$, it means the partitioning is complete, and we add $t$ to the answer array and then return.

Otherwise, we can start from $i$ and enumerate the end position $j$ from small to large. If $s[i..j]$ is a palindrome, we add $s[i..j]$ to $t$, then continue to recursively call $\textit{dfs}(j+1)$. When backtracking, we need to pop $s[i..j]$.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n^2)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["DP 预处理二维回文表 pal[i][j]"]
    A --> B["调用回溯 dfs(start=0, path)"]
    B --> C{"start 到达 s 末尾?"}
    C -->|"是"| D["拷贝 path 存入结果集并返回"]
    C -->|"否"| E["枚举切点 end 若 pal[start][end] 为真"]
    E --> F["截取回文子串入栈并递归 dfs(end+1)"]
    F --> G["回溯弹出子串继续枚举"]
    G --> Z(["返回全部分割方案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[131 Palindrome Partitioning.js](./131%20Palindrome%20Partitioning.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindrome-partitioning/description/
 */

/**
 * @param {string} s
 * @return {string[][]}
 */
var partition = function (s) {
  const n = s.length;
  const pal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
  }
  const result = [], path = [];
  const dfs = (start) => {
    if (start === n) {
      result.push(path.slice());
      return;
    }
    for (let end = start; end < n; end++) {
      if (!pal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      dfs(end + 1);
      path.pop();
    }
  };
  dfs(0);
  return result;
};
```

### Go

> 源码：[131 Palindrome Partitioning.go](./131%20Palindrome%20Partitioning.go)

```go
// @desc see:https://leetcode.com/problems/palindrome-partitioning/description/

func partition(s string) (ans [][]string) {
	n := len(s)
	f := make([][]bool, n)
	for i := range f {
		f[i] = make([]bool, n)
		for j := range f[i] {
			f[i][j] = true
		}
	}
	for i := n - 1; i >= 0; i-- {
		for j := i + 1; j < n; j++ {
			f[i][j] = s[i] == s[j] && f[i+1][j-1]
		}
	}
	t := []string{}
	var dfs func(int)
	dfs = func(i int) {
		if i == n {
			ans = append(ans, append([]string(nil), t...))
			return
		}
		for j := i; j < n; j++ {
			if f[i][j] {
				t = append(t, s[i:j+1])
				dfs(j + 1)
				t = t[:len(t)-1]
			}
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[131 Palindrome Partitioning.rs](./131%20Palindrome%20Partitioning.rs)

```rust
// @desc see:https://leetcode.com/problems/palindrome-partitioning/description/

use std::collections::HashMap;

impl Solution {
    fn partition_helper(
        data: &[u8],
        palindromes: &HashMap<usize, Vec<usize>>,
        i: usize,
        base: &mut Vec<String>,
        result: &mut Vec<Vec<String>>,
    ) {
        if let Some(nexts) = palindromes.get(&i) {
            for &next in nexts {
                base.push(String::from_utf8(data[i..next].to_vec()).unwrap());

                Self::partition_helper(data, palindromes, next, base, result);

                base.pop();
            }
        } else {
            result.push(base.clone());
        }
    }

    pub fn partition(s: String) -> Vec<Vec<String>> {
        let s = s.into_bytes();
        let mut palindromes = (0..s.len()).map(|i| (i, vec![i + 1])).collect::<HashMap<_, _>>();

        for i in 1..s.len() {
            let (left, right) = s.split_at(i);

            for (j, _) in left
                .iter()
                .rev()
                .zip(right)
                .take_while(|(lhs, rhs)| lhs == rhs)
                .enumerate()
            {
                palindromes.get_mut(&(i - 1 - j)).unwrap().push(i + 1 + j);
            }

            for (j, _) in left
                .iter()
                .rev()
                .zip(&right[1..])
                .take_while(|(lhs, rhs)| lhs == rhs)
                .enumerate()
            {
                palindromes.get_mut(&(i - 1 - j)).unwrap().push(i + 2 + j);
            }
        }

        let mut result = Vec::new();

        Self::partition_helper(&s, &palindromes, 0, &mut Vec::new(), &mut result);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #131](https://leetcode.cn/problems/palindrome-partitioning/description/) · [LeetCode #131](https://leetcode.com/problems/palindrome-partitioning/description/)。
