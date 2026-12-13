# [3981. 统计从两个字符串形成目标字符串的不同方案数 (Count Distinct Ways to Form Target from Two Strings)](https://leetcode.cn/problems/count-distinct-ways-to-form-target-from-two-strings/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-distinct-ways-to-form-target-from-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/) | 源码：[JavaScript](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.js) · [Go](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.go) · [Rust](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.rs)

## 题目描述

<p>给你三个字符串 <code>word1</code>、<code>word2</code> 和 <code>target</code>。</p>

<p>你的任务是计算从 <code>word1</code> 和 <code>word2</code> 中选择字符以形成 <code>target</code> 的方案数，需满足以下条件：</p>

<ul>
	<li>对于 <code>target</code> 中的每个字符，从 <code>word1</code> 或 <code>word2</code> 中选择一个匹配的字符。</li>
	<li>从 <code>word1</code> 中选择的下标必须是&nbsp;<strong>严格&nbsp;</strong>递增的。</li>
	<li>从 <code>word2</code> 中选择的下标必须是&nbsp;<strong>严格&nbsp;</strong>递增的。</li>
	<li>必须从 <code>word1</code> 和 <code>word2</code> <strong>两者&nbsp;</strong>中&nbsp;<strong>至少&nbsp;</strong>各选择一个字符。</li>
</ul>

<p>如果对于 <code>target</code> 中的&nbsp;<strong>至少&nbsp;</strong>一个位置，选择的字符来自不同的字符串或不同的下标，则认为两种方案是不同的。</p>

<p>返回方案数。由于答案可能非常大，请返回它<strong>对</strong> <code>10<sup>9</sup> + 7</code> <strong>取余&nbsp;</strong>后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word1 = "abc", word2 = "bac", target = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>有 5 种形成 <code>target</code> 的方案：</p>

<ul>
	<li><code>word1[0] = 'a'</code>, <code>word1[1] = 'b'</code>, <code>word2[2] = 'c'</code></li>
	<li><code>word1[0] = 'a'</code>, <code>word2[0] = 'b'</code>, <code>word1[2] = 'c'</code></li>
	<li><code>word1[0] = 'a'</code>, <code>word2[0] = 'b'</code>, <code>word2[2] = 'c'</code></li>
	<li><code>word2[1] = 'a'</code>, <code>word1[1] = 'b'</code>, <code>word1[2] = 'c'</code></li>
	<li><code>word2[1] = 'a'</code>, <code>word1[1] = 'b'</code>, <code>word2[2] = 'c'</code></li>
</ul>

<p>所有方案都保持了每个字符串内部递增的下标顺序，并且从每个字符串中至少选择了一个字符。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word1 = "cd", word2 = "cd", target = "ccd"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>有 4 种形成 <code>target</code> 的方案：</p>

<ul>
	<li><code>word1[0] = 'c'</code>, <code>word2[0] = 'c'</code>, <code>word1[1] = 'd'</code></li>
	<li><code>word1[0] = 'c'</code>, <code>word2[0] = 'c'</code>, <code>word2[1] = 'd'</code></li>
	<li><code>word2[0] = 'c'</code>, <code>word1[0] = 'c'</code>, <code>word1[1] = 'd'</code></li>
	<li><code>word2[0] = 'c'</code>, <code>word1[0] = 'c'</code>, <code>word2[1] = 'd'</code></li>
</ul>

<p><code>target</code> 中的前两个 <code>'c'</code> 字符必须分别来自两个字符串。最后一个 <code>'d'</code> 可以从任意一个字符串中选择。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word1 = "xy", word2 = "xy", target = "xyxy"</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>有 2 种形成 <code>target</code> 的方案：</p>

<ul>
	<li><code>word1[0] = 'x'</code>, <code>word1[1] = 'y'</code>, <code>word2[0] = 'x'</code>, <code>word2[1] = 'y'</code></li>
	<li><code>word2[0] = 'x'</code>, <code>word2[1] = 'y'</code>, <code>word1[0] = 'x'</code>, <code>word1[1] = 'y'</code></li>
</ul>

