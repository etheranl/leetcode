# [3549. 两个多项式相乘 (Multiply Two Polynomials) 🔒](https://leetcode.cn/problems/multiply-two-polynomials/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/multiply-two-polynomials/description/) · [LeetCode 英文题面](https://leetcode.com/problems/multiply-two-polynomials/description/) | 源码：[JavaScript](./3549%20Multiply%20Two%20Polynomials.js) · [Go](./3549%20Multiply%20Two%20Polynomials.go) · [Rust](./3549%20Multiply%20Two%20Polynomials.rs)

## 题目描述

<p data-end="315" data-start="119">给定两个整数数组&nbsp;<code>poly1</code> 和&nbsp;<code>poly2</code>，其中每个数组中下标&nbsp;<code>i</code>&nbsp;的元素表示多项式中&nbsp;<code>x<sup>i</sup></code>&nbsp;的系数。</p>

<p>设&nbsp;<code>A(x)</code> 和&nbsp;<code>B(x)</code>&nbsp;分别是&nbsp;<code>poly1</code> 和&nbsp;<code>poly2</code>&nbsp;表示的多项式。</p>

<p>返回一个长度为&nbsp;<code>(poly1.length + poly2.length - 1)</code>&nbsp;的整数数组&nbsp;<code>result</code>&nbsp;表示乘积多项式 <code>R(x) = A(x) * B(x)</code>&nbsp;的系数，其中&nbsp;<code>result[i]</code>&nbsp;表示&nbsp;<code>R(x)</code>&nbsp;中 <code>x<sup>i</sup></code>&nbsp;的系数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>poly1 = [3,2,5], poly2 = [1,4]</span></p>

<p><span class="example-io"><b>输出：</b>[3,14,13,20]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>A(x) = 3 + 2x + 5x<sup>2</sup></code> 且&nbsp;<code>B(x) = 1 + 4x</code></li>
	<li><code>R(x) = (3 + 2x + 5x<sup>2</sup>) * (1 + 4x)</code></li>
	<li><code>R(x) = 3 * 1 + (3 * 4 + 2 * 1)x + (2 * 4 + 5 * 1)x<sup>2</sup> + (5 * 4)x<sup>3</sup></code></li>
	<li><code>R(x) = 3 + 14x + 13x<sup>2</sup> + 20x<sup>3</sup></code></li>
	<li>因此，result = <code>[3, 14, 13, 20]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">poly1 = [1,0,-2], poly2 = [-1]</span></p>

