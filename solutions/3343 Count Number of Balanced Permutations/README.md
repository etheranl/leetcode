# [3343. 统计平衡排列的数目 (Count Number of Balanced Permutations)](https://leetcode.cn/problems/count-number-of-balanced-permutations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-balanced-permutations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-balanced-permutations/description/) | 源码：[JavaScript](./3343%20Count%20Number%20of%20Balanced%20Permutations.js) · [Go](./3343%20Count%20Number%20of%20Balanced%20Permutations.go) · [Rust](./3343%20Count%20Number%20of%20Balanced%20Permutations.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>num</code>&nbsp;。如果一个数字字符串的奇数位下标的数字之和与偶数位下标的数字之和相等，那么我们称这个数字字符串是&nbsp;<strong>平衡的</strong>&nbsp;。</p>

<p>请你返回 <code>num</code>&nbsp;<strong>不同排列</strong>&nbsp;中，<strong>平衡</strong>&nbsp;字符串的数目。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>一个字符串的 <strong>排列</strong>&nbsp;指的是将字符串中的字符打乱顺序后连接得到的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "123"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>num</code>&nbsp;的不同排列包括：&nbsp;<code>"123"</code>&nbsp;，<code>"132"</code>&nbsp;，<code>"213"</code> ，<code>"231"</code>&nbsp;，<code>"312"</code>&nbsp;和&nbsp;<code>"321"</code>&nbsp;。</li>
	<li>它们之中，<code>"132"</code> 和&nbsp;<code>"231"</code>&nbsp;是平衡的。所以答案为 2 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "112"</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>num</code>&nbsp;的不同排列包括：<code>"112"</code>&nbsp;，<code>"121"</code>&nbsp;和&nbsp;<code>"211"</code>&nbsp;。</li>
	<li>只有&nbsp;<code>"121"</code>&nbsp;是平衡的。所以答案为 1 。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>num = "12345"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<ul>
	<li><code>num</code>&nbsp;的所有排列都是不平衡的。所以答案为 0 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= num.length &lt;= 80</code></li>
	<li><code>num</code>&nbsp;中的字符只包含数字&nbsp;<code>'0'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 组合数学

> **思考**
>
> 平衡排列要求奇数位数字和等于偶数位。总和为奇数则无解。 $n \le 80$，不能枚举排列，应按数字种类分配到奇偶两位。
>
> $\textit{dfs}(i,j,a,b)$ 表示从数字 $i$ 起，奇数位还需和 $j$、还需 $a$ 个位置，偶数位还需 $b$ 个位置。对数字 $i$ 枚举分给奇数位的个数 $l$，偶数位得 $r=\textit{cnt}[i]-l$。
>
> 方案数乘组合数 $C_a^l C_b^r$，再递归下一种数字。各位独立，组合数避免对相同数字重复计数。

我们首先统计出字符串 $\textit{num}$ 中每个数字出现的次数，记录在数组 $\textit{cnt}$ 中，然后计算出字符串 $\textit{num}$ 的总和 $s$。

如果 $s$ 是奇数，那么 $\textit{num}$ 一定不是平衡的，直接返回 $0$。

接下来，我们定义记忆化搜索函数 $\textit{dfs}(i, j, a, b)$，其中 $i$ 表示当前要从数字 $i$ 开始填充，而 $j$ 表示奇数位剩余待填的数字之和，而 $a$ 和 $b$ 分别表示奇数位和偶数位剩余待填的数字个数。我们记字符串 $\textit{num}$ 的长度为 $n$，那么答案就是 $\textit{dfs}(0, s / 2, n / 2, (n + 1) / 2)$。

在 $\textit{dfs}(i, j, a, b)$ 函数中，我们首先判断是否已经填充完了所有的数字，如果是的话，此时需要满足 $j = 0$ 且 $a = 0$ 且 $b = 0$，若满足这个条件，说明当前的排列是平衡的，返回 $1$，否则返回 $0$。

接下来，我们判断当前奇数位剩余待填的数字个数 $a$ 是否为 $0$ 且 $j > 0$，如果是的话，说明当前的排列不是平衡的，提前返回 $0$。

否则，我们可以枚举当前数字分配给奇数位的数字个数 $l$，那么偶数位的数字个数就是 $r = \textit{cnt}[i] - l$，我们需要满足 $0 \leq r \leq b$ 且 $l \times i \leq j$，然后我们计算出当前的方案数 $t = C_a^l \times C_b^r \times \textit{dfs}(i + 1, j - l \times i, a - l, b - r)$，最后答案就是所有方案数之和。

