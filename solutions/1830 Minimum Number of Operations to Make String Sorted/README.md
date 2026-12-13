# [1830. 使字符串有序的最少操作次数 (Minimum Number of Operations to Make String Sorted)](https://leetcode.cn/problems/minimum-number-of-operations-to-make-string-sorted/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`字符串`、`组合数学`、`计数`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-operations-to-make-string-sorted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/description/) | 源码：[JavaScript](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.js) · [Go](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.go) · [Rust](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> （<strong>下标从 0 开始</strong>）。你需要对 <code>s</code> 执行以下操作直到它变为一个有序字符串：</p>

<ol>
	<li>找到 <strong>最大下标</strong> <code>i</code> ，使得 <code>1 &lt;= i &lt; s.length</code> 且 <code>s[i] &lt; s[i - 1]</code> 。</li>
	<li>找到 <strong>最大下标</strong> <code>j</code> ，使得 <code>i &lt;= j &lt; s.length</code> 且对于所有在闭区间 <code>[i, j]</code> 之间的 <code>k</code> 都有 <code>s[k] &lt; s[i - 1]</code> 。</li>
	<li>交换下标为 <code>i - 1</code>​​​​ 和 <code>j</code>​​​​ 处的两个字符。</li>
	<li>将下标 <code>i</code> 开始的字符串后缀反转。</li>
</ol>

<p>请你返回将字符串变成有序的最少操作次数。由于答案可能会很大，请返回它对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "cba"
<b>输出：</b>5
<b>解释：</b>模拟过程如下所示：
操作 1：i=2，j=2。交换 s[1] 和 s[2] 得到 s="cab" ，然后反转下标从 2 开始的后缀字符串，得到 s="cab" 。
操作 2：i=1，j=2。交换 s[0] 和 s[2] 得到 s="bac" ，然后反转下标从 1 开始的后缀字符串，得到 s="bca" 。
操作 3：i=2，j=2。交换 s[1] 和 s[2] 得到 s="bac" ，然后反转下标从 2 开始的后缀字符串，得到 s="bac" 。
操作 4：i=1，j=1。交换 s[0] 和 s[1] 得到 s="abc" ，然后反转下标从 1 开始的后缀字符串，得到 s="acb" 。
操作 5：i=2，j=2。交换 s[1] 和 s[2] 得到 s="abc" ，然后反转下标从 2 开始的后缀字符串，得到 s="abc" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "aabaa"
<b>输出：</b>2
<b>解释：</b>模拟过程如下所示：
操作 1：i=3，j=4。交换 s[2] 和 s[4] 得到 s="aaaab" ，然后反转下标从 3 开始的后缀字符串，得到 s="aaaba" 。
操作 2：i=4，j=4。交换 s[3] 和 s[4] 得到 s="aaaab" ，然后反转下标从 4 开始的后缀字符串，得到 s="aaaab" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "cdbea"
<b>输出：</b>63</pre>

<p><strong>示例 4：</strong></p>

<pre><b>输入：</b>s = "leetcodeleetcodeleetcode"
<b>输出：</b>982157772
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3000</code></li>
	<li><code>s</code>​ 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 排列组合 + 预处理

> **思考**
>
> 一次操作是变成上一个字典序排列，问要多少次才能变成最小排列，即有多少个排列严格小于 $s$。 $|s|\le 3000$，不能枚举排列。
>
> 从左到右看每一位：比 $s[i]$ 更小的字母放在该位时，后面是剩余字母的多重排列。用预处理的阶乘与逆元在模 $10^9+7$ 下计算 $m\times(n-i-1)!/\prod n_c!$，再从计数中去掉当前字母。各位贡献之和即为答案。

题目中的操作实际上是求当前排列的上一个字典序排列，因此，我们只需要求出比当前排列小的排列的数量，就是答案。

这里我们需要考虑一个问题，给定每一种字母的频率，我们可以构造出多少种不同的排列？

假设总共有 $n$ 个字母，其中字母 $a$ 有 $n_1$ 个，字母 $b$ 有 $n_2$ 个，字母 $c$ 有 $n_3$ 个，那么我们可以构造出 $\frac{n!}{n_1! \times n_2! \times n_3!}$ 种不同的排列。其中 $n=n_1+n_2+n_3$。

我们可以通过预处理的方式，预先计算出所有的阶乘 $f$ 和阶乘的逆元 $g$。其中阶乘的逆元可以通过费马小定理求得。

接下来，我们从左到右遍历字符串 $s$，对于每一个位置 $i$，我们需要求出当前总共有多少个比 $s[i]$ 小的字母，记为 $m$。那么，我们可以构造出 $m \times \frac{(n - i - 1)!}{n_1! \times n_2! \cdots \times n_k!}$ 种不同的排列，其中 $k$ 为字母的种类数，累加到答案中。接下来，我们将 $s[i]$ 的频率减一，继续遍历下一个位置。

遍历完整个字符串后，即可得到答案。注意答案的取模操作。

时间复杂度 $O(nk)$，空间复杂度 $O(n)$。其中 $n$ 和 $k$ 分别为字符串的长度和字母的种类数。

## Solution Explanation (English)

### Solution 1: Counting + Permutation and Combination + Preprocessing

