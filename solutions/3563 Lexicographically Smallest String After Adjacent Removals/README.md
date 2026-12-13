# [3563. 移除相邻字符后字典序最小的字符串 (Lexicographically Smallest String After Adjacent Removals)](https://leetcode.cn/problems/lexicographically-smallest-string-after-adjacent-removals/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-adjacent-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/) | 源码：[JavaScript](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.js) · [Go](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.go) · [Rust](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>你可以进行以下操作任意次（包括零次）：</p>

<ul>
	<li>移除字符串中&nbsp;<strong>任意&nbsp;</strong>一对&nbsp;<strong>相邻&nbsp;</strong>字符，这两个字符在字母表中是&nbsp;<strong>连续&nbsp;</strong>的，无论顺序如何（例如，<code>'a'</code> 和 <code>'b'</code>，或者 <code>'b'</code> 和 <code>'a'</code>）。</li>
	<li>将剩余字符左移以填补空隙。</li>
</ul>

<p>返回经过最优操作后可以获得的&nbsp;<strong>字典序最小&nbsp;</strong>的字符串。</p>

<p>当且仅当在第一个不同的位置上，字符串&nbsp;<code>a</code> 的字母在字母表中出现的位置早于字符串&nbsp;<code>b</code>&nbsp;的字母，则认为字符串 <code>a</code> 的&nbsp;<strong>字典序小于&nbsp;</strong>字符串 <code>b</code>，。<br />
如果 <code>min(a.length, b.length)</code> 个字符都相同，则较短的字符串字典序更小。</p>

<p><strong>注意：</strong>字母表被视为循环的，因此 <code>'a'</code> 和 <code>'z'</code> 也视为连续。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">"a"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从字符串中移除 <code>"bc"</code>，剩下 <code>"a"</code>。</li>
	<li>无法进行更多操作。因此，经过所有可能的移除后，字典序最小的字符串是 <code>"a"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "bcda"</span></p>

<p><strong>输出：</strong> <span class="example-io">""</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从字符串中移除 <code>"cd"</code>，剩下 <code>"ba"</code>。</li>
	<li>从字符串中移除 <code>"ba"</code>，剩下 <code>""</code>。</li>
	<li>无法进行更多操作。因此，经过所有可能的移除后，字典序最小的字符串是 <code>""</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "zdce"</span></p>

<p><strong>输出：</strong> <span class="example-io">"zdce"</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从字符串中移除 <code>"dc"</code>，剩下 <code>"ze"</code>。</li>
	<li>无法对 <code>"ze"</code> 进行更多操作。</li>
	<li>然而，由于 <code>"zdce"</code> 的字典序小于 <code>"ze"</code>。因此，经过所有可能的移除后，字典序最小的字符串是 <code>"zdce"</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 250</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 相邻连续字母可删，且要字典序最小的最终串，而非任意消完。 $n \le 250$，可对区间做 DP 判断一段能否删空，再据此构造最小串。
