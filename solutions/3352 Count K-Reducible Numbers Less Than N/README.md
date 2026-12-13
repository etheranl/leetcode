# [3352. 统计小于 N 的 K 可约简整数 (Count K-Reducible Numbers Less Than N)](https://leetcode.cn/problems/count-k-reducible-numbers-less-than-n/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-k-reducible-numbers-less-than-n/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/) | 源码：[JavaScript](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.js) · [Go](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.go) · [Rust](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.rs)

## 题目描述

<p>给你一个 <strong>二进制 </strong>字符串 <code>s</code>，它表示数字 <code>n</code> 的二进制形式。</p>

<p>同时，另给你一个整数 <code>k</code>。</p>

<p>如果整数 <code>x</code> 可以通过最多 k 次下述操作约简到 1 ，则将整数 x 称为 <strong>k-可约简</strong> 整数：</p>

<ul>
	<li>将 <code>x</code> 替换为其二进制表示中的置位数（即值为 1 的位）。</li>
</ul>

<p>例如，数字 6 的二进制表示是 <code>"110"</code>。一次操作后，它变为 2（因为 <code>"110"</code> 中有两个置位）。再对 2（二进制为 <code>"10"</code>）进行操作后，它变为 1（因为 <code>"10"</code> 中有一个置位）。</p>

<p>返回小于 <code>n</code> 的正整数中有多少个是<strong> k-可约简</strong> 整数。</p>

<p>由于答案可能很大，返回结果需要对 <code>10<sup>9</sup> + 7</code> 取余。</p>

<p>二进制中的置位是指二进制表示中值为 <code>1</code> 的位。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "111", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>n = 7</code>。小于 7 的 1-可约简整数有 1，2 和 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1000", k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>n = 8</code>。小于 8 的 2-可约简整数有 1，2，3，4，5 和 6。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1", k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>小于 <code>n = 1</code> 的正整数不存在，因此答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 800</code></li>
	<li><code>s</code> 中没有前导零。</li>
	<li><code>s</code> 仅由字符 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
	<li><code>1 &lt;= k &lt;= 5</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $x$ 的一次操作为变成其二进制中 $1$ 的个数，问小于 $n$ 且至多 $k$ 次操作落到 $1$ 的数有多少。 $|s| \le 800$，需数位 DP。
>
> 整数 $x>1$ 的可约性只依赖 $\textit{popcount}(x)$，可先预处理 $1..800$ 落到 $1$ 还需几步。
>
> 再对二进制 $s$ 做数位 DP：统计「比 $n$ 小、恰有 $c$ 个 $1$」的个数，若 $c$ 本身是 $(k-1)$ 可约则计入。 $k \le 5$，预处理深度很小。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One operation replaces $x$ by its popcount. We count values less than $n$ that reach $1$ in at most $k$ operations. With $|s| \le 800$ this is a digit DP.
>
> For $x>1$, $k$-reducibility depends only on $\textit{popcount}(x)$, so we precompute how many steps $1..800$ need to reach $1$.
>
> A binary digit DP then counts numbers smaller than $n$ with exactly $c$ ones; such a number is valid when $c$ itself is $(k-1)$-reducible. Since $k \le 5$, the precompute is shallow.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与操作上限 k"]) --> A["预处理 1..n-1 每个数落到 1 的 popcount 操作步数 cnt"]
    A --> B["定义数位 DP dfs(i, left1, isLimit) 统计小于 s 且含 left1 个 1 的数"]
    B --> C["按当前位上限枚举填 0 或 1 并记忆化无上限状态"]
    C --> D["枚举有效 1 的个数 c = 1..n-1"]
    D --> E{"cnt[c] 小于 k?"}
    E -->|"是"| F["累加 dfs(0, c, true) 到总答案"]
    E -->|"否"| D
    F --> D
    D --> Z(["对 10^9 + 7 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3352 Count K-Reducible Numbers Less Than N.js](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKReducibleNumbers = function(s, k) {
  const MOD = 1000000007;
  const n = s.length;
  const cnt = new Int32Array(n);
  for (let i = 2; i < n; i++) {
    let x = i;
    let bits = 0;
    while (x > 0) {
      x &= x - 1;
      bits++;
    }
    cnt[i] = cnt[bits] + 1;
  }

  const dp = new Int32Array(n);
  let curr = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i - 1; j >= 0; j--) {
      let val = dp[j + 1] + dp[j];
      if (val >= MOD) val -= MOD;
      dp[j + 1] = val;
    }
    if (s.charCodeAt(i) === 49) {
      dp[curr]++;
      if (dp[curr] >= MOD) dp[curr] -= MOD;
      curr++;
    }
  }

  let res = 0;
  for (let i = 1; i < n; i++) {
    if (cnt[i] < k) {
      res += dp[i];
      if (res >= MOD) res -= MOD;
    }
  }
  return res;
};
```

### Go

> 源码：[3352 Count K-Reducible Numbers Less Than N.go](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.go)

```go
// @desc see:https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/

