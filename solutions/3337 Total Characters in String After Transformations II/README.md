# [3337. 字符串转换后的长度 II (Total Characters in String After Transformations II)](https://leetcode.cn/problems/total-characters-in-string-after-transformations-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`动态规划`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/total-characters-in-string-after-transformations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/description/) | 源码：[JavaScript](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.js) · [Go](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.go) · [Rust](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>，一个整数 <code>t</code> 表示要执行的 <strong>转换</strong> 次数，以及一个长度为 26 的数组 <code>nums</code>。每次 <strong>转换</strong> 需要根据以下规则替换字符串 <code>s</code> 中的每个字符：</p>

<ul>
	<li>将 <code>s[i]</code> 替换为字母表中后续的 <code>nums[s[i] - 'a']</code> 个连续字符。例如，如果 <code>s[i] = 'a'</code> 且 <code>nums[0] = 3</code>，则字符 <code>'a'</code> 转换为它后面的 3 个连续字符，结果为 <code>"bcd"</code>。</li>
	<li>如果转换超过了 <code>'z'</code>，则<strong> 回绕 </strong>到字母表的开头。例如，如果 <code>s[i] = 'y'</code> 且 <code>nums[24] = 3</code>，则字符 <code>'y'</code> 转换为它后面的 3 个连续字符，结果为 <code>"zab"</code>。</li>
</ul>

<p>返回<strong> 恰好 </strong>执行 <code>t</code> 次转换后得到的字符串的 <strong>长度</strong>。</p>

