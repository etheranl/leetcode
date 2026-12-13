# [2911. 得到 K 个半回文串的最少修改次数 (Minimum Changes to Make K Semi-palindromes)](https://leetcode.cn/problems/minimum-changes-to-make-k-semi-palindromes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-changes-to-make-k-semi-palindromes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/) | 源码：[JavaScript](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.js) · [Go](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.go) · [Rust](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code>，请将 <code>s</code> 划分为 <code>k</code> 个&nbsp;<strong><span data-keyword="substring-nonempty">非空子串</span></strong>&nbsp;，使得将每个子串变为&nbsp;<strong>半回文串</strong>&nbsp;所需的字符修改次数之和最小。</p>

<p>返回所需的<em><strong>&nbsp;最少</strong>&nbsp;字符修改次数</em>。</p>

<p><strong>半回文串&nbsp;</strong>是一类特殊的字符串：它可以按照某种重复模式拆分后，使每一组都成为&nbsp;<strong><span data-keyword="palindrome">回文串</span></strong>&nbsp;。判断一个字符串是否为半回文串的方法如下：</p>

<ol>
	<li>选择该字符串长度的一个正因数 <code>d</code>。其中，<code>d</code> 的取值范围是从 <code>1</code> 到严格小于字符串长度的所有正因数。对于长度为 <code>1</code> 的字符串，根据这一定义，它不存在合法的因数，因为唯一的因数就是其长度本身，而这是不允许的。</li>
	<li>对于给定的因数 <code>d</code>，将字符串按长度为 <code>d</code> 的重复模式分组。具体来说，第 1 组由位置 <code>1</code>、<code>1 + d</code>、<code>1 + 2d</code>、…… 上的字符组成；第 2 组由位置 <code>2</code>、<code>2 + d</code>、<code>2 + 2d</code>、…… 上的字符组成；以此类推。</li>
	<li>如果这些分组中的每一组都是回文串，则该字符串被视为半回文串。</li>
</ol>

<p>以字符串 <code>"abcabc"</code> 为例：</p>

<ul>
	<li><code>"abcabc"</code> 的长度为 <code>6</code>。合法的因数有 <code>1</code>、<code>2</code> 和 <code>3</code>。</li>
	<li>当 <code>d = 1</code> 时：整个字符串 <code>"abcabc"</code> 构成一组。它不是回文串。</li>
	<li>当 <code>d = 2</code> 时：
	<ul>
		<li>第 1 组（位置 <code>1, 3, 5</code>）：<code>"acb"</code></li>
		<li>第 2 组（位置 <code>2, 4, 6</code>）：<code>"bac"</code></li>
		<li>这两组都不是回文串。</li>
	</ul>
	</li>
	<li>当 <code>d = 3</code> 时：
	<ul>
		<li>第 1 组（位置 <code>1, 4</code>）：<code>"aa"</code></li>
		<li>第 2 组（位置 <code>2, 5</code>）：<code>"bb"</code></li>
		<li>第 3 组（位置 <code>3, 6</code>）：<code>"cc"</code></li>
		<li>所有分组都是回文串。因此，<code>"abcabc"</code> 是一个半回文串。</li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> s = "abcac", k = 2 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 1 </span></p>

<p><strong>解释：</strong> 将 <code>s</code> 划分为 <code>"ab"</code> 和 <code>"cac"</code>。<code>"cac"</code> 本身已经是半回文串。将 <code>"ab"</code> 改为 <code>"aa"</code> 后，它在 <code>d = 1</code> 时成为半回文串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> s = "abcdef", k = 2 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 2 </span></p>

<p><strong>解释：</strong> 将其划分为子串 <code>"abc"</code> 和 <code>"def"</code>。这两个子串各自都需要修改 1 个字符才能变成半回文串。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block" style="border-color: var(--border-tertiary); border-left-width: 2px; color: var(--text-secondary); font-size: .875rem; margin-bottom: 1rem; margin-top: 1rem; overflow: visible; padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> s = "aabbaa", k = 3 </span></p>

<p><strong>输出：</strong> <span class="example-io" style="font-family: Menlo,sans-serif; font-size: 0.85rem;"> 0 </span></p>

<p><strong>解释：</strong> 将其划分为子串 <code>"aa"</code>、<code>"bb"</code> 和 <code>"aa"</code>。它们都已经是半回文串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 200</code></li>
	<li><code>1 &lt;= k &lt;= s.length / 2</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 动态规划

> **思考**
>
> 把 $s$ 分成 $k$ 段半回文，修改次数最少。 $n \le 200$，可先对每个子串枚举因子 $d$，按半回文配对统计改写次数，得到代价 $g[i][j]$。
>
> 划分本身是经典的「切 $k$ 段」DP： $f[i][j]$ 表示前 $i$ 个字符切 $j$ 段的最小代价，枚举上一段右端 $h$ 转移。预处理 $O(n^3)$ 量级，加上划分后仍可接受。