> **Thinking**
>
> One operation moves to the previous permutation, so the answer is the number of permutations strictly smaller than $s$. With $|s|\le 3000$ we cannot list them.
>
> At each position, any smaller letter there followed by any permutation of the remaining multiset is a smaller string. Precomputed factorials and inverses evaluate $m\times(n-i-1)!/\prod n_c!$ modulo $10^9+7$; then decrement the current letter's count. The sum of these contributions is the answer.

The operation in the problem is actually to find the previous permutation in lexicographical order of the current permutation. Therefore, we only need to find the number of permutations smaller than the current permutation, which is the answer.

Here we need to consider a problem: given the frequency of each letter, how many different permutations can we construct?

Suppose there are a total of $n$ letters, among which there are $n_1$ letters $a$, $n_2$ letters $b$, and $n_3$ letters $c$. Then we can construct $\frac{n!}{n_1! \times n_2! \times n_3!}$ different permutations. Where $n=n_1+n_2+n_3$.

We can pre-calculate all factorials $f$ and the inverse of the factorials $g$ through preprocessing. The inverse of the factorial can be obtained through Fermat's little theorem.

Next, we traverse the string $s$ from left to right. For each position $i$, we need to find out how many letters are smaller than $s[i]$, denoted as $m$. Then, we can construct $m \times \frac{(n - i - 1)!}{n_1! \times n_2! \cdots \times n_k!}$ different permutations, where $k$ is the number of types of letters, and add them to the answer. Next, we reduce the frequency of $s[i]$ by one and continue to traverse the next position.

After traversing the entire string, we can get the answer. Note the modulo operation of the answer.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ and $k$ are the length of the string and the number of types of letters, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["预处理模 10⁹+7 阶乘与逆元, 统计字符频次 cnt"]) --> A["从左到右遍历 s[i]"]
    A --> B["统计小于 s[i] 的剩余字符数 m"]
    B --> C["累加多重排列数 m × (n-i-1)! / ∏cnt[c]!"]
    C --> D["当前字符频次 cnt[s[i]] 减 1"]
    D --> A
    A -->|"遍历结束"| Z(["返回取模后的累加和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1830 Minimum Number of Operations to Make String Sorted.js](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var makeStringSorted = function(s) {
  const MOD = 1e9 + 7;
  const length = s.length;
  const factorials = new Array(length + 1).fill(1n);
  const inverses = new Array(length + 1).fill(1n);

  for (let i = 2; i <= length; i++) {
    factorials[i] = (factorials[i - 1] * BigInt(i)) % BigInt(MOD);
  }

  for (let i = 1; i <= length; i++) {
    inverses[i] = modInverse(factorials[i], BigInt(MOD));
  }

  let result = 0n;
  const charCounts = new Array(26).fill(0);
  for (let i = length - 1; i >= 0; i--) {
    const charIndex = s.charCodeAt(i) - 97;
    charCounts[charIndex]++;
    let smallerChars = 0;
    for (let j = 0; j < charIndex; j++) {
      smallerChars += charCounts[j];
    }
    let totalPermutations = factorials[length - i - 1];
    for (const count of charCounts) {
      totalPermutations = (totalPermutations * inverses[count]) % BigInt(MOD);
    }
    result = (result + BigInt(smallerChars) * totalPermutations) % BigInt(MOD);
  }

  return Number(result);

  function modInverse(a, m) {
    const m0 = m;
    let q;
    let x0 = 0n;
    let x1 = 1n;
    while (a > 1n) {
      q = a / m;
      [a, m] = [m, a % m];
      [x0, x1] = [x1 - q * x0, x0];
    }
    return x1 < 0n ? x1 + m0 : x1;
  }

  function combinations(n, k) {
    if (k < 0 || k > n) return 0n;
    return (factorials[n] * inverses[k] % BigInt(MOD)) * inverses[n - k] % BigInt(MOD);
  }
};
```

### Go

> 源码：[1830 Minimum Number of Operations to Make String Sorted.go](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/description/

const n = 3010
const mod = 1e9 + 7

var f = make([]int, n)
var g = make([]int, n)

func qmi(a, k int) int {
	res := 1
	for k != 0 {
		if k&1 == 1 {
			res = res * a % mod
		}
		k >>= 1
		a = a * a % mod
	}
	return res
}

func init() {
	f[0], g[0] = 1, 1
	for i := 1; i < n; i++ {
		f[i] = f[i-1] * i % mod
		g[i] = qmi(f[i], mod-2)
	}
}

func makeStringSorted(s string) (ans int) {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	for i, c := range s {
		m := 0
		for j := int(c-'a') - 1; j >= 0; j-- {
			m += cnt[j]
		}
		t := m * f[len(s)-i-1] % mod
		for _, v := range cnt {
			t = t * g[v] % mod
		}
		ans = (ans + t + mod) % mod
		cnt[c-'a']--
	}
	return
}
```

### Rust

> 源码：[1830 Minimum Number of Operations to Make String Sorted.rs](./1830%20Minimum%20Number%20of%20Operations%20to%20Make%20String%20Sorted.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/description/

impl Solution {
    pub fn make_string_sorted(s: String) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1830](https://leetcode.cn/problems/minimum-number-of-operations-to-make-string-sorted/description/) · [LeetCode #1830](https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/description/)。