时间复杂度 $O(|\Sigma|n^2(n + |\Sigma|))$，空间复杂度 $O(n^2|\Sigma|^2)$。其中 $|\Sigma|$ 表示数字的种类数，本题中 $|\Sigma| = 10$。

## Solution Explanation (English)

### Solution 1: Memoization Search + Combinatorial Mathematics

> **Thinking**
>
> A balanced permutation has equal digit sums on odd and even positions. An odd total is impossible. With $n \le 80$ we cannot list permutations; we allocate each digit value to the two sides.
>
> $\textit{dfs}(i,j,a,b)$ starts from digit $i$, still needs odd-position sum $j$, $a$ odd slots, and $b$ even slots. Digit $i$ sends $l$ copies to the odd side and $r=\textit{cnt}[i]-l$ to the even side.
>
> Each split is weighted by $C_a^l C_b^r$ and we recurse to $i+1$. Combinations avoid counting identical digits more than once.

First, we count the occurrences of each digit in the string $\textit{num}$ and record them in the array $\textit{cnt}$, then calculate the total sum $s$ of the string $\textit{num}$.

If $s$ is odd, then $\textit{num}$ cannot be balanced, so we directly return $0$.

Next, we define a memoization search function $\textit{dfs}(i, j, a, b)$, where $i$ represents the current digit to be filled, $j$ represents the remaining sum of digits to be filled in odd positions, and $a$ and $b$ represent the remaining number of digits to be filled in odd and even positions, respectively. Let $n$ be the length of the string $\textit{num}$, then the answer is $\textit{dfs}(0, s / 2, n / 2, (n + 1) / 2)$.

In the function $\textit{dfs}(i, j, a, b)$, we first check if all digits have been filled. If so, we need to ensure that $j = 0$, $a = 0$, and $b = 0$. If these conditions are met, it means the current arrangement is balanced, so we return $1$; otherwise, we return $0$.

Next, we check if the remaining number of digits to be filled in odd positions $a$ is $0$ and $j > 0$. If so, it means the current arrangement is not balanced, so we return $0$ early.

Otherwise, we can enumerate the number of current digits assigned to odd positions $l$, and the number of digits assigned to even positions is $r = \textit{cnt}[i] - l$. We need to ensure $0 \leq r \leq b$ and $l \times i \leq j$. Then we calculate the number of current arrangements $t = C_a^l \times C_b^r \times \textit{dfs}(i + 1, j - l \times i, a - l, b - r)$. Finally, the answer is the sum of all arrangement counts.

