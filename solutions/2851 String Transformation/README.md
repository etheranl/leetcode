# [2851. 字符串转换 (String Transformation)](https://leetcode.cn/problems/string-transformation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/string-transformation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-transformation/description/) | 源码：[JavaScript](./2851%20String%20Transformation.js) · [Go](./2851%20String%20Transformation.go) · [Rust](./2851%20String%20Transformation.rs)

## 题目描述

<p>给你两个长度都为 <code>n</code>&nbsp;的字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;。你可以对字符串 <code>s</code>&nbsp;执行以下操作：</p>

<ul>
	<li>将 <code>s</code>&nbsp;长度为 <code>l</code>&nbsp;（<code>0 &lt; l &lt; n</code>）的 <strong>后缀字符串</strong>&nbsp;删除，并将它添加在 <code>s</code>&nbsp;的开头。<br />
	比方说，<code>s = 'abcd'</code>&nbsp;，那么一次操作中，你可以删除后缀&nbsp;<code>'cd'</code>&nbsp;，并将它添加到&nbsp;<code>s</code>&nbsp;的开头，得到&nbsp;<code>s = 'cdab'</code>&nbsp;。</li>
</ul>

<p>给你一个整数&nbsp;<code>k</code>&nbsp;，请你返回&nbsp;<strong>恰好</strong> <code>k</code>&nbsp;次操作将<em>&nbsp;</em><code>s</code> 变为<em>&nbsp;</em><code>t</code>&nbsp;的方案数。</p>

<p>由于答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abcd", t = "cdab", k = 2
<b>输出：</b>2
<b>解释：</b>
第一种方案：
第一次操作，选择 index = 3 开始的后缀，得到 s = "dabc" 。
第二次操作，选择 index = 3 开始的后缀，得到 s = "cdab" 。

第二种方案：
第一次操作，选择 index = 1 开始的后缀，得到 s = "bcda" 。
第二次操作，选择 index = 1 开始的后缀，得到 s = "cdab" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "ababab", t = "ababab", k = 1
<b>输出：</b>2
<b>解释：</b>
第一种方案：
选择 index = 2 开始的后缀，得到 s = "ababab" 。

