# [3881. 恰好看到 K 个人的方向选择 (Direction Assignments with Exactly K Visible People)](https://leetcode.cn/problems/direction-assignments-with-exactly-k-visible-people/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/direction-assignments-with-exactly-k-visible-people/description/) · [LeetCode 英文题面](https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/) | 源码：[JavaScript](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.js) · [Go](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.go) · [Rust](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.rs)

## 题目描述

<p>给你三个整数 <code>n</code>、<code>pos</code> 和 <code>k</code>。</p>

<p>有 <code>n</code> 个人排成一排，下标从 0 到 <code>n - 1</code>。每个人 <strong>独立地</strong> 选择一个方向：</p>

<ul>
	<li><code>'L'</code>：只对他们 <strong>右边</strong> 的人 <strong>可见</strong></li>
	<li><code>'R'</code>：只对他们 <strong>左边</strong> 的人 <strong>可见</strong></li>
</ul>
位于下标 <code>pos</code> 的人看其他人的方式如下：

<ul>
	<li>一个 <code>i &lt; pos</code> 的人可见当且仅当他们选择 <code>'L'</code>。</li>
	<li>一个 <code>i &gt; pos</code> 的人可见当且仅当他们选择 <code>'R'</code>。</li>
</ul>

<p>返回可能的方向分配数量，使得位于下标 <code>pos</code> 的人 <strong>恰好</strong> 看到 <code>k</code> 个人。</p>

<p>由于答案可能很大，请将其对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, pos = 1, k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 在 <code>pos = 1</code> 的左侧，下标 2 在 <code>pos = 1</code> 的右侧。</li>
	<li>为了看到 <code>k = 0</code> 个人，下标 0 必须选择 <code>'R'</code>，且下标 2 必须选择 <code>'L'</code>，这样两人都不可见。</li>
	<li>位于下标 1 的人可以选择 <code>'L'</code> 或 <code>'R'</code>，因为这不会影响计数。因此，答案是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, pos = 2, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标 0 和下标 1 在 <code>pos = 2</code> 的左侧，右侧没有下标。</li>
	<li>为了看到 <code>k = 1</code> 个人，下标 0 或下标 1 中必须恰好有一个选择 <code>'L'</code>，另一个必须选择 <code>'R'</code>。</li>
	<li>有 2 种方法可以选择哪个下标从左侧可见。</li>
	<li>位于下标 2 的人可以选择 <code>'L'</code> 或 <code>'R'</code>，因为这不会影响计数。因此，答案是 <code>2 + 2 = 4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1, pos = 0, k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>pos = 0</code> 的左侧或右侧没有下标。</li>
	<li>为了看到 <code>k = 0</code> 个人，不需要额外的条件。</li>
	<li>位于下标 0 的人可以选择 <code>'L'</code> 或 <code>'R'</code>。因此，答案是 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= pos, k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 枚举

> **思考**
>
> 每人选 L/R，使位置 $\textit{pos}$ 恰好看见 $k$ 人。 $n \le 10^5$，枚举 $2^n$ 不可行。
>
> 左边可见当且仅当选 L，右边可见当且仅当选 R，与 $\textit{pos}$ 自己的朝向无关； $\textit{pos}$ 仍有两种选法。
>
> 枚举左边可见人数 $a$，则右边需 $k-a$，方案为 $2\binom{\textit{pos}}{a}\binom{n-\textit{pos}-1}{k-a}$。
>
> 预处理阶乘与逆元以 $O(1)$ 取组合数。

位置 $\textit{pos}$ 左边有 $\textit{pos}$ 个人，右边有 $n - \textit{pos} - 1$ 个人。

我们枚举左边可见的人数 $a$，则右边可见的人数为 $b = k - a$。如果 $a$ 和 $b$ 都合法，那么答案增加 $2 \cdot \binom{\textit{pos}}{a} \cdot \binom{n - \textit{pos} - 1}{b}$。其中 $2$ 是因为位于下标 $\textit{pos}$ 的人可以选择 'L' 或 'R'。

对于组合数 $\binom{n}{k}$，我们可以预处理阶乘和逆元来快速计算。

时间复杂度 $O(n)$。其中 $n$ 是输入的整数 $n$。空间复杂度 $O(n)$ 用于存储阶乘和逆元。

## Solution Explanation (English)

### Solution 1: Combinatorics + Enumeration

> **Thinking**
>
> Each person chooses L or R so that index $\textit{pos}$ sees exactly $k$ people. $n \le 10^5$ forbids $2^n$ assignments.
>
> A left person is visible iff they chose L, a right person iff they chose R, independent of $\textit{pos}$'s own facing; $\textit{pos}$ still has two choices.
>
> Enumerate $a$ visible people on the left; the right then needs $k-a$, contributing $2\binom{\textit{pos}}{a}\binom{n-\textit{pos}-1}{k-a}$.
>
> Factorials and inverses make each binomial $O(1)$.