The time complexity is $O(|\Sigma|n^2(n + |\Sigma|))$, and the space complexity is $O(n^2|\Sigma|^2)$, where $|\Sigma|$ represents the number of different digits, and in this problem $|\Sigma| = 10$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num"]) --> A["求数字和 sum 与频次 cnt，预处理组合数矩阵 C"]
    A --> B{"sum 为奇数?"}
    B -->|"是"| Z1(["无法平分，返回 0"])
    B -->|"否"| C["定义 dfs(d, s, odd, even) 按数字 0..9 分配奇偶位置"]
    C --> D["枚举数字 d 分给奇数位个数 l，偶数位得 r = cnt[d] - l"]
    D --> E["乘上组合数 C[odd][l] * C[even][r] 并递归下一数字"]
    E --> F["边界：数字分配完时验证剩余和 s = 0"]
    F --> Z2(["返回记忆化搜索结果（模 10^9 + 7）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3343 Count Number of Balanced Permutations.js](./3343%20Count%20Number%20of%20Balanced%20Permutations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-balanced-permutations/description/
 */

const MX = 80;
const MOD = 10 ** 9 + 7;
const c = Array.from({
    length: MX
}, ()=>Array(MX).fill(0));
(function init() {
    c[0][0] = 1;
    for(let i = 1; i < MX; i++){
        c[i][0] = 1;
        for(let j = 1; j <= i; j++){
            c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % MOD;
        }
    }
})();
/**
 * @param {string} num
 * @return {number}
 */
function countBalancedPermutations(num) {
    const cnt = Array(10).fill(0);
    let s = 0;
    for (const ch of num){
        cnt[+ch]++;
        s += +ch;
    }
    if (s % 2 !== 0) {
        return 0;
    }
    const n = num.length;
    const m = Math.floor(n / 2) + 1;
    const f = {};
    const dfs = (i, j, a, b)=>{
        if (i > 9) {
            return (j | a | b) === 0 ? 1 : 0;
        }
        if (a === 0 && j > 0) {
            return 0;
        }
        const key = `${i},${j},${a},${b}`;
        if (key in f) {
            return f[key];
        }
        let ans = 0;
        for(let l = 0; l <= Math.min(cnt[i], a); l++){
            const r = cnt[i] - l;
            if (r >= 0 && r <= b && l * i <= j) {
                const t = Number(BigInt(c[a][l]) * BigInt(c[b][r]) % BigInt(MOD) * BigInt(dfs(i + 1, j - l * i, a - l, b - r)) % BigInt(MOD));
                ans = (ans + t) % MOD;
            }
        }
        f[key] = ans;
        return ans;
    };
    return dfs(0, s / 2, Math.floor(n / 2), Math.floor((n + 1) / 2));
}
```

### Go

> 源码：[3343 Count Number of Balanced Permutations.go](./3343%20Count%20Number%20of%20Balanced%20Permutations.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-balanced-permutations/description/

const (
	MX  = 80
	MOD = 1_000_000_007
)

var c [MX][MX]int

func init() {
	c[0][0] = 1
	for i := 1; i < MX; i++ {
		c[i][0] = 1
		for j := 1; j <= i; j++ {
			c[i][j] = (c[i-1][j] + c[i-1][j-1]) % MOD
		}
	}
}

func countBalancedPermutations(num string) int {
	var cnt [10]int
	s := 0
	for _, ch := range num {
		cnt[ch-'0']++
		s += int(ch - '0')
	}

	if s%2 != 0 {
		return 0
	}

	n := len(num)
	m := n/2 + 1
	f := make([][][][]int, 10)
	for i := range f {
		f[i] = make([][][]int, s/2+1)
		for j := range f[i] {
			f[i][j] = make([][]int, m)
			for k := range f[i][j] {
				f[i][j][k] = make([]int, m+1)
				for l := range f[i][j][k] {
					f[i][j][k][l] = -1
				}
			}
		}
	}

	var dfs func(i, j, a, b int) int
	dfs = func(i, j, a, b int) int {
		if i > 9 {
			if j == 0 && a == 0 && b == 0 {
				return 1
			}
			return 0
		}
		if a == 0 && j > 0 {
			return 0
		}
		if f[i][j][a][b] != -1 {
			return f[i][j][a][b]
		}
		ans := 0
		for l := 0; l <= min(cnt[i], a); l++ {
			r := cnt[i] - l
			if r >= 0 && r <= b && l*i <= j {
				t := c[a][l] * c[b][r] % MOD * dfs(i+1, j-l*i, a-l, b-r) % MOD
				ans = (ans + t) % MOD
			}
		}
		f[i][j][a][b] = ans
		return ans
	}

	return dfs(0, s/2, n/2, (n+1)/2)
}
```

### Rust

> 源码：[3343 Count Number of Balanced Permutations.rs](./3343%20Count%20Number%20of%20Balanced%20Permutations.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-balanced-permutations/description/

impl Solution {
    pub fn count_balanced_permutations(num: String) -> i32 {
        const MX: usize = 81;
        const MOD: i64 = 1_000_000_007;

        let mut c = [[0i64; MX]; MX];
        c[0][0] = 1;
        for i in 1..MX {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % MOD;
            }
        }

        let mut cnt = [0usize; 10];
        let mut s = 0usize;
        for &ch in num.as_bytes() {
            let d = (ch - b'0') as usize;
            cnt[d] += 1;
            s += d;
        }
        if s % 2 != 0 {
            return 0;
        }

        let n = num.len();
        let m = n / 2 + 1;
        let mut memo = vec![vec![vec![vec![-1i64; m + 1]; m]; s / 2 + 1]; 10];

        fn dfs(
            i: usize,
            j: usize,
            a: usize,
            b: usize,
            cnt: &[usize; 10],
            c: &[[i64; MX]; MX],
            memo: &mut [Vec<Vec<Vec<i64>>>],
        ) -> i64 {
            if i > 9 {
                return if j == 0 && a == 0 && b == 0 { 1 } else { 0 };
            }
            if a == 0 && j > 0 {
                return 0;
            }
            if memo[i][j][a][b] != -1 {
                return memo[i][j][a][b];
            }
            let mut ans = 0i64;
            for l in 0..=cnt[i].min(a) {
                let r = cnt[i] - l;
                if r <= b && l * i <= j {
                    let ways = c[a][l] * c[b][r] % MOD;
                    let sub = dfs(i + 1, j - l * i, a - l, b - r, cnt, c, memo);
                    ans = (ans + ways * sub % MOD) % MOD;
                }
            }
            memo[i][j][a][b] = ans;
            ans
        }

        dfs(0, s / 2, n / 2, (n + 1) / 2, &cnt, &c, &mut memo) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3343](https://leetcode.cn/problems/count-number-of-balanced-permutations/description/) · [LeetCode #3343](https://leetcode.com/problems/count-number-of-balanced-permutations/description/)。