import (
	"math/bits"
	"strconv"
)
func popcountDepth(n int64, k int) (ans int64) {
	if k == 0 {
		return 1
	}

	// 注：也可以不转成字符串，下面 dfs 用位运算取出 n 的第 i 位
	// 但转成字符串的通用性更好
	s := strconv.FormatInt(n, 2)
	m := len(s)
	if k == 1 {
		return int64(m - 1)
	}

	memo := make([][]int64, m)
	for i := range memo {
		memo[i] = make([]int64, m+1)
		for j := range memo[i] {
			memo[i][j] = -1
		}
	}

	var dfs func(int, int, bool) int64
	dfs = func(i, left1 int, isLimit bool) (res int64) {
		if i == m {
			if left1 == 0 {
				return 1
			}
			return
		}
		if !isLimit {
			p := &memo[i][left1]
			if *p >= 0 {
				return *p
			}
			defer func() { *p = res }()
		}
		up := 1
		if isLimit {
			up = int(s[i] - '0')
		}
		for d := 0; d <= min(up, left1); d++ {
			res += dfs(i+1, left1-d, isLimit && d == up)
		}
		return
	}

	f := make([]int, m+1)
	for i := 1; i <= m; i++ {
		f[i] = f[bits.OnesCount(uint(i))] + 1
		if f[i] == k {
			// 计算有多少个二进制数恰好有 i 个 1
			ans += dfs(0, i, true)
		}
	}
	return
}
```

### Rust

> 源码：[3352 Count K-Reducible Numbers Less Than N.rs](./3352%20Count%20K-Reducible%20Numbers%20Less%20Than%20N.rs)

```rust
// @desc see:https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/

impl Solution {
    pub fn count_k_reducible_numbers(s: String, k: i32) -> i32 {
        const MOD: i32 = 1_000_000_007;
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut cnt = vec![0i32; n];
        for i in 2..n {
            cnt[i] = cnt[i.count_ones() as usize] + 1;
        }

        let mut dp = vec![0i32; n];
        let mut curr = 0usize;
        for (i, &b) in bytes.iter().enumerate() {
            for j in (0..i).rev() {
                let val = dp[j + 1] + dp[j];
                dp[j + 1] = if val >= MOD { val - MOD } else { val };
            }
            if b == b'1' {
                dp[curr] += 1;
                if dp[curr] >= MOD {
                    dp[curr] -= MOD;
                }
                curr += 1;
            }
        }

        let mut res = 0i32;
        for i in 1..n {
            if cnt[i] < k {
                res += dp[i];
                if res >= MOD {
                    res -= MOD;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3352](https://leetcode.cn/problems/count-k-reducible-numbers-less-than-n/description/) · [LeetCode #3352](https://leetcode.com/problems/count-k-reducible-numbers-less-than-n/description/)。
