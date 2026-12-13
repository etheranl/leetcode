# [1531. 压缩字符串 II (String Compression II)](https://leetcode.cn/problems/string-compression-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/string-compression-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-compression-ii/description/) | 源码：[JavaScript](./1531%20String%20Compression%20II.js) · [Go](./1531%20String%20Compression%20II.go) · [Rust](./1531%20String%20Compression%20II.rs)

## 题目描述

<p><a href="https://baike.baidu.com/item/%E8%A1%8C%E7%A8%8B%E9%95%BF%E5%BA%A6%E7%BC%96%E7%A0%81/2931940?fr=aladdin" target="_blank">行程长度编码</a> 是一种常用的字符串压缩方法，它将连续的相同字符（重复 2 次或更多次）替换为字符和表示字符计数的数字（行程长度）。例如，用此方法压缩字符串 <code>&quot;aabccc&quot;</code> ，将 <code>&quot;aa&quot;</code> 替换为 <code>&quot;a2&quot;</code> ，<code>&quot;ccc&quot;</code> 替换为` <code>&quot;c3&quot;</code> 。因此压缩后的字符串变为 <code>&quot;a2bc3&quot;</code> 。</p>

<p>注意，本问题中，压缩时没有在单个字符后附加计数 <code>&#39;1&#39;</code> 。</p>

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code> 。你需要从字符串 <code>s</code> 中删除最多 <code>k</code> 个字符，以使 <code>s</code> 的行程长度编码长度最小。</p>

<p>请你返回删除最多 <code>k</code> 个字符后，<code>s</code> <strong>行程长度编码的最小长度</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;aaabcccd&quot;, k = 2
<strong>输出：</strong>4
<strong>解释：</strong>在不删除任何内容的情况下，压缩后的字符串是 &quot;a3bc3d&quot; ，长度为 6 。最优的方案是删除 &#39;b&#39; 和 &#39;d&#39;，这样一来，压缩后的字符串为 &quot;a3c3&quot; ，长度是 4 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;aabbaa&quot;, k = 2
<strong>输出：</strong>2
<strong>解释：</strong>如果删去两个 &#39;b&#39; 字符，那么压缩后的字符串是长度为 2 的 &quot;a4&quot; 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;aaaaaaaaaaa&quot;, k = 0
<strong>输出：</strong>3
<strong>解释：</strong>由于 k 等于 0 ，不能删去任何字符。压缩后的字符串是 &quot;a11&quot; ，长度为 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>0 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code> 仅包含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在至多删除 $k$ 个字符后，使行程长度编码尽量短。 $n$ 与 $k$ 均不超过 $100$，状态空间允许按「从 $i$ 出发、还剩 $k$ 次删除」记忆化，但不能枚举全部删除子集。
>
> 一段编码对应把 $s[i..j]$ 压成单一字母：保留其中出现最多的字母，删掉其余 $j-i+1-\textit{maxFreq}$ 个，编码长度由该字母的频数决定。枚举右端 $j$，把这段代价加上 $\textit{compression}(j+1, k')$ 取最小。删除额度不足或剩余长度可全部删光时直接返回边界值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After at most $k$ deletions we want the run-length encoding as short as possible. Both $n$ and $k$ are at most $100$, so a state “start at $i$ with $k$ deletions left” is memoizable, but we cannot enumerate deletion subsets.
>
> One encoded block is $s[i..j]$ forced onto a single letter: keep the most frequent character and delete the rest, $j-i+1-\textit{maxFreq}$ of them. The block length is a function of that frequency. Try every right end $j$ and add $\textit{compression}(j+1, k')$. If deletions run out, or the suffix is no longer than $k$, return the corresponding sentinel.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与 k"]) --> A["初始化 DP dp[i][j]（前 i 字符删 j 个的最短编码长）"]
    A --> B["枚举右端 i、删数 j 并向左扫描起点 l"]
    B --> C["保留区间内最多同类频次 same，计算需删 del"]
    C --> D{"del ≤ j?"}
    D -->|"是"| E["用 dp[l - 1][j - del] + 编码长度(same) 更新 dp[i][j]"]
    D -->|"否"| F["尝试下一左端点 l"]
    E --> F
    F --> Z(["返回 dp[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1531 String Compression II.js](./1531%20String%20Compression%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-compression-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var getLengthOfOptimalCompression = function(s, k) {
  const n = s.length;
  const dp = new Array(n + 1).fill().map(() => new Array(k + 1).fill(9999));
  dp[0][0] = 0;

  for (let i = 1; i <= n; i++) {
    for (let j = 0; j <= k; j++) {
      let count = 0;
      let deletions = 0;

      for (let m = i; m >= 1; m--) {
        if (s[m - 1] === s[i - 1]) count++;
        else deletions++;

        if (j - deletions >= 0) {
          dp[i][j] = Math.min(
            dp[i][j],
            dp[m - 1][j - deletions] + calculateEncodedLength(count)
          );
        }
      }

      if (j > 0) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 1][j - 1]);
      }
    }
  }

  return dp[n][k];

  function calculateEncodedLength(count) {
    if (count === 0) return 0;
    if (count === 1) return 1;
    if (count < 10) return 2;
    if (count < 100) return 3;
    return 4;
  }
};
```