<p><span class="example-io"><b>输出：</b>[-1,0,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>A(x) = 1 + 0x - 2x<sup>2</sup></code> 且&nbsp;<code>B(x) = -1</code></li>
	<li><code>R(x) = (1 + 0x - 2x<sup>2</sup>) * (-1)</code></li>
	<li><code>R(x) = -1 + 0x + 2x<sup>2</sup></code></li>
	<li>因此，result = <code>[-1, 0, 2]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>poly1 = [1,5,-3], poly2 = [-4,2,0]</span></p>

<p><span class="example-io"><b>输出：</b>[-4,-18,22,-6,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>A(x) = 1 + 5x - 3x<sup>2</sup></code> 且&nbsp;<code>B(x) = -4 + 2x + 0x<sup>2</sup></code></li>
	<li><code>R(x) = (1 + 5x - 3x<sup>2</sup>) * (-4 + 2x + 0x<sup>2</sup>)</code></li>
	<li><code>R(x) = 1 * -4 + (1 * 2 + 5 * -4)x + (5 * 2 + -3 * -4)x<sup>2</sup> + (-3 * 2)x<sup>3</sup> + 0x<sup>4</sup></code></li>
	<li><code>R(x) = -4 -18x + 22x<sup>2</sup> -6x<sup>3</sup> + 0x<sup>4</sup></code></li>
	<li>因此，result = <code>[-4, -18, 22, -6, 0]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= poly1.length, poly2.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>3</sup> &lt;= poly1[i], poly2[i] &lt;= 10<sup>3</sup></code></li>
	<li><code>poly1</code> 与&nbsp;<code>poly2</code> 至少包含一个非零系数。</li>
</ul>

## 解题思路（中文）

### 方法一：FFT

> **思考**
>
> 朴素双重循环卷积是 $O(|A||B|)$，多项式较长时偏慢。乘积系数是卷积，可变换到点值相乘。
>
> 将长度补到不低于 $|A|+|B|-1$ 的 $2$ 的幂，对两序列做 FFT，逐点相乘后再逆变换，实部四舍五入即得整数系数。

我们可以使用快速傅里叶变换（FFT）来高效地计算两个多项式的乘积。FFT 是一种高效的算法，可以在 $O(n \log n)$ 的时间复杂度内计算多项式的乘积。

具体步骤如下：

1. **补足长度**  将结果长度 $m = |A|+|B|-1$ 向上取最近的 2 的幂 $n$，便于分治 FFT。
2. **FFT 变换**  分别对两条系数序列做正变换（`invert=False`）。
3. **逐点相乘**  对应频域元素相乘。
4. **逆 FFT**  对乘积序列做逆变换（`invert=True`），并把实部四舍五入取整得到最终系数。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是多项式的长度。

## Solution Explanation (English)

### Solution 1: FFT

> **Thinking**
>
> A direct convolution is $O(|A||B|)$ and becomes slow for long polynomials. The product coefficients are a convolution, which is a pointwise product after a Fourier transform.
>
> Pad both sequences to the next power of two that is at least $|A|+|B|-1$, FFT, multiply, invert, and round the real parts.

We can use the Fast Fourier Transform (FFT) to efficiently compute the product of two polynomials. FFT is an efficient algorithm that can compute the product of polynomials in $O(n \log n)$ time complexity.

The specific steps are as follows:

1. **Padding the length** Let the result length be $m = |A|+|B|-1$, and round it up to the nearest power of 2, $n$, to facilitate divide-and-conquer FFT.
2. **FFT transformation** Perform the forward FFT (with `invert=False`) on both coefficient sequences.
3. **Pointwise multiplication** Multiply the corresponding elements in the frequency domain.
4. **Inverse FFT** Perform the inverse FFT (with `invert=True`) on the product sequence, and round the real parts to the nearest integer to obtain the final coefficients.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the polynomials.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多项式系数 poly1 与 poly2"]) --> A{"任一为空或长度过短?"}
    A -->|"是"| B["直接朴素卷积或返回空数组"]
    A -->|"否"| C["将长度补齐至不小于和长的 2 的幂"]
    C --> D["对两序列做正变换 FFT 并逐点相乘"]
    D --> E["执行逆变换 IFFT 并将实部四舍五入"]
    E --> Z(["返回乘积多项式系数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3549 Multiply Two Polynomials.js](./3549%20Multiply%20Two%20Polynomials.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/multiply-two-polynomials/description/
 */

function multiply(poly1, poly2) {
    const n1 = poly1.length, n2 = poly2.length;
    if (!n1 || !n2) return [];
    if (Math.min(n1, n2) <= 64) {
        const m = n1 + n2 - 1, res = new Array(m).fill(0);
        for(let i = 0; i < n1; ++i)for(let j = 0; j < n2; ++j)res[i + j] += poly1[i] * poly2[j];
        return res.map((v)=>Math.round(v));
    }
    let n = 1, m = n1 + n2 - 1;
    while(n < m)n <<= 1;
    const reA = new Float64Array(n);
    const imA = new Float64Array(n);
    for(let i = 0; i < n1; ++i)reA[i] = poly1[i];
    const reB = new Float64Array(n);
    const imB = new Float64Array(n);
    for(let i = 0; i < n2; ++i)reB[i] = poly2[i];
    fft(reA, imA, false);
    fft(reB, imB, false);
    for(let i = 0; i < n; ++i){
        const a = reA[i], b = imA[i], c = reB[i], d = imB[i];
        reA[i] = a * c - b * d;
        imA[i] = a * d + b * c;
    }
    fft(reA, imA, true);
    const out = new Array(m);
    for(let i = 0; i < m; ++i)out[i] = Math.round(reA[i]);
    return out;
}
function fft(re, im, invert) {
    const n = re.length;
    for(let i = 1, j = 0; i < n; ++i){
        let bit = n >> 1;
        for(; j & bit; bit >>= 1)j ^= bit;
        j ^= bit;
        if (i < j) {
            [re[i], re[j]] = [
                re[j],
                re[i]
            ];
            [im[i], im[j]] = [
                im[j],
                im[i]
            ];
        }
    }
    for(let len = 2; len <= n; len <<= 1){
        const ang = 2 * Math.PI / len * (invert ? -1 : 1);
        const wlenCos = Math.cos(ang), wlenSin = Math.sin(ang);
        for(let i = 0; i < n; i += len){
            let wRe = 1, wIm = 0;
            const half = len >> 1;
            for(let j = 0; j < half; ++j){
                const uRe = re[i + j], uIm = im[i + j];
                const vRe0 = re[i + j + half], vIm0 = im[i + j + half];
                const vRe = vRe0 * wRe - vIm0 * wIm;
                const vIm = vRe0 * wIm + vIm0 * wRe;
                re[i + j] = uRe + vRe;
                im[i + j] = uIm + vIm;
                re[i + j + half] = uRe - vRe;
                im[i + j + half] = uIm - vIm;
                const nextWRe = wRe * wlenCos - wIm * wlenSin;
                wIm = wRe * wlenSin + wIm * wlenCos;
                wRe = nextWRe;
            }
        }
    }
    if (invert) {
        for(let i = 0; i < n; ++i){
            re[i] /= n;
            im[i] /= n;
        }
    }
}
```

### Go

> 源码：[3549 Multiply Two Polynomials.go](./3549%20Multiply%20Two%20Polynomials.go)

```go
// @desc see:https://leetcode.com/problems/multiply-two-polynomials/description/

func multiply(poly1 []int, poly2 []int) []int64 {
	if len(poly1) == 0 || len(poly2) == 0 {
		return []int64{}
	}

	m := len(poly1) + len(poly2) - 1
	n := 1
	for n < m {
		n <<= 1
	}

	fa := make([]complex128, n)
	fb := make([]complex128, n)
	for i := 0; i < len(poly1); i++ {
		fa[i] = complex(float64(poly1[i]), 0)
	}
	for i := 0; i < len(poly2); i++ {
		fb[i] = complex(float64(poly2[i]), 0)
	}

	fft(fa, false)
	fft(fb, false)
	for i := 0; i < n; i++ {
		fa[i] *= fb[i]
	}
	fft(fa, true)

	res := make([]int64, m)
	for i := 0; i < m; i++ {
		res[i] = int64(math.Round(real(fa[i])))
	}
	return res
}

func fft(a []complex128, invert bool) {
	n := len(a)
	for i, j := 1, 0; i < n; i++ {
		bit := n >> 1
		for ; j&bit != 0; bit >>= 1 {
			j ^= bit
		}
		j ^= bit
		if i < j {
			a[i], a[j] = a[j], a[i]
		}
	}

	for length := 2; length <= n; length <<= 1 {
		angle := 2 * math.Pi / float64(length)
		if invert {
			angle = -angle
		}
		wlen := cmplx.Rect(1, angle)
		for i := 0; i < n; i += length {
			w := complex(1, 0)
			half := length >> 1
			for j := 0; j < half; j++ {
				u := a[i+j]
				v := a[i+j+half] * w
				a[i+j] = u + v
				a[i+j+half] = u - v
				w *= wlen
			}
		}
	}

	if invert {
		for i := range a {
			a[i] /= complex(float64(n), 0)
		}
	}
}
```

### Rust

> 源码：[3549 Multiply Two Polynomials.rs](./3549%20Multiply%20Two%20Polynomials.rs)

```rust
// @desc see:https://leetcode.com/problems/multiply-two-polynomials/description/

impl Solution {
    pub fn multiply(poly1: Vec<i32>, poly2: Vec<i32>) -> Vec<i64> {
        if poly1.is_empty() || poly2.is_empty() {
            return Vec::new();
        }

        fn fft(a: &mut [(f64, f64)], invert: bool) {
            let n = a.len();
            let mut j = 0usize;
            for i in 1..n {
                let mut bit = n >> 1;
                while (j & bit) != 0 {
                    j ^= bit;
                    bit >>= 1;
                }
                j ^= bit;
                if i < j {
                    a.swap(i, j);
                }
            }

            let mut len = 2usize;
            while len <= n {
                let mut angle = 2.0 * std::f64::consts::PI / (len as f64);
                if invert {
                    angle = -angle;
                }
                let wlen = (angle.cos(), angle.sin());
                let half = len >> 1;
                for i in (0..n).step_by(len) {
                    let mut w = (1.0f64, 0.0f64);
                    for j in 0..half {
                        let u = a[i + j];
                        let b = a[i + j + half];
                        let v = (b.0 * w.0 - b.1 * w.1, b.0 * w.1 + b.1 * w.0);
                        a[i + j] = (u.0 + v.0, u.1 + v.1);
                        a[i + j + half] = (u.0 - v.0, u.1 - v.1);
                        w = (w.0 * wlen.0 - w.1 * wlen.1, w.0 * wlen.1 + w.1 * wlen.0);
                    }
                }
                len <<= 1;
            }

            if invert {
                let inv_n = 1.0 / (n as f64);
                for c in a.iter_mut() {
                    c.0 *= inv_n;
                    c.1 *= inv_n;
                }
            }
        }

        let m = poly1.len() + poly2.len() - 1;
        let n = m.next_power_of_two();
        let mut fa = vec![(0.0f64, 0.0f64); n];
        let mut fb = vec![(0.0f64, 0.0f64); n];
        for (i, &x) in poly1.iter().enumerate() {
            fa[i].0 = x as f64;
        }
        for (i, &x) in poly2.iter().enumerate() {
            fb[i].0 = x as f64;
        }

        fft(&mut fa, false);
        fft(&mut fb, false);
        for i in 0..n {
            let (ar, ai) = fa[i];
            let (br, bi) = fb[i];
            fa[i] = (ar * br - ai * bi, ar * bi + ai * br);
        }
        fft(&mut fa, true);

        (0..m).map(|i| fa[i].0.round() as i64).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3549](https://leetcode.cn/problems/multiply-two-polynomials/description/) · [LeetCode #3549](https://leetcode.com/problems/multiply-two-polynomials/description/)。