先算每个子串变成半回文的代价，再用二维 $f[i][j]$ 划分成 $j$ 段。

## Solution Explanation (English)

### Solution 1: Precompute + DP

> **Thinking**
>
> Split $s$ into $k$ semi-palindromes with the fewest changes. $n \le 200$ lets us, for every substring, try each factor $d$ and count mismatched semi-palindrome pairs, storing the cost in $g[i][j]$.
>
> The partition is a standard $k$-cut DP: $f[i][j]$ is the min cost of the first $i$ characters in $j$ pieces, enumerating the previous cut $h$. The $O(n^3)$-class preprocessing plus the DP still fits.

Precompute semi-palindrome costs, then partition with a 2D DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与段数 k"]) --> A["枚举子串及其长度因子 d 预处理代价 g"]
    A --> B["初始化 DP 表 f[0][0]=0"]
    B --> C["枚举前 i 字符分 j 段的分割点 h"]
    C --> D["转移 f[i][j] = min(f[i][j], f[h][j-1]+g[h][i])"]
    D --> E{"状态转移全部完成?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最小修改次数 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2911 Minimum Changes to Make K Semi-palindromes.js](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function minimumChanges(s, k) {
    const n = s.length;
    const g = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: n + 1
        }, ()=>Infinity));
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>Infinity));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= n; ++j){
            const m = j - i + 1;
            for(let d = 1; d < m; ++d){
                if (m % d === 0) {
                    let cnt = 0;
                    for(let l = 0; l < m; ++l){
                        const r = ((m / d | 0) - 1 - (l / d | 0)) * d + l % d;
                        if (l >= r) {
                            break;
                        }
                        if (s[i - 1 + l] !== s[i - 1 + r]) {
                            ++cnt;
                        }
                    }
                    g[i][j] = Math.min(g[i][j], cnt);
                }
            }
        }
    }
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= k; ++j){
            for(let h = 0; h < i - 1; ++h){
                f[i][j] = Math.min(f[i][j], f[h][j - 1] + g[h + 1][i]);
            }
        }
    }
    return f[n][k];
}
```

### Go

> 源码：[2911 Minimum Changes to Make K Semi-palindromes.go](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.go)

```go
// @desc see:https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/

func minimumChanges(s string, k int) int {
	n := len(s)
	g := make([][]int, n+1)
	f := make([][]int, n+1)
	const inf int = 1 << 30
	for i := range g {
		g[i] = make([]int, n+1)
		f[i] = make([]int, k+1)
		for j := range g[i] {
			g[i][j] = inf
		}
		for j := range f[i] {
			f[i][j] = inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= n; i++ {
		for j := i; j <= n; j++ {
			m := j - i + 1
			for d := 1; d < m; d++ {
				if m%d == 0 {
					cnt := 0
					for l := 0; l < m; l++ {
						r := (m/d-1-l/d)*d + l%d
						if l >= r {
							break
						}
						if s[i-1+l] != s[i-1+r] {
							cnt++
						}
					}
					g[i][j] = min(g[i][j], cnt)
				}
			}
		}
	}
	for i := 1; i <= n; i++ {
		for j := 1; j <= k; j++ {
			for h := 0; h < i-1; h++ {
				f[i][j] = min(f[i][j], f[h][j-1]+g[h+1][i])
			}
		}
	}
	return f[n][k]
}
```

### Rust

> 源码：[2911 Minimum Changes to Make K Semi-palindromes.rs](./2911%20Minimum%20Changes%20to%20Make%20K%20Semi-palindromes.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/

impl Solution {
    pub fn minimum_changes(s: String, k: i32) -> i32 {
        const INF: i32 = 1 << 30;
        let s = s.as_bytes();
        let n = s.len();
        let k = k as usize;
        let mut g = vec![vec![INF; n + 1]; n + 1];
        for i in 1..=n {
            for j in i..=n {
                let m = j - i + 1;
                for d in 1..m {
                    if m % d == 0 {
                        let mut cnt = 0;
                        for l in 0..m {
                            let r = (m / d - 1 - l / d) * d + l % d;
                            if l >= r {
                                break;
                            }
                            if s[i - 1 + l] != s[i - 1 + r] {
                                cnt += 1;
                            }
                        }
                        g[i][j] = g[i][j].min(cnt);
                    }
                }
            }
        }
        let mut f = vec![vec![INF; k + 1]; n + 1];
        f[0][0] = 0;
        for i in 1..=n {
            for j in 1..=k {
                for h in 0..i.saturating_sub(1) {
                    f[i][j] = f[i][j].min(f[h][j - 1] + g[h + 1][i]);
                }
            }
        }
        f[n][k]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2911](https://leetcode.cn/problems/minimum-changes-to-make-k-semi-palindromes/description/) · [LeetCode #2911](https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/)。