### Go

> 源码：[1531 String Compression II.go](./1531%20String%20Compression%20II.go)

```go
// @desc see:https://leetcode.com/problems/string-compression-ii/description/

var w = [...]int{1: 1, 100: 4}

func init() {
	for i := 2; i < 10; i++ {
		w[i] = 2
	}
	for i := 10; i < 100; i++ {
		w[i] = 3
	}
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
func getLengthOfOptimalCompression(s string, K int) (ans int) {
	n := len(s)
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, K+1)
		for j := range dp[i] {
			dp[i][j] = 1e9
		}
	}
	dp[0][0] = 0
	for i := range s {
		b := s[i]
		for k := 0; k <= K; k++ {
			if k > 0 { // 决策：删除当前字母
				dp[i+1][k] = min(dp[i+1][k], dp[i][k-1])
			}
			diff, same := 0, 0
			for j := i; j >= 0; j-- {
				if s[j] != b { // 决策：不删除当前字母，从后往前枚举，把和当前字母不同的全删掉
					if diff++; diff > k {
						break
					}
				} else {
					same++
				}
				dp[i+1][k] = min(dp[i+1][k], dp[j][k-diff]+w[same])
			}
		}
	}
	return dp[n][K]
}
```

### Rust

> 源码：[1531 String Compression II.rs](./1531%20String%20Compression%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/string-compression-ii/description/

impl Solution {
    fn compress(length: u8) -> u8 {
        if length < 10 {
            length.min(2)
        } else if length < 100 {
            3
        } else {
            4
        }
    }

    pub fn get_length_of_optimal_compression(s: String, k: i32) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let k = k.cast_unsigned() as usize;
        let columns = k + 1;
        let mut cache = vec![0; columns * n].into_boxed_slice();

        cache[0] = 1;

        let mut prev_c = s[0];
        let mut chunk_length = 1;

        for (i, &c) in (1..).zip(&s[1..]) {
            // `deletions == 0`.

            if c == prev_c {
                chunk_length += 1;
            } else {
                prev_c = c;
                chunk_length = 1;
            }

            cache[columns * i] = cache
                .get(columns.wrapping_mul(i.wrapping_sub(usize::from(chunk_length))))
                .copied()
                .unwrap_or(0)
                + Self::compress(chunk_length);

            // `deletions > 0`.

            for deletions in 1..columns {
                // Case of deleting `c`.

                let mut min_length = cache[columns * (i - 1) + (deletions - 1)];

                // Cases of keeping `c`.

                let mut chunk_length = 0;
                let mut available_deletions = deletions;

                for (j, &c2) in s[..=i].iter().enumerate().rev() {
                    if c2 == c {
                        chunk_length += 1;
                    } else if available_deletions == 0 {
                        break;
                    } else {
                        available_deletions -= 1;
                    }

                    min_length = min_length.min(
                        cache
                            .get(columns.wrapping_mul(j.wrapping_sub(1)) + available_deletions)
                            .copied()
                            .unwrap_or(0)
                            + Self::compress(chunk_length),
                    );
                }

                cache[columns * i + deletions] = min_length;
            }
        }

        i32::from(*cache.last().unwrap())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1531](https://leetcode.cn/problems/string-compression-ii/description/) · [LeetCode #1531](https://leetcode.com/problems/string-compression-ii/description/)。
