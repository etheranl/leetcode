# [301. 删除无效的括号 (Remove Invalid Parentheses)](https://leetcode.cn/problems/remove-invalid-parentheses/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-invalid-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-invalid-parentheses/description/) | 源码：[JavaScript](./301%20Remove%20Invalid%20Parentheses.js) · [Go](./301%20Remove%20Invalid%20Parentheses.go) · [Rust](./301%20Remove%20Invalid%20Parentheses.rs)

## 题目描述

<p>给你一个由若干括号和字母组成的字符串 <code>s</code> ，删除最小数量的无效括号，使得输入的字符串有效。</p>

<p>返回所有可能的结果。答案可以按 <strong>任意顺序</strong> 返回。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "()())()"
<strong>输出：</strong>["(())()","()()()"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "(a)())()"
<strong>输出：</strong>["(a())()","(a)()()"]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = ")("
<strong>输出：</strong>[""]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 25</code></li>
	<li><code>s</code> 由小写英文字母以及括号 <code>'('</code> 和 <code>')'</code> 组成</li>
	<li><code>s</code> 中至多含 <code>20</code> 个括号</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 剪枝

> **思考**
>
> 合法串须删除最少括号且枚举全部最优结果。若对每个括号独立选择删或不删，长度为 $n$ 时分支过多，且多数路径删除次数并不最小。
>
> 先扫描得到必须删除的左、右括号下界 $l$、 $r$。搜索时维护剩余删除额度与当前左右括号计数：剩余字符不足以删完、或右括号已多于左括号，则剪枝。每个位置优先尝试删除（额度允许时），再选择保留，并用集合去重。因此只展开删除次数恰好为最小的路径。

我们首先处理得到字符串 $s$ 待删除的左、右括号的最小数量，分别记为 $l$ 和 $r$。

然后我们设计一个递归函数 `dfs(i, l, r, lcnt, rcnt, t)`，其中：

- `i` 表示当前处理到字符串 $s$ 的第 $i$ 个字符；
- `l` 和 `r` 分别表示剩余待删除的左、右括号的数量；
- `t` 表示当前得到的字符串；
- `lcnt` 和 `rcnt` 分别表示当前得到的字符串中左、右括号的数量。

递归函数的逻辑如下：

- 如果 `i` 等于字符串 $s$ 的长度，且 `l` 和 `r` 都等于 $0$，则将 `t` 加入答案数组中；
- 如果剩余的待处理字符数 $n-i$ 小于剩余待删除的左右括号数量 $l+r$，或者当前得到的字符串中的左括号数量小于右括号数量，直接返回；
- 如果当前字符是左括号，我们可以选择删除或者保留，如果删除，需要满足 $l \gt 0$，然后递归调用 `dfs(i+1, l-1, r, lcnt, rcnt, t)`；
- 如果当前字符是右括号，我们可以选择删除或者保留，如果删除，需要满足 $r \gt 0$，然后递归调用 `dfs(i+1, l, r-1, lcnt, rcnt, t)`；
- 如果选择保留当前字符，我们需要判断当前字符是左括号、右括号还是字母。如果是左括号，我们需要更新 `lcnt`，如果是右括号，我们需要更新 `rcnt`，然后递归调用 `dfs(i+1, l, r, lcnt, rcnt, t+s[i])`。

我们调用 `dfs(0, l, r, 0, 0, "")`，搜索所有可能的字符串。

最后返回去重后的答案数组即可。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。长度为 $n$ 的字符串有 $2^n$ 种可能的删除方式，每种删除方式需要 $O(n)$ 的时间复制字符串。因此总时间复杂度为 $O(n 2^n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must delete as few parentheses as possible and list every optimal string. Choosing delete-or-keep at each parenthesis branches too widely, and most paths are not minimal.
>
> A scan first yields lower bounds $l$ and $r$ on deletions. The search tracks remaining quotas and the current left/right counts; prune when leftover characters cannot finish the deletions or a prefix has more right parentheses than left. Try deleting (if quota remains) then keeping, and deduplicate with a set. Only paths that delete exactly the minimum survive.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s"]) --> A["预扫描统计最少需删左括号 l 与右括号 r"]
    A --> B["DFS(idx, built, open, l, r) 搜索"]
    B --> C{"open 小于 0 或剩余字符不足 l+r?"}
    C -->|"是"| D(["剪枝返回"])
    C -->|"否"| E{"到达末尾且 l=0, r=0, open=0?"}
    E -->|"是"| F["将合法串加入去重集合 result"]
    E -->|"否"| G["分支: 额度允许时删除当前括号, 或保留并更新 open"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[301 Remove Invalid Parentheses.js](./301%20Remove%20Invalid%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-invalid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string[]}
 */
var removeInvalidParentheses = function (s) {
  let removeL = 0, removeR = 0;
  for (const ch of s) {
    if (ch === '(') removeL++;
    else if (ch === ')') {
      if (removeL > 0) removeL--; else removeR++;
    }
  }
  const result = new Set();
  const dfs = (index, built, open, l, r) => {
    if (index === s.length) {
      if (open === 0 && l === 0 && r === 0) result.add(built);
      return;
    }
    const ch = s[index];
    if (ch === '(') {
      if (l > 0) dfs(index + 1, built, open, l - 1, r);
      dfs(index + 1, built + ch, open + 1, l, r);
    } else if (ch === ')') {
      if (r > 0) dfs(index + 1, built, open, l, r - 1);
      if (open > 0) dfs(index + 1, built + ch, open - 1, l, r);
    } else dfs(index + 1, built + ch, open, l, r);
  };
  dfs(0, '', 0, removeL, removeR);
  return [...result];
};
```

### Go

> 源码：[301 Remove Invalid Parentheses.go](./301%20Remove%20Invalid%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/remove-invalid-parentheses/description/

func removeInvalidParentheses(s string) []string {
	vis := map[string]bool{}
	l, r, n := 0, 0, len(s)
	for _, c := range s {
		if c == '(' {
			l++
		} else if c == ')' {
			if l > 0 {
				l--
			} else {
				r++
			}
		}
	}
	var dfs func(i, l, r, lcnt, rcnt int, t string)
	dfs = func(i, l, r, lcnt, rcnt int, t string) {
		if i == n {
			if l == 0 && r == 0 {
				vis[t] = true
			}
			return
		}
		if n-i < l+r || lcnt < rcnt {
			return
		}
		if s[i] == '(' && l > 0 {
			dfs(i+1, l-1, r, lcnt, rcnt, t)
		}
		if s[i] == ')' && r > 0 {
			dfs(i+1, l, r-1, lcnt, rcnt, t)
		}
		x, y := 0, 0
		if s[i] == '(' {
			x = 1
		} else if s[i] == ')' {
			y = 1
		}
		dfs(i+1, l, r, lcnt+x, rcnt+y, t+string(s[i]))
	}
	dfs(0, l, r, 0, 0, "")
	ans := make([]string, 0, len(vis))
	for v := range vis {
		ans = append(ans, v)
	}
	return ans
}
```

### Rust

> 源码：[301 Remove Invalid Parentheses.rs](./301%20Remove%20Invalid%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-invalid-parentheses/description/

use std::collections::HashSet;

impl Solution {
    pub fn remove_invalid_parentheses(s: String) -> Vec<String> {
        let s = s.into_bytes();
        let mut l = 0;
        let mut r = 0;
        for &c in &s {
            if c == b'(' {
                l += 1;
            } else if c == b')' {
                if l > 0 {
                    l -= 1;
                } else {
                    r += 1;
                }
            }
        }
        let mut ans = HashSet::new();

        fn dfs(
            s: &[u8],
            i: usize,
            l: usize,
            r: usize,
            lcnt: usize,
            rcnt: usize,
            t: &mut Vec<u8>,
            ans: &mut HashSet<String>,
        ) {
            let n = s.len();
            if i == n {
                if l == 0 && r == 0 {
                    ans.insert(String::from_utf8(t.clone()).unwrap());
                }
                return;
            }
            if n - i < l + r || lcnt < rcnt {
                return;
            }
            let c = s[i];
            if c == b'(' && l > 0 {
                dfs(s, i + 1, l - 1, r, lcnt, rcnt, t, ans);
            }
            if c == b')' && r > 0 {
                dfs(s, i + 1, l, r - 1, lcnt, rcnt, t, ans);
            }
            let x = if c == b'(' { 1 } else { 0 };
            let y = if c == b')' { 1 } else { 0 };
            t.push(c);
            dfs(s, i + 1, l, r, lcnt + x, rcnt + y, t, ans);
            t.pop();
        }

        dfs(&s, 0, l, r, 0, 0, &mut Vec::new(), &mut ans);
        ans.into_iter().collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #301](https://leetcode.cn/problems/remove-invalid-parentheses/description/) · [LeetCode #301](https://leetcode.com/problems/remove-invalid-parentheses/description/)。