<p><code>target</code> 中的每个 <code>"xy"</code> 部分完全来自同一个字符串。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">word1 = "ab", word2 = "cde", target = "ace"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>唯一的方案是选择 <code>word1[0] = 'a'</code>、<code>word2[0] = 'c'</code> 和 <code>word2[2] = 'e'</code>。因此，答案为 1 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word1.length, word2.length, target.length &lt;= 100</code></li>
	<li><code>word1</code>、<code>word2</code> 和 <code>target</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从两个串中按递增下标交错取字符拼出 $\textit{target}$，且两边至少各用一次。双串子序列 DP 的状态是「 $\textit{target}$ 的前 $i$ 位、word1 用到 $j$、word2 用到 $k$」，还要标记两边是否已用过。
>
> $|\textit{word}|$ 与 $|\textit{target}|$ 的乘积决定能否三维滚动。转移枚举当前位来自哪一串，并在对应串中跳到下一个匹配字符。
>
> 仓库中该题尚无实现代码，思考止于该双指针子序列计数 DP。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We interleave increasing indices from two strings to form $\textit{target}$, using both strings at least once. A subsequence DP state is the prefix of $\textit{target}$ together with how far each word has been consumed, plus flags that each side has been used.
>
> Whether a 3D roll fits depends on the product of the lengths. A transition picks which word supplies the next character and jumps to the next match in that word.
>
> This directory has no implemented solution yet; the walkthrough stops at that two-string subsequence DP.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 word1、word2 与 target"]) --> A["设滚动 DP 记两串使用位置及是否已选用标志"]
    A --> B["外层遍历 target 的每个目标字符 ch"]
    B --> C["转移选择当前字符来自 word1 还是 word2"]
    C --> D["利用位置转移或前缀和优化匹配下一相等字符"]
    D --> E["更新并取模 nextDp 覆盖 dp"]
    E --> B
    B -->|"拼完 target"| Z(["汇总两串均至少用一次的方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3981 Count Distinct Ways to Form Target from Two Strings.js](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @param {string} target
 * @return {number}
 */
var interleaveCharacters = function(word1, word2, target) {
  const MOD = 1000000007;
  const n = word1.length, m = word2.length;
  const stride = m + 1;
  const size = (n + 1) * stride;
  let dp = new Int32Array(size);
  let nextDp = new Int32Array(size);
  const col = new Int32Array(stride);
  dp[0] = 1;

  for (let ti = 0; ti < target.length; ti++) {
    const c = target[ti];
    nextDp.fill(0);
    col.fill(0);
    for (let i = 0; i <= n; i++) {
      const rowOff = i * stride;
      const nextRowOff = rowOff + stride;
      const match1 = i < n && word1[i] === c;
      let row = 0;
      for (let j = 0; j <= m; j++) {
        const cur = dp[rowOff + j];
        row += cur;
        if (row >= MOD) row -= MOD;
        if (j < m && word2[j] === c) {
          let v = nextDp[rowOff + j + 1] + row;
          if (v >= MOD) v -= MOD;
          nextDp[rowOff + j + 1] = v;
        }
        let cv = col[j] + cur;
        if (cv >= MOD) cv -= MOD;
        col[j] = cv;
        if (match1) {
          let v = nextDp[nextRowOff + j] + cv;
          if (v >= MOD) v -= MOD;
          nextDp[nextRowOff + j] = v;
        }
      }
    }
    const tmp = dp;
    dp = nextDp;
    nextDp = tmp;
  }

  let result = 0;
  for (let i = 1; i <= n; i++) {
    const off = i * stride;
    for (let j = 1; j <= m; j++) {
      result += dp[off + j];
      if (result >= MOD) result -= MOD;
    }
  }
  return result;
};
```

### Go

> 源码：[3981 Count Distinct Ways to Form Target from Two Strings.go](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/

import "math"
func interleaveCharacters(word1, word2, target string) int {
	const mod = 1_000_000_007
	n, m1, m2 := len(target), len(word1), len(word2)
	f := make([][][]int, n+1)
	for i := range f {
		f[i] = make([][]int, m1+2)
		for j := range f[i] {
			f[i][j] = make([]int, m2+2)
		}
	}
	for j := 1; j < m1+2; j++ {
		for k := 1; k < m2+2; k++ {
			f[0][j][k] = 1
		}
	}

	for i, ch := range target {
		for j := range m1 + 1 {
			// j+k >= i+1
			for k := max(0, i+1-j); k <= m2; k++ {
				res := f[i+1][j][k+1] + f[i+1][j+1][k] - f[i+1][j][k]
				if j > 0 && word1[j-1] == byte(ch) {
					res += f[i][j][k+1] - f[i][j][k]
				}
				if k > 0 && word2[k-1] == byte(ch) {
					res += f[i][j+1][k] - f[i][j][k]
				}
				f[i+1][j+1][k+1] = res % mod
			}
		}
	}

	ans := f[n][m1+1][m2+1] - f[n][m1+1][1] - f[n][1][m2+1]
	return (ans%mod + mod) % mod // 保证 ans 非负
}

func interleaveCharacters1(word1, word2, target string) int {
	const mod = 1_000_000_007
	n, m1, m2 := len(target), len(word1), len(word2)
	memo := make([][][]int, n)
	for i := range memo {
		memo[i] = make([][]int, m1+1)
		for j := range memo[i] {
			memo[i][j] = make([]int, m2+1)
			for p := range memo[i][j] {
				memo[i][j][p] = math.MinInt
			}
		}
	}

	var dfs func(int, int, int) int
	dfs = func(i, j, k int) int {
		if j < -1 || k < -1 || j+k+1 < i {
			return 0
		}
		if i < 0 {
			return 1
		}
		p := &memo[i][j+1][k+1]
		if *p != math.MinInt {
			return *p
		}

		// 不选 word1[j] 或 word2[k]（至少一个不在 target 中）
		res := dfs(i, j-1, k) + dfs(i, j, k-1) - dfs(i, j-1, k-1) // 容斥

		// 选 word1[j] 和 word2[k]（都在 target 中）
		if j >= 0 && word1[j] == target[i] {
			// 选 word1[j]，减去不选 word2[k] 的方案数，就是 word2[k] 也在 target 中的方案数
			res += dfs(i-1, j-1, k) - dfs(i-1, j-1, k-1)
		}
		if k >= 0 && word2[k] == target[i] {
			// 选 word2[k]，减去不选 word1[j] 的方案数，就是 word1[j] 也在 target 中的方案数
			res += dfs(i-1, j, k-1) - dfs(i-1, j-1, k-1)
		}

		res %= mod
		*p = res
		return res
	}

	ans := dfs(n-1, m1-1, m2-1) - dfs(n-1, m1-1, -1) - dfs(n-1, -1, m2-1)
	return (ans%mod + mod) % mod // 保证 ans 非负
}
```

### Rust

> 源码：[3981 Count Distinct Ways to Form Target from Two Strings.rs](./3981%20Count%20Distinct%20Ways%20to%20Form%20Target%20from%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/

impl Solution {
    pub fn interleave_characters(word1: String, word2: String, target: String) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let w1 = word1.as_bytes();
        let w2 = word2.as_bytes();
        let t = target.as_bytes();
        let (n, m1, m2) = (t.len(), w1.len(), w2.len());

        let mut f = vec![vec![vec![0i64; m2 + 2]; m1 + 2]; n + 1];
        for j in 1..m1 + 2 {
            for k in 1..m2 + 2 {
                f[0][j][k] = 1;
            }
        }

        for (i, &ch) in t.iter().enumerate() {
            for j in 0..=m1 {
                let start_k = (i + 1).saturating_sub(j);
                for k in start_k..=m2 {
                    let mut res = f[i + 1][j][k + 1] + f[i + 1][j + 1][k] - f[i + 1][j][k];
                    if j > 0 && w1[j - 1] == ch {
                        res += f[i][j][k + 1] - f[i][j][k];
                    }
                    if k > 0 && w2[k - 1] == ch {
                        res += f[i][j + 1][k] - f[i][j][k];
                    }
                    f[i + 1][j + 1][k + 1] = res.rem_euclid(MOD);
                }
            }
        }

        let ans = f[n][m1 + 1][m2 + 1] - f[n][m1 + 1][1] - f[n][1][m2 + 1];
        ans.rem_euclid(MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3981](https://leetcode.cn/problems/count-distinct-ways-to-form-target-from-two-strings/description/) · [LeetCode #3981](https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/)。
