# [3700. 锯齿形数组的总数 II (Number of ZigZag Arrays II)](https://leetcode.cn/problems/number-of-zigzag-arrays-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-zigzag-arrays-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/) | 源码：[JavaScript](./3700%20Number%20of%20ZigZag%20Arrays%20II.js) · [Go](./3700%20Number%20of%20ZigZag%20Arrays%20II.go) · [Rust](./3700%20Number%20of%20ZigZag%20Arrays%20II.rs)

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

<p><strong>序列&nbsp;</strong>被称为&nbsp;<strong>严格递增</strong>&nbsp;需要满足：当且仅当每个元素都严格大于它的前一个元素（如果存在）。</p>

<p><strong>序列&nbsp;</strong>被称为&nbsp;<strong>严格递减</strong>&nbsp;需要满足，当且仅当每个元素都严格小于它的前一个元素（如果存在）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, l = 4, r = 5</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>在取值范围 <code>[4, 5]</code> 内，长度为 <code>n = 3</code> 的锯齿形数组只有 2 种：</p>

<ul>
	<li><code>[4, 5, 4]</code></li>
	<li><code>[5, 4, 5]</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 3, l = 1, r = 3</span></p>

<p><strong>输出：</strong><span class="example-io">10</span></p>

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
	<li><code>3 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= l &lt; r &lt;= 75</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 长度 $n$ 可达 $10^9$，按位置递推无法承受；取值区间长度 $m=r-l+1$ 不超过 $75$，状态空间反而很小。锯齿条件要求相邻不等，且任意连续三项不得严格单调，这等价于相邻比较方向必须逐位翻转。为此用「上一个取值以及上一方向」刻画状态，共 $2m$ 个；转移与剩余长度无关，于是写成 $2m\times 2m$ 矩阵并对 $n-1$ 做快速幂，再与长度为 $1$ 的初值相乘。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n$ can reach $10^9$, so a length-by-length DP is impossible; the value range has length $m=r-l+1\le 75$, which keeps the state space small. A zigzag array forbids equal neighbors and any strictly monotone triple, which means the comparison direction must flip at every step. We therefore encode a state by the last value and last direction ($2m$ states). The transition is independent of the remaining length, so we build a $2m\times 2m$ matrix, raise it to the $(n-1)$-st power, and multiply by the length-$1$ initial vector.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与范围 [l, r]"]) --> A["设值域长度 m = r - l + 1 (≤ 75)"]
    A --> B["构造状态 (数值, 方向) 对应的转移矩阵 M"]
    B --> C["用矩阵快速幂计算 M^(n - 1) mod (10^9 + 7)"]
    C --> D["与长度为 1 的初始向量相乘并累加所有分量"]
    D --> Z(["返回锯齿形数组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3700 Number of ZigZag Arrays II.js](./3700%20Number%20of%20ZigZag%20Arrays%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/
 */

/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function(n, l, r) {
    const MOD = 1000000007;
    const m = r - l + 1;

    const mulMat = (a, b) => {
        const res = Array.from({ length: m }, () => new Int32Array(m));
        const bt = new Array(m);
        for (let j = 0; j < m; j++) {
            const col = new Int32Array(m);
            for (let k = 0; k < m; k++) col[k] = b[k][j];
            bt[j] = col;
        }
        const aHi = new Int32Array(m);
        const aLo = new Int32Array(m);
        for (let i = 0; i < m; i++) {
            const row = a[i];
            for (let k = 0; k < m; k++) {
                aHi[k] = row[k] >>> 15;
                aLo[k] = row[k] & 32767;
            }
            const out = res[i];
            for (let j = 0; j < m; j++) {
                const col = bt[j];
                let sumHi = 0;
                let sumLo = 0;
                for (let k = 0; k < m; k++) {
                    const bk = col[k];
                    sumHi += aHi[k] * bk;
                    sumLo += aLo[k] * bk;
                }
                out[j] = ((sumHi % MOD) * 32768 + sumLo) % MOD;
            }
        }
        return res;
    };

    const mulVec = (mat, vec) => {
        const res = new Int32Array(m);
        for (let i = 0; i < m; i++) {
            const row = mat[i];
            let sumHi = 0;
            let sumLo = 0;
            for (let k = 0; k < m; k++) {
                const vk = vec[k];
                sumHi += (row[k] >>> 15) * vk;
                sumLo += (row[k] & 32767) * vk;
            }
            res[i] = ((sumHi % MOD) * 32768 + sumLo) % MOD;
        }
        return res;
    };

    let trans = Array.from({ length: m }, () => new Int32Array(m));
    for (let i = 0; i < m; i++) {
        for (let j = m - i; j < m; j++) {
            trans[i][j] = 1;
        }
    }

    let vec = new Int32Array(m).fill(1);
    let exp = n - 1;
    while (exp > 0) {
        if (exp & 1) vec = mulVec(trans, vec);
        exp >>>= 1;
        if (exp > 0) trans = mulMat(trans, trans);
    }

    let sum = 0;
    for (let i = 0; i < m; i++) {
        sum += vec[i];
        if (sum >= MOD) sum -= MOD;
    }
    return (sum * 2) % MOD;
};
```

### Go

> 源码：[3700 Number of ZigZag Arrays II.go](./3700%20Number%20of%20ZigZag%20Arrays%20II.go)

```go
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/

func zigZagArrays(n int, l int, r int) int {
	const mod = 1_000_000_007
	m := r - l + 1
	size := 2 * m
	trans := make([][]int, size)
	for i := range trans {
		trans[i] = make([]int, size)
	}
	for x := 0; x < m; x++ {
		for y := 0; y < x; y++ {
			trans[y][m+x] = 1
		}
	}
	for x := 0; x < m; x++ {
		for y := x + 1; y < m; y++ {
			trans[m+y][x] = 1
		}
	}
	power := matrixPow(trans, n-1, mod)
	init := make([]int, size)
	for i := range init {
		init[i] = 1
	}
	result := mulVec(power, init, mod)
	ans := 0
	for _, v := range result {
		ans = (ans + v) % mod
	}
	return ans
}

func mulVec(mat [][]int, vec []int, mod int) []int {
	n := len(mat)
	res := make([]int, n)
	for i := 0; i < n; i++ {
		sum := 0
		for j := 0; j < n; j++ {
			sum = (sum + mat[i][j]*vec[j]) % mod
		}
		res[i] = sum
	}
	return res
}

func mulMat(a, b [][]int, mod int) [][]int {
	n := len(a)
	res := make([][]int, n)
	for i := range res {
		res[i] = make([]int, n)
	}
	for i := 0; i < n; i++ {
		for k := 0; k < n; k++ {
			if a[i][k] == 0 {
				continue
			}
			aik := a[i][k]
			for j := 0; j < n; j++ {
				if b[k][j] == 0 {
					continue
				}
				res[i][j] = (res[i][j] + aik*b[k][j]) % mod
			}
		}
	}
	return res
}

func matrixPow(mat [][]int, exp int, mod int) [][]int {
	n := len(mat)
	res := make([][]int, n)
	for i := range res {
		res[i] = make([]int, n)
		res[i][i] = 1
	}
	for exp > 0 {
		if exp&1 == 1 {
			res = mulMat(res, mat, mod)
		}
		mat = mulMat(mat, mat, mod)
		exp >>= 1
	}
	return res
}
```

### Rust

> 源码：[3700 Number of ZigZag Arrays II.rs](./3700%20Number%20of%20ZigZag%20Arrays%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/

impl Solution {
    pub fn zig_zag_arrays(n: i32, l: i32, r: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (r - l + 1) as usize;
        let size = 2 * m;
        let mut trans = vec![vec![0i64; size]; size];

        for x in 0..m {
            for y in 0..x {
                trans[y][m + x] = 1;
            }
        }
        for x in 0..m {
            for y in (x + 1)..m {
                trans[m + y][x] = 1;
            }
        }

        fn mul_mat(a: &[Vec<i64>], b: &[Vec<i64>]) -> Vec<Vec<i64>> {
            const MOD: i64 = 1_000_000_007;
            let n = a.len();
            let mut res = vec![vec![0i64; n]; n];
            for i in 0..n {
                for k in 0..n {
                    let aik = a[i][k];
                    if aik == 0 {
                        continue;
                    }
                    for j in 0..n {
                        if b[k][j] != 0 {
                            res[i][j] = (res[i][j] + aik * b[k][j]) % MOD;
                        }
                    }
                }
            }
            res
        }

        fn matrix_pow(mut mat: Vec<Vec<i64>>, mut exp: u64) -> Vec<Vec<i64>> {
            let n = mat.len();
            let mut res = vec![vec![0i64; n]; n];
            for i in 0..n {
                res[i][i] = 1;
            }
            while exp > 0 {
                if exp & 1 == 1 {
                    res = mul_mat(&res, &mat);
                }
                mat = mul_mat(&mat, &mat);
                exp >>= 1;
            }
            res
        }

        let power = matrix_pow(trans, (n - 1) as u64);
        let mut ans = 0i64;
        for row in &power {
            for &val in row {
                ans = (ans + val) % MOD;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3700](https://leetcode.cn/problems/number-of-zigzag-arrays-ii/description/) · [LeetCode #3700](https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/)。