<p>由于答案可能非常大，返回其对 <code>10<sup>9</sup> + 7</code> 取余的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcyy", t = 2, nums = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p><strong>第一次转换 (t = 1)</strong></p>
	<ul>
		<li><code>'a'</code> 变为 <code>'b'</code> 因为 <code>nums[0] == 1</code></li>
		<li><code>'b'</code> 变为 <code>'c'</code> 因为 <code>nums[1] == 1</code></li>
		<li><code>'c'</code> 变为 <code>'d'</code> 因为 <code>nums[2] == 1</code></li>
		<li><code>'y'</code> 变为 <code>'z'</code> 因为 <code>nums[24] == 1</code></li>
		<li><code>'y'</code> 变为 <code>'z'</code> 因为 <code>nums[24] == 1</code></li>
		<li>第一次转换后的字符串为: <code>"bcdzz"</code></li>
	</ul>
	</li>
	<li>
	<p><strong>第二次转换 (t = 2)</strong></p>
	<ul>
		<li><code>'b'</code> 变为 <code>'c'</code> 因为 <code>nums[1] == 1</code></li>
		<li><code>'c'</code> 变为 <code>'d'</code> 因为 <code>nums[2] == 1</code></li>
		<li><code>'d'</code> 变为 <code>'e'</code> 因为 <code>nums[3] == 1</code></li>
		<li><code>'z'</code> 变为 <code>'ab'</code> 因为 <code>nums[25] == 2</code></li>
		<li><code>'z'</code> 变为 <code>'ab'</code> 因为 <code>nums[25] == 2</code></li>
		<li>第二次转换后的字符串为: <code>"cdeabab"</code></li>
	</ul>
	</li>
	<li>
	<p><strong>字符串最终长度：</strong> 字符串为 <code>"cdeabab"</code>，长度为 7 个字符。</p>
	</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "azbk", t = 1, nums = [2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>
	<p><strong>第一次转换 (t = 1)</strong></p>
	<ul>
		<li><code>'a'</code> 变为 <code>'bc'</code> 因为 <code>nums[0] == 2</code></li>
		<li><code>'z'</code> 变为 <code>'ab'</code> 因为 <code>nums[25] == 2</code></li>
		<li><code>'b'</code> 变为 <code>'cd'</code> 因为 <code>nums[1] == 2</code></li>
		<li><code>'k'</code> 变为 <code>'lm'</code> 因为 <code>nums[10] == 2</code></li>
		<li>第一次转换后的字符串为: <code>"bcabcdlm"</code></li>
	</ul>
	</li>
	<li>
	<p><strong>字符串最终长度：</strong> 字符串为 <code>"bcabcdlm"</code>，长度为 8 个字符。</p>
	</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>1 &lt;= t &lt;= 10<sup>9</sup></code></li>
	<li><code><font face="monospace">nums.length == 26</font></code></li>
	<li><code><font face="monospace">1 &lt;= nums[i] &lt;= 25</font></code></li>
</ul>

## 解题思路（中文）

### 方法一：矩阵快速幂加速递推

> **思考**
>
> 与 I 不同， $t \le 10^9$，且每个字母变成其后连续 $\textit{nums}[i]$ 个字母。线性递推无法再逐步走 $t$ 步。
>
> 计数向量的一步转移是 $26 \times 26$ 的常矩阵：第 $i$ 行在 $[i+1, i+\textit{nums}[i]]$（模 $26$）处置 $1$。
>
> 对该矩阵做快速幂后左乘初始计数，各维之和即为长度。

我们定义 $f[i][j]$ 表示经过 $i$ 次转换后，字母表中第 $j$ 个字母的个数。初始时 $f[0][j]$ 为字符串 $s$ 中字母表中第 $j$ 个字母的个数。

由于每一次转换后第 $j$ 个字母的个数，都跟下一次转换有关，转换的次数 $t$ 较大，我们可以使用矩阵快速幂，来加速整个递推过程。

注意，答案可能非常大，我们需要对 $10^9 + 7$ 取模。

时间复杂度 $O(n + |\Sigma|^3 \log t)$，空间复杂度 $O(|\Sigma|^2)$。其中 $|\Sigma|$ 为字母表的大小。

## Solution Explanation (English)

### Solution 1: Fast Matrix Exponentiation to Accelerate Recurrence

> **Thinking**
>
> Unlike part I, $t \le 10^9$ and each letter expands into the next $\textit{nums}[i]$ letters. We cannot walk $t$ steps one by one.
>
> One step on the count vector is a fixed $26 \times 26$ matrix: row $i$ has ones on $[i+1, i+\textit{nums}[i]]$ modulo $26$.
>
> Fast exponentiation of that matrix, left-multiplied by the initial counts, yields the final length as the sum of the resulting vector.

We define $f[i][j]$ as the number of times the $j$-th letter appears in the alphabet after $i$ transformations. Initially, $f[0][j]$ corresponds to the frequency of the $j$-th letter in the input string $s$.

Since the frequency of each letter after a transformation affects the next transformation, and the total number of transformations $t$ can be large, we can accelerate this recurrence process using fast matrix exponentiation.

Note that the result can be very large, so we take modulo $10^9 + 7$.

The time complexity of this approach is $O(n + |\Sigma|^3 \log t)$, where $n$ is the length of the string and $|\Sigma|$ is the size of the alphabet (in this case, 26). The space complexity is $O(|\Sigma|^2)$, which is the size of the matrix used for matrix multiplication.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, t 与扩张步长数组 nums"]) --> A["统计 s 的 26 维字母初始频次向量 cnt"]
    A --> B["构造 26x26 转移矩阵 M：第 i 行后连续 nums[i] 列置 1"]
    B --> C["利用矩阵快速幂计算 M^t（模 10^9 + 7）"]
    C --> D["将初始频次向量 cnt 左乘矩阵 M^t"]
    D --> Z(["对结果向量 26 维求和并取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3337 Total Characters in String After Transformations II.js](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/description/
 */

/**
 * @param {string} s
 * @param {number} t
 * @param {number[]} nums
 * @return {number}
 */
function lengthAfterTransformations(s, t, nums) {
    const MOD = BigInt(1e9 + 7);
    const M = 26;
    const cnt = Array(M).fill(0);
    for (const c of s){
        cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
    }
    const matrix = Array.from({
        length: M
    }, ()=>Array(M).fill(0));
    for(let i = 0; i < M; i++){
        for(let j = 1; j <= nums[i]; j++){
            matrix[i][(i + j) % M] = 1;
        }
    }
    const matmul = (a, b)=>{
        const n = a.length, p = b.length, q = b[0].length;
        const res = Array.from({
            length: n
        }, ()=>Array(q).fill(0));
        for(let i = 0; i < n; i++){
            for(let k = 0; k < p; k++){
                const aik = BigInt(a[i][k]);
                if (aik !== BigInt(0)) {
                    for(let j = 0; j < q; j++){
                        const product = aik * BigInt(b[k][j]);
                        const sum = BigInt(res[i][j]) + product;
                        res[i][j] = Number(sum % MOD);
                    }
                }
            }
        }
        return res;
    };
    const matpow = (mat, power)=>{
        let res = Array.from({
            length: M
        }, (_, i)=>Array.from({
                length: M
            }, (_, j)=>i === j ? 1 : 0));
        while(power > 0){
            if (power % 2 === 1) res = matmul(res, mat);
            mat = matmul(mat, mat);
            power = Math.floor(power / 2);
        }
        return res;
    };
    const cntMat = [
        cnt.slice()
    ];
    const factor = matpow(matrix, t);
    const result = matmul(cntMat, factor);
    let ans = 0n;
    for (const v of result[0]){
        ans = (ans + BigInt(v)) % MOD;
    }
    return Number(ans);
}
```

### Go

> 源码：[3337 Total Characters in String After Transformations II.go](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.go)

```go
// @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/description/

func lengthAfterTransformations(s string, t int, nums []int) int {
	const MOD = 1e9 + 7
	const M = 26

	cnt := make([]int, M)
	for _, c := range s {
		cnt[int(c-'a')]++
	}

	matrix := make([][]int, M)
	for i := 0; i < M; i++ {
		matrix[i] = make([]int, M)
		for j := 1; j <= nums[i]; j++ {
			matrix[i][(i+j)%M] = 1
		}
	}

	matmul := func(a, b [][]int) [][]int {
		n, p, q := len(a), len(b), len(b[0])
		res := make([][]int, n)
		for i := 0; i < n; i++ {
			res[i] = make([]int, q)
			for k := 0; k < p; k++ {
				if a[i][k] != 0 {
					for j := 0; j < q; j++ {
						res[i][j] = (res[i][j] + a[i][k]*b[k][j]%MOD) % MOD
					}
				}
			}
		}
		return res
	}

	matpow := func(mat [][]int, power int) [][]int {
		res := make([][]int, M)
		for i := 0; i < M; i++ {
			res[i] = make([]int, M)
			res[i][i] = 1
		}
		for power > 0 {
			if power%2 == 1 {
				res = matmul(res, mat)
			}
			mat = matmul(mat, mat)
			power /= 2
		}
		return res
	}

	cntMat := [][]int{make([]int, M)}
	copy(cntMat[0], cnt)

	factor := matpow(matrix, t)
	result := matmul(cntMat, factor)

	ans := 0
	for _, v := range result[0] {
		ans = (ans + v) % MOD
	}
	return ans
}
```

### Rust

> 源码：[3337 Total Characters in String After Transformations II.rs](./3337%20Total%20Characters%20in%20String%20After%20Transformations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn matrix_multiply(lhs: &[[u32; 26]; 26], rhs: &[[u32; 26]; 26]) -> [[u32; 26]; 26] {
        let mut result = [[0; 26]; 26];

        result.iter_mut().zip(lhs).for_each(|(target_row, lhs_row)| {
            for (i, target) in target_row.iter_mut().enumerate() {
                *target = lhs_row.iter().zip(rhs).fold(0, |sum, (&lhs_value, rhs_row)| {
                    (sum + u64::from(lhs_value) * u64::from(rhs_row[i])) % Self::MODULUS
                }) as _;
            }
        });

        result
    }

    fn exp_mod(mut base: [[u32; 26]; 26], mut exponent: u32) -> [[u32; 26]; 26] {
        while exponent & 1 == 0 {
            base = Self::matrix_multiply(&base, &base);
            exponent >>= 1;
        }

        let mut result = base;

        if exponent != 1 {
            let mut base = result;

            loop {
                exponent >>= 1;
                base = Self::matrix_multiply(&base, &base);

                if exponent & 1 != 0 {
                    result = Self::matrix_multiply(&result, &base);

                    if exponent == 1 {
                        break;
                    }
                }
            }
        }

        result
    }

    pub fn length_after_transformations(s: String, t: i32, nums: Vec<i32>) -> i32 {
        let mut base = [[0; 26]; 26];

        for (i, num) in nums.into_iter().enumerate() {
            for row in i + 1..=i + num as usize {
                base[row % 26][i] = 1;
            }
        }

        let matrix = Self::exp_mod(base, t.cast_unsigned());

        let mut counts = [0_u32; 26];

        for c in s.bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        matrix.iter().fold(0, |sum, row| {
            row.iter().zip(&counts).fold(sum, |sum, (&lhs, &rhs)| {
                (sum + u64::from(lhs) * u64::from(rhs)) % Self::MODULUS
            })
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3337](https://leetcode.cn/problems/total-characters-in-string-after-transformations-ii/description/) · [LeetCode #3337](https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/description/)。
