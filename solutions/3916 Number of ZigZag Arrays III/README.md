# [3916. 锯齿形数组的总数 III (Number of ZigZag Arrays III) 🔒](https://leetcode.cn/problems/number-of-zigzag-arrays-iii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-zigzag-arrays-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/) | 源码：[JavaScript](./3916%20Number%20of%20ZigZag%20Arrays%20III.js) · [Go](./3916%20Number%20of%20ZigZag%20Arrays%20III.go) · [Rust](./3916%20Number%20of%20ZigZag%20Arrays%20III.rs)

## 题目描述

<p>给你三个整数 <code>n</code>、<code>l</code> 和 <code>r</code>。</p>

<p>长度为 <code>n</code> 的锯齿形数组定义如下：</p>

<ul>
	<li>每个元素的取值范围为 <code>[l, r]</code>。</li>
	<li>任意&nbsp;<strong>两个&nbsp;</strong>相邻的元素都不相等。</li>
	<li>任意&nbsp;<strong>三个&nbsp;</strong>连续的元素不能构成一个&nbsp;<strong>严格递增&nbsp;</strong>或&nbsp;<strong>严格递减&nbsp;</strong>的序列。</li>
</ul>

<p>返回满足条件的锯齿形数组的总数。</p>

<p>由于答案可能很大，请将结果对 <code>10<sup>9</sup> + 7</code> 取余数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span>n = 3, l = 4, r = 5</span></p>

<p><strong>输出：</strong><span>2</span></p>

<p><strong>解释：</strong></p>

<p>在取值范围 <code>[4, 5]</code> 内，长度为 <code>n = 3</code> 的锯齿形数组只有 2 种：</p>

<ul>
	<li><code>[4, 5, 4]</code></li>
	<li><code>[5, 4, 5]</code></li>
</ul>
</div>

<p><strong>示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span>n = 3, l = 1, r = 3</span></p>

<p><strong>输出：</strong><span>10</span></p>

<p><strong>解释：</strong></p>

<p>在取值范围 <code>[1, 3]</code> 内，长度为 <code>n = 3</code> 的锯齿形数组共有 10 种：</p>

<ul>
	<li><code>[1, 2, 1]</code>, <code>[1, 3, 1]</code>, <code>[1, 3, 2]</code></li>
	<li><code>[2, 1, 2]</code>, <code>[2, 1, 3]</code>, <code>[2, 3, 1]</code>, <code>[2, 3, 2]</code></li>
	<li><code>[3, 1, 2]</code>, <code>[3, 1, 3]</code>, <code>[3, 2, 3]</code></li>
</ul>

<p>所有数组均符合锯齿形条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 200</code></li>
	<li><code>1 &lt;= l &lt; r &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 取值区间长度可达 $10^9$，而 $n\le 200$，不能按具体数值枚举。锯齿条件只约束相邻三项的升降关系，与绝对值无关，真正起作用的是相对大小。