>
> 令 $g[i][j]$ 表示 $s[i..j]$ 能否被删光；转移枚举与 $s[i]$ 配对的位置。再令 $f[i]$ 为 $s[i..]$ 能得到的最小串：要么保留 $s[i]$ 接 $f[i+1]$，要么若某 $[i,k]$ 可删则跳到 $f[k+1]$。两者取字典序较小者。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Adjacent consecutive letters may be removed, and we want the lexicographically smallest survivor, not an arbitrary one. $n \le 250$ allows an interval DP that tests whether a segment can vanish, then a reconstruction of the smallest string.
>
> $g[i][j]$ is whether $s[i..j]$ can be deleted, by pairing $s[i]$ with a later match. $f[i]$ is the smallest string from $s[i..]$: keep $s[i]$ plus $f[i+1]$, or skip a fully deletable $[i,k]$ to $f[k+1]$, and take the lexicographic minimum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["区间 DP 预处理 canEmpty[i][j] 能否删空"]
    A --> B["倒序计算后缀最小串 f[i]"]
    B --> C["候选一：保留 s[i] 并拼接 f[i + 1]"]
    C --> D["候选二：若 canEmpty[i][k] 为真则跳至 f[k + 1]"]
    D --> E["比较所有候选串取字典序最小者"]
    E --> Z(["返回最小最终字符串 f[0]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3563 Lexicographically Smallest String After Adjacent Removals.js](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var lexicographicallySmallestString = function(s) {
  const n = s.length;
  const codes = new Int32Array(n);
  for (let i = 0; i < n; i++) codes[i] = s.charCodeAt(i);

  const canEmpty = Array.from({ length: n }, () => new Uint8Array(n));
  for (let len = 2; len <= n; len += 2) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      const diff = Math.abs(codes[i] - codes[j]);
      if ((diff === 1 || diff === 25) && (j === i + 1 || canEmpty[i + 1][j - 1])) {
        canEmpty[i][j] = 1;
        continue;
      }
      for (let k = i + 1; k < j; k += 2) {
        if (canEmpty[i][k] && canEmpty[k + 1][j]) {
          canEmpty[i][j] = 1;
          break;
        }
      }
    }
  }

  const dp = new Array(n + 1).fill('');
  for (let i = n - 1; i >= 0; i--) {
    let best = s[i] + dp[i + 1];
    for (let j = i + 1; j < n; j += 2) {
      if (canEmpty[i][j] && dp[j + 1] < best) {
        best = dp[j + 1];
      }
    }
    dp[i] = best;
  }
  return dp[0];
};
```

### Go

> 源码：[3563 Lexicographically Smallest String After Adjacent Removals.go](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/

func isConsecutive(x, y byte) bool {
	d := abs(int(x) - int(y))
	return d == 1 || d == 25
}

func lexicographicallySmallestString(s string) (ans string) {
	n := len(s)
	canBeEmpty := make([][]bool, n)
	for i := range canBeEmpty {
		canBeEmpty[i] = make([]bool, n)
	}
	for i := n - 2; i >= 0; i-- {
		canBeEmpty[i+1][i] = true // 空串
		for j := i + 1; j < n; j += 2 {
			// 性质 2
			if isConsecutive(s[i], s[j]) && canBeEmpty[i+1][j-1] {
				canBeEmpty[i][j] = true
				continue
			}
			// 性质 3
			for k := i + 1; k < j-1; k += 2 {
				if canBeEmpty[i][k] && canBeEmpty[k+1][j] {
					canBeEmpty[i][j] = true
					break
				}
			}
		}
	}

	f := make([]string, n+1)
	for i := n - 1; i >= 0; i-- {
		// 包含 s[i]
		res := string(s[i]) + f[i+1]
		// 不包含 s[i]，但 s[i] 不能单独消除，必须和其他字符一起消除
		for j := i + 1; j < n; j += 2 {
			if canBeEmpty[i][j] { // 消除 s[i] 到 s[j]
				res = min(res, f[j+1])
			}
		}
		f[i] = res
	}
	return f[0]
}

func abs(x int) int { if x < 0 { return -x }; return x }

func lexicographicallySmallestString1(s string) string {
	n := len(s)
	memoEmpty := make([][]int8, n)
	for i := range memoEmpty {
		memoEmpty[i] = make([]int8, n)
		for j := range memoEmpty[i] {
			memoEmpty[i][j] = -1
		}
	}

	var canBeEmpty func(int, int) int8
	canBeEmpty = func(i, j int) (res int8) {
		if i > j { // 空串
			return 1
		}
		p := &memoEmpty[i][j]
		if *p != -1 {
			return *p
		}
		defer func() { *p = res }()

		// 性质 2
		if isConsecutive(s[i], s[j]) && canBeEmpty(i+1, j-1) > 0 {
			return 1
		}
		// 性质 3
		for k := i + 1; k < j; k += 2 {
			if canBeEmpty(i, k) > 0 && canBeEmpty(k+1, j) > 0 {
				return 1
			}
		}
		return 0
	}

	memoDfs := make([]string, n)
	for i := range memoDfs {
		memoDfs[i] = "?"
	}
	var dfs func(int) string
	dfs = func(i int) string {
		if i == n {
			return ""
		}
		p := &memoDfs[i]
		if *p != "?" {
			return *p
		}

		// 包含 s[i]
		res := string(s[i]) + dfs(i+1)
		// 不包含 s[i]，但 s[i] 不能单独消除，必须和其他字符一起消除
		for j := i + 1; j < n; j += 2 {
			if canBeEmpty(i, j) > 0 { // 消除 s[i] 到 s[j]
				res = min(res, dfs(j+1))
			}
		}
		*p = res
		return res
	}

	return dfs(0)
}
```

### Rust

> 源码：[3563 Lexicographically Smallest String After Adjacent Removals.rs](./3563%20Lexicographically%20Smallest%20String%20After%20Adjacent%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/

impl Solution {
    pub fn lexicographically_smallest_string(s: String) -> String {
        fn is_consecutive(x: u8, y: u8) -> bool {
            let d = x.abs_diff(y);
            d == 1 || d == 25
        }

        let b = s.as_bytes();
        let n = b.len();
        let mut can_be_empty = vec![vec![false; n]; n + 1];

        for i in (0..n.saturating_sub(1)).rev() {
            can_be_empty[i + 1][i] = true;
            for j in (i + 1..n).step_by(2) {
                if is_consecutive(b[i], b[j]) && can_be_empty[i + 1][j - 1] {
                    can_be_empty[i][j] = true;
                    continue;
                }
                let mut k = i + 1;
                while k + 1 < j {
                    if can_be_empty[i][k] && can_be_empty[k + 1][j] {
                        can_be_empty[i][j] = true;
                        break;
                    }
                    k += 2;
                }
            }
        }

        let mut f = vec![String::new(); n + 1];
        for i in (0..n).rev() {
            let mut res = String::with_capacity(1 + f[i + 1].len());
            res.push(b[i] as char);
            res.push_str(&f[i + 1]);
            for j in (i + 1..n).step_by(2) {
                if can_be_empty[i][j] && f[j + 1] < res {
                    res = f[j + 1].clone();
                }
            }
            f[i] = res;
        }

        f.swap_remove(0)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3563](https://leetcode.cn/problems/lexicographically-smallest-string-after-adjacent-removals/description/) · [LeetCode #3563](https://leetcode.com/problems/lexicographically-smallest-string-after-adjacent-removals/description/)。