第二种方案：
选择 index = 4 开始的后缀，得到 s = "ababab" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
	<li><code>s.length == t.length</code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次操作是把 $s$ 旋转一位，结果可由 $s[0]$ 的新下标表示。在 $s+t+t$ 上做 Z 函数，即可找出哪些旋转与 $t$ 相同。 $k$ 次旋转的方案数只区分「回到原串」与「其它旋转」两类，转移是常系数线性递推，用矩阵快速幂在 $O(\log k)$ 内求出后再按匹配位置累加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each operation rotates $s$ by one, so a string is identified by the new index of $s[0]$. The Z-array of $s+t+t$ lists the rotations that equal $t$. After $k$ moves we only distinguish the original rotation from the others; that two-state recurrence is a matrix power, after which we add the matching offsets.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s, t 与操作次数 k"]) --> A["对拼接串 s + t + t 计算 Z 函数"]
    A --> B["统计所有旋转位置中能匹配 t 的数量"]
    B --> C["构造 2×2 矩阵刻画回到原位与异位状态的转移"]
    C --> D["矩阵快速幂在 O(log k) 内求 k 步方案数"]
    D --> E["按原位是否匹配 t 汇总对应合法旋转的方案"]
    E --> Z(["取模 1e9+7 返回总方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2851 String Transformation.js](./2851%20String%20Transformation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-transformation/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function(s, t, k) {
  const MOD = 1000000007n;
  const n = s.length;

  const matMul = (a, b) => [
    [
      (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD,
      (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD,
    ],
    [
      (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD,
      (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD,
    ],
  ];

  let res = [
    [1n, 0n],
    [0n, 1n],
  ];
  let base = [
    [0n, 1n],
    [BigInt(n - 1), BigInt(n - 2)],
  ];
  let exp = BigInt(k);
  while (exp > 0n) {
    if (exp & 1n) res = matMul(res, base);
    base = matMul(base, base);
    exp >>= 1n;
  }
  const dp0 = Number(res[0][0]);
  const dp1 = Number(res[0][1]);

  const combined = s + t + t;
  const len = combined.length;
  const z = new Int32Array(len);
  for (let i = 1, l = 0, r = 0; i < len; i++) {
    if (i <= r && z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      let zi = Math.max(0, r - i + 1);
      while (
        i + zi < len &&
        combined.charCodeAt(i + zi) === combined.charCodeAt(zi)
      ) {
        zi++;
      }
      z[i] = zi;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  const MOD_NUM = 1000000007;
  let ans = 0;
  for (let i = n; i < n * 2; i++) {
    if (z[i] >= n) {
      ans += i === n ? dp0 : dp1;
      if (ans >= MOD_NUM) ans -= MOD_NUM;
    }
  }
  return ans;
};
```

### Go

> 源码：[2851 String Transformation.go](./2851%20String%20Transformation.go)

```go
// @desc see:https://leetcode.com/problems/string-transformation/description/

func numberOfWays(s string, t string, k int64) int {
	const mod = 1_000_000_007
	add := func(x, y int) int {
		x += y
		if x >= mod {
			x -= mod
		}
		return x
	}
	mul := func(x, y int) int {
		return int(int64(x) * int64(y) % mod)
	}
	getZ := func(s string) []int {
		n := len(s)
		z := make([]int, n)
		left, right := 0, 0
		for i := 1; i < n; i++ {
			if i <= right && z[i-left] <= right-i {
				z[i] = z[i-left]
			} else {
				zI := right - i + 1
				if zI < 0 {
					zI = 0
				}
				for i+zI < n && s[i+zI] == s[zI] {
					zI++
				}
				z[i] = zI
			}
			if i+z[i]-1 > right {
				left = i
				right = i + z[i] - 1
			}
		}
		return z
	}
	matrixMultiply := func(a, b [][]int) [][]int {
		m, n, p := len(a), len(a[0]), len(b[0])
		r := make([][]int, m)
		for i := range r {
			r[i] = make([]int, p)
			for j := 0; j < p; j++ {
				for k := 0; k < n; k++ {
					r[i][j] = add(r[i][j], mul(a[i][k], b[k][j]))
				}
			}
		}
		return r
	}
	matrixPower := func(a [][]int, y int64) [][]int {
		n := len(a)
		r := make([][]int, n)
		x := make([][]int, n)
		for i := 0; i < n; i++ {
			r[i] = make([]int, n)
			x[i] = make([]int, n)
			r[i][i] = 1
			copy(x[i], a[i])
		}
		for y > 0 {
			if y&1 == 1 {
				r = matrixMultiply(r, x)
			}
			x = matrixMultiply(x, x)
			y >>= 1
		}
		return r
	}
	n := len(s)
	dp := matrixPower([][]int{{0, 1}, {n - 1, n - 2}}, k)[0]
	s += t + t
	z := getZ(s)
	result := 0
	for i := n; i < n+n; i++ {
		if z[i] >= n {
			if i-n == 0 {
				result = add(result, dp[0])
			} else {
				result = add(result, dp[1])
			}
		}
	}
	return result
}
```

### Rust

> 源码：[2851 String Transformation.rs](./2851%20String%20Transformation.rs)

```rust
// @desc see:https://leetcode.com/problems/string-transformation/description/

impl Solution {
    pub fn number_of_ways(s: String, t: String, k: i64) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn get_z(s: &[u8]) -> Vec<usize> {
            let n = s.len();
            let mut z = vec![0usize; n];
            let (mut left, mut right) = (0usize, 0usize);
            for i in 1..n {
                if i <= right && z[i - left] <= right - i {
                    z[i] = z[i - left];
                } else {
                    let mut zi = (right + 1).saturating_sub(i);
                    while i + zi < n && s[i + zi] == s[zi] {
                        zi += 1;
                    }
                    z[i] = zi;
                }
                if i + z[i] > right + 1 {
                    left = i;
                    right = i + z[i] - 1;
                }
            }
            z
        }

        fn mat_mul(a: &[[i64; 2]; 2], b: &[[i64; 2]; 2]) -> [[i64; 2]; 2] {
            let mut r = [[0i64; 2]; 2];
            for i in 0..2 {
                for j in 0..2 {
                    for k in 0..2 {
                        r[i][j] = (r[i][j] + a[i][k] * b[k][j]) % MOD;
                    }
                }
            }
            r
        }

        fn mat_pow(mut a: [[i64; 2]; 2], mut y: i64) -> [[i64; 2]; 2] {
            let mut r = [[1, 0], [0, 1]];
            while y > 0 {
                if y & 1 == 1 {
                    r = mat_mul(&r, &a);
                }
                a = mat_mul(&a, &a);
                y >>= 1;
            }
            r
        }

        let n = s.len();
        let n64 = n as i64;
        let dp = mat_pow(
            [[0, 1], [(n64 - 1).rem_euclid(MOD), (n64 - 2).rem_euclid(MOD)]],
            k,
        )[0];

        let mut full = Vec::with_capacity(3 * n);
        full.extend_from_slice(s.as_bytes());
        full.extend_from_slice(t.as_bytes());
        full.extend_from_slice(t.as_bytes());
        let z = get_z(&full);

        let mut result = 0i64;
        for i in n..(2 * n) {
            if z[i] >= n {
                let add = if i == n { dp[0] } else { dp[1] };
                result = (result + add) % MOD;
            }
        }
        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2851](https://leetcode.cn/problems/string-transformation/description/) · [LeetCode #2851](https://leetcode.com/problems/string-transformation/description/)。