>
> 将 $[l,r]$ 离散为长度 $m=r-l+1$ 的全序后，状态可压成「前一项取值、当前升降方向」。 $m$ 仍可能很大，需要把对取值的转移写成前缀和或矩阵形式，才能在 $O(n \textit{polylog} m)$ 或等价的值域 DP 中完成。
>
> 仓库中该题尚无实现代码，思考止于「值域过大、须对相对次序做 DP」这一观察。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The value interval can be as long as $10^9$ while $n\le 200$, so we cannot enumerate concrete numbers. Zigzag constraints only care about the rise/fall pattern of three consecutive entries, i.e. relative order.
>
> After treating $[l,r]$ as a total order of length $m=r-l+1$, a state is “previous value plus current direction”. $m$ may still be huge, so transitions over values must be written with prefix sums or matrices.
>
> This directory has no implemented solution yet; the walkthrough stops at that observation that DP must run on relative order rather than raw values.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与范围 [l, r]"]) --> A["计算有效值域大小 m = r - l + 1"]
    A --> B["构造关于前项排名与升降方向的相对次序 DP 状态"]
    B --> C["利用前缀和压缩单步转移，将序列计数表示为关于 m 的多项式或矩阵"]
    C --> D["结合较小值域 DP 求值或矩阵快速幂在多项式对数时间内推算结果"]
    D --> Z(["乘以对称方向系数并对 10^9+7 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3916 Number of ZigZag Arrays III.js](./3916%20Number%20of%20ZigZag%20Arrays%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/
 */

var zigZagArrays = function(n, l, r) {
  const MOD = 1000000007;
  const MODn = 1000000007n;

  const evalF = (x) => {
    let dp = new Int32Array(x);
    let next = new Int32Array(x);
    for (let i = 0; i < x; i++) dp[i] = i;
    for (let step = 0; step < n - 2; step++) {
      next[0] = 0;
      for (let i = 0; i < x - 1; i++) {
        let v = next[i] + dp[x - 1 - i];
        if (v >= MOD) v -= MOD;
        next[i + 1] = v;
      }
      const tmp = dp;
      dp = next;
      next = tmp;
    }
    let total = 0;
    for (let i = 0; i < x; i++) {
      total += dp[i];
      if (total >= MOD) total -= MOD;
    }
    return (total * 2) % MOD;
  };

  const m = r - l + 1;
  if (m <= n + 1) {
    return evalF(m);
  }

  const inv = new Array(n + 1);
  const invFact = new Array(n + 1);
  inv[0] = 1n;
  inv[1] = 1n;
  invFact[0] = 1n;
  invFact[1] = 1n;
  for (let i = 2; i <= n; i++) {
    inv[i] = ((MODn - MODn / BigInt(i)) * inv[Number(MODn % BigInt(i))]) % MODn;
    invFact[i] = (invFact[i - 1] * inv[i]) % MODn;
  }

  const prefix = new Array(n + 2);
  prefix[0] = 1n;
  for (let i = 0; i <= n; i++) {
    prefix[i + 1] = (prefix[i] * BigInt(m - 1 - i)) % MODn;
  }
  const suffix = new Array(n + 2);
  suffix[n + 1] = 1n;
  for (let i = n; i >= 0; i--) {
    suffix[i] = (suffix[i + 1] * BigInt(m - 1 - i)) % MODn;
  }

  let ans = 0n;
  for (let i = 0; i <= n; i++) {
    const y = BigInt(evalF(i + 1));
    if (y === 0n) continue;
    let term = (((((y * prefix[i]) % MODn) * suffix[i + 1]) % MODn) * invFact[i]) % MODn;
    term = (term * invFact[n - i]) % MODn;
    if ((n - i) & 1) {
      ans = (ans + MODn - term) % MODn;
    } else {
      ans = (ans + term) % MODn;
    }
  }
  return Number(ans);
};
```

### Go

> 源码：[3916 Number of ZigZag Arrays III.go](./3916%20Number%20of%20ZigZag%20Arrays%20III.go)

```go
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/

func zigZagArrays(n int, l int, r int) int {
	const mod = 1000000007
	const mod64 = int64(mod)

	evalF := func(x int) int {
		dp := make([]int, x)
		next := make([]int, x)
		for i := 0; i < x; i++ {
			dp[i] = i
		}
		for step := 0; step < n-2; step++ {
			next[0] = 0
			for i := 0; i < x-1; i++ {
				v := next[i] + dp[x-1-i]
				if v >= mod {
					v -= mod
				}
				next[i+1] = v
			}
			dp, next = next, dp
		}
		total := 0
		for i := 0; i < x; i++ {
			total += dp[i]
			if total >= mod {
				total -= mod
			}
		}
		return (total * 2) % mod
	}

	m := r - l + 1
	if m <= n+1 {
		return evalF(m)
	}

	inv := make([]int64, n+1)
	invFact := make([]int64, n+1)
	inv[0], inv[1] = 1, 1
	invFact[0], invFact[1] = 1, 1
	for i := 2; i <= n; i++ {
		inv[i] = ((mod64 - mod64/int64(i)) * inv[int(mod64%int64(i))]) % mod64
		invFact[i] = (invFact[i-1] * inv[i]) % mod64
	}

	prefix := make([]int64, n+2)
	prefix[0] = 1
	for i := 0; i <= n; i++ {
		prefix[i+1] = (prefix[i] * (int64(m-1-i) % mod64)) % mod64
	}
	suffix := make([]int64, n+2)
	suffix[n+1] = 1
	for i := n; i >= 0; i-- {
		suffix[i] = (suffix[i+1] * (int64(m-1-i) % mod64)) % mod64
	}

	var ans int64
	for i := 0; i <= n; i++ {
		y := int64(evalF(i + 1))
		if y == 0 {
			continue
		}
		term := (((y * prefix[i]) % mod64) * suffix[i+1]) % mod64
		term = (term * invFact[i]) % mod64
		term = (term * invFact[n-i]) % mod64
		if (n-i)&1 != 0 {
			ans = (ans + mod64 - term) % mod64
		} else {
			ans = (ans + term) % mod64
		}
	}
	return int(ans)
}
```

### Rust

> 源码：[3916 Number of ZigZag Arrays III.rs](./3916%20Number%20of%20ZigZag%20Arrays%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        let eval_f = |x: usize, n: usize| -> i64 {
            let mut dp = vec![0_i64; x];
            let mut next = vec![0_i64; x];
            for i in 0..x {
                dp[i] = i as i64;
            }
            for _ in 0..n.saturating_sub(2) {
                next[0] = 0;
                for i in 0..x.saturating_sub(1) {
                    let mut v = next[i] + dp[x - 1 - i];
                    if v >= MOD {
                        v -= MOD;
                    }
                    next[i + 1] = v;
                }
                std::mem::swap(&mut dp, &mut next);
            }
            let mut total = 0_i64;
            for &val in &dp {
                total += val;
                if total >= MOD {
                    total -= MOD;
                }
            }
            (total * 2) % MOD
        };

        let n_usize = n as usize;
        let m = r as i64 - l as i64 + 1;
        if m <= (n_usize + 1) as i64 {
            return eval_f(m as usize, n_usize) as i32;
        }

        let mut inv = vec![1_i64; n_usize + 1];
        let mut inv_fact = vec![1_i64; n_usize + 1];
        for i in 2..=n_usize {
            inv[i] = (MOD - MOD / i as i64) * inv[(MOD % i as i64) as usize] % MOD;
            inv_fact[i] = inv_fact[i - 1] * inv[i] % MOD;
        }

        let mut prefix = vec![1_i64; n_usize + 2];
        for i in 0..=n_usize {
            prefix[i + 1] = prefix[i] * ((m - 1 - i as i64) % MOD) % MOD;
        }
        let mut suffix = vec![1_i64; n_usize + 2];
        for i in (0..=n_usize).rev() {
            suffix[i] = suffix[i + 1] * ((m - 1 - i as i64) % MOD) % MOD;
        }

        let mut ans = 0_i64;
        for i in 0..=n_usize {
            let y = eval_f(i + 1, n_usize);
            if y == 0 {
                continue;
            }
            let mut term = y * prefix[i] % MOD * suffix[i + 1] % MOD;
            term = term * inv_fact[i] % MOD * inv_fact[n_usize - i] % MOD;
            if (n_usize - i) & 1 == 1 {
                ans = (ans + MOD - term) % MOD;
            } else {
                ans = (ans + term) % MOD;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3916](https://leetcode.cn/problems/number-of-zigzag-arrays-iii/description/) · [LeetCode #3916](https://leetcode.com/problems/number-of-zigzag-arrays-iii/description/)。