There are $\textit{pos}$ people to the left of position $\textit{pos}$, and $n - \textit{pos} - 1$ people to the right.

We enumerate the number of visible people on the left, $a$, so the number of visible people on the right is $b = k - a$. If both $a$ and $b$ are valid, the answer increases by $2 \cdot \binom{\textit{pos}}{a} \cdot \binom{n - \textit{pos} - 1}{b}$. The factor of $2$ comes from the fact that the person at index $\textit{pos}$ can face either 'L' or 'R'.

For the binomial coefficient $\binom{n}{k}$, we can precompute factorials and modular inverses for fast calculation.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the input integer $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, pos, k"]) --> A["预处理阶乘数组 f 与模逆元数组 g (模 10^9+7)"]
    A --> B["枚举左侧可见人数 a = 0 到 k，右侧需可见 k - a 人"]
    B --> C["位置 pos 自身朝向有 2 种选法，累计 2 × C(pos,a) × C(n-pos-1,k-a)"]
    C --> B
    B -->|"枚举结束"| Z(["返回总方案数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3881 Direction Assignments with Exactly K Visible People.js](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/
 */

const N = 100001;
const MOD = 1000000007n;
const f = Array(N).fill(0n);
const g = Array(N).fill(0n);
function qmi(a, k, p) {
    let res = 1n;
    while(k > 0n){
        if (k & 1n) res = res * a % p;
        k >>= 1n;
        a = a * a % p;
    }
    return res;
}
f[0] = 1n;
g[0] = 1n;
for(let i = 1; i < N; i++){
    f[i] = f[i - 1] * BigInt(i) % MOD;
    g[i] = qmi(f[i], MOD - 2n, MOD);
}
function comb(n, k) {
    return f[n] * g[k] % MOD * g[n - k] % MOD;
}
/**
 * @param {number} n
 * @param {number} pos
 * @param {number} k
 * @return {number}
 */
function countVisiblePeople(n, pos, k) {
    const l = pos, r = n - pos - 1;
    let ans = 0n;
    for(let a = 0; a <= Math.min(k, l); a++){
        const b = k - a;
        if (b <= r) {
            ans = (ans + 2n * comb(l, a) % MOD * comb(r, b) % MOD) % MOD;
        }
    }
    return Number(ans);
}
```

### Go

> 源码：[3881 Direction Assignments with Exactly K Visible People.go](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.go)

```go
// @desc see:https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/

const N = 100001
const MOD = 1e9 + 7

var f = make([]int, N)
var g = make([]int, N)

func qmi(a, k, p int) int {
	res := 1
	for k != 0 {
		if k&1 == 1 {
			res = res * a % p
		}
		k >>= 1
		a = a * a % p
	}
	return res
}

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < N; i++ {
		f[i] = f[i-1] * i % MOD
		g[i] = qmi(f[i], MOD-2, MOD)
	}
}

func comb(n, k int) int {
	return f[n] * g[k] % MOD * g[n-k] % MOD
}

func countVisiblePeople(n int, pos int, k int) int {
	l, r := pos, n-pos-1
	ans := 0

	for a := 0; a <= min(k, l); a++ {
		b := k - a
		if b <= r {
			ans = (ans + 2*comb(l, a)%MOD*comb(r, b)%MOD) % MOD
		}
	}
	return ans
}
```

### Rust

> 源码：[3881 Direction Assignments with Exactly K Visible People.rs](./3881%20Direction%20Assignments%20with%20Exactly%20K%20Visible%20People.rs)

```rust
// @desc see:https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/

impl Solution {
    pub fn count_visible_people(n: i32, _pos: i32, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = (n - 1) as i64;
        let k = k as i64;
        if k < 0 || k > m {
            return 0;
        }
        let k = k.min(m - k);
        let mut num = 1i64;
        let mut den = 1i64;
        for i in 0..k {
            num = num * (m - i) % MOD;
            den = den * (i + 1) % MOD;
        }
        let mut exp = MOD - 2;
        let mut base = den;
        let mut inv = 1i64;
        while exp > 0 {
            if exp & 1 == 1 {
                inv = inv * base % MOD;
            }
            base = base * base % MOD;
            exp >>= 1;
        }
        (2 * num % MOD * inv % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3881](https://leetcode.cn/problems/direction-assignments-with-exactly-k-visible-people/description/) · [LeetCode #3881](https://leetcode.com/problems/direction-assignments-with-exactly-k-visible-people/description/)。
