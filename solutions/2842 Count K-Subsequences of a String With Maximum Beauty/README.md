# [2842. 统计一个字符串的 k 子序列美丽值最大的数目 (Count K-Subsequences of a String With Maximum Beauty)](https://leetcode.cn/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`数学`、`字符串`、`组合数学`、`排序`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/) | 源码：[JavaScript](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.js) · [Go](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.go) · [Rust](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。</p>

<p><strong>k 子序列</strong>指的是 <code>s</code>&nbsp;的一个长度为 <code>k</code>&nbsp;的 <strong>子序列</strong>&nbsp;，且所有字符都是 <strong>唯一</strong>&nbsp;的，也就是说每个字符在子序列里只出现过一次。</p>

<p>定义&nbsp;<code>f(c)</code>&nbsp;为字符 <code>c</code>&nbsp;在 <code>s</code>&nbsp;中出现的次数。</p>

<p>k 子序列的 <strong>美丽值</strong>&nbsp;定义为这个子序列中每一个字符 <code>c</code>&nbsp;的&nbsp;<code>f(c)</code>&nbsp;之 <strong>和</strong>&nbsp;。</p>

<p>比方说，<code>s = "abbbdd"</code>&nbsp;和&nbsp;<code>k = 2</code>&nbsp;，我们有：</p>

<ul>
	<li><code>f('a') = 1</code>, <code>f('b') = 3</code>, <code>f('d') = 2</code></li>
	<li><code>s</code>&nbsp;的部分 k 子序列为：
	<ul>
		<li><code>"<em><strong>ab</strong></em>bbdd"</code> -&gt; <code>"ab"</code>&nbsp;，美丽值为&nbsp;<code>f('a') + f('b') = 4</code></li>
		<li><code>"<em><strong>a</strong></em>bbb<em><strong>d</strong></em>d"</code> -&gt; <code>"ad"</code>&nbsp;，美丽值为&nbsp;<code>f('a') + f('d') = 3</code></li>
		<li><code>"a<em><strong>b</strong></em>bb<em><strong>d</strong></em>d"</code> -&gt; <code>"bd"</code>&nbsp;，美丽值为&nbsp;<code>f('b') + f('d') = 5</code></li>
	</ul>
	</li>
</ul>

<p>请你返回一个整数，表示所有 <strong>k 子序列&nbsp;</strong>里面 <strong>美丽值 </strong>是&nbsp;<strong>最大值</strong>&nbsp;的子序列数目。由于答案可能很大，将结果对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后返回。</p>

<p>一个字符串的子序列指的是从原字符串里面删除一些字符（也可能一个字符也不删除），不改变剩下字符顺序连接得到的新字符串。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>f(c)</code> 指的是字符&nbsp;<code>c</code>&nbsp;在字符串&nbsp;<code>s</code>&nbsp;的出现次数，不是在 k 子序列里的出现次数。</li>
	<li>两个 k 子序列如果有任何一个字符在原字符串中的下标不同，则它们是两个不同的子序列。所以两个不同的 k 子序列可能产生相同的字符串。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "bcca", k = 2
<b>输出：</b>4
<b>解释：</b><span style="white-space: normal">s 中我们有 f('a') = 1 ，f('b') = 1 和 f('c') = 2 。</span>
s 的 k 子序列为：
<u><strong>bc</strong></u>ca ，美丽值为 f('b') + f('c') = 3
<u><strong>b</strong></u>c<u><strong>c</strong></u>a ，美丽值为 f('b') + f('c') = 3
<u><strong>b</strong></u>cc<u><strong>a</strong></u> ，美丽值为 f('b') + f('a') = 2
b<u><strong>c</strong></u>c<u><strong>a</strong></u><strong> </strong>，美丽值为 f('c') + f('a') = 3
bc<u><strong>ca</strong></u> ，美丽值为 f('c') + f('a') = 3
总共有 4 个 k 子序列美丽值为最大值 3 。
所以答案为 4 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "abbcd", k = 4
<b>输出：</b>2
<b>解释：</b><span style="white-space: normal">s 中我们有 f('a') = 1 ，f('b') = 2&nbsp;，f('c') = 1&nbsp;和</span> f('d') = 1 。
s 的 k 子序列为：
<u><strong>ab</strong></u>b<u><strong>cd</strong></u> ，美丽值为 f('a') + f('b') + f('c') + f('d') = 5
<u><span style="white-space: normal;"><b>a</b></span></u>b<u><strong>bcd</strong></u> ，美丽值为 f('a') + f('b') + f('c') + f('d') = 5 
总共有 2 个 k 子序列美丽值为最大值 5 。
所以答案为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 组合数学

> **思考**
>
> 美丽值是子序列中各字符频次之和，且字符须互异。应优先选用频次最高的若干字符。将频次降序排列，严格大于第 $k$ 大频次的字符必须全选；并列在阈值上的字符用组合数从中选满剩余名额，再乘以该频次的幂。

我们先用哈希表 $f$ 统计字符串 $s$ 中每个字符的出现次数，即 $f[c]$ 表示字符 $c$ 在字符串 $s$ 中出现的次数。

由于 $k$ 子序列是字符串 $s$ 中一个长度为 $k$ 的子序列，且字符唯一，因此，如果 $f$ 中不同字符的个数小于 $k$，那么不存在 $k$ 子序列，直接返回 $0$ 即可。

否则，要使得 $k$ 子序列的美丽值最大，我们需要尽可能地让美丽值大的字符尽可能地多地出现在 $k$ 子序列中。因此，我们可以对 $f$ 中的值进行倒序排序，得到一个数组 $vs$。

我们记数组 $vs$ 第 $k$ 个字符的出现次数为 $\textit{val}$，一共有 $x$ 个字符出现的次数为 $\textit{val}$。

那么我们先找出出现次数大于 $\textit{val}$ 的字符，将每个字符出现的次数相乘，得到初始答案 $\textit{ans}$，剩余的需要选取的字符个数更新为 $k$。我们需要从 $x$ 个字符中选取 $k$ 个字符，因此答案需要乘上组合数 $C_x^k$，最后再乘上 $\textit{val}^k$，即 $\textit{ans} = \textit{ans} \times C_x^k \times \textit{val}^k$。

注意，这里需要用到快速幂，以及取模操作。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $\Sigma$ 是字符集。本题中字符集为小写字母，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Greedy + Combinatorial Mathematics

> **Thinking**
>
> Beauty is the sum of frequencies of $k$ distinct characters. The largest frequencies should be chosen. After sorting frequencies decreasingly, every value strictly above the $k$-th must be taken; characters tied at that threshold are chosen by a binomial coefficient and contribute that frequency to the power of the remaining slots.

First, we use a hash table $f$ to count the occurrence of each character in the string $s$, i.e., $f[c]$ represents the number of times character $c$ appears in the string $s$.

Since a $k$-subsequence is a subsequence of length $k$ in the string $s$ with unique characters, if the number of different characters in $f$ is less than $k$, then there is no $k$-subsequence, and we can directly return $0$.

Otherwise, to maximize the beauty value of the $k$-subsequence, we need to make characters with high beauty values appear as much as possible in the $k$-subsequence. Therefore, we can sort the values in $f$ in reverse order to get an array $vs$.

We denote the occurrence of the $k$th character in the array $vs$ as $\textit{val}$, and there are $x$ characters with an occurrence of $\textit{val}$.

Then we first find out the characters with occurrences greater than $\textit{val}$, multiply the occurrences of each character to get the initial answer $\textit{ans}$, and update the remaining number of characters to be selected to $k$. We need to select $k$ characters from $x$ characters, so the answer needs to be multiplied by the combination number $C_x^k$, and finally multiplied by $\textit{val}^k$, i.e., $\textit{ans} = \textit{ans} \times C_x^k \times \textit{val}^k$.

Note that we need to use fast power and modulo operations here.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ is the character set. In this problem, the character set is lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与 k"]) --> A["统计各字符频次 f，若非零字符数 小于 k 则返回 0"]
    A --> B["将频次降序排列，确定第 k 大的阈值 val"]
    B --> C["统计严格大于 val 的个数 num 以及等于 val 的个数 c"]
    C --> D["严格大于部分全部必选，连乘其频次到 ans"]
    D --> E["剩余名额 k - num 从 c 个中用组合数 C(c, k-num) 选出"]
    E --> F["再乘以 val 的 (k - num) 次幂并取模"]
    F --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2842 Count K-Subsequences of a String With Maximum Beauty.js](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function countKSubsequencesWithMaxBeauty(s, k) {
    const f = new Array(26).fill(0);
    let cnt = 0;
    for (const c of s){
        const i = c.charCodeAt(0) - 97;
        if (++f[i] === 1) {
            ++cnt;
        }
    }
    if (cnt < k) {
        return 0;
    }
    const mod = BigInt(10 ** 9 + 7);
    const vs = f.filter((v)=>v > 0).sort((a, b)=>b - a);
    const val = vs[k - 1];
    const x = vs.filter((v)=>v === val).length;
    let ans = 1n;
    for (const v of vs){
        if (v === val) {
            break;
        }
        --k;
        ans = ans * BigInt(v) % mod;
    }
    const c = new Array(x + 1).fill(0).map(()=>new Array(k + 1).fill(0));
    for(let i = 0; i <= x; ++i){
        c[i][0] = 1;
        for(let j = 1; j <= Math.min(i, k); ++j){
            c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % Number(mod);
        }
    }
    const qpow = (a, n)=>{
        let ans = 1n;
        for(; n; n >>>= 1){
            if (n & 1) {
                ans = ans * a % BigInt(mod);
            }
            a = a * a % BigInt(mod);
        }
        return ans;
    };
    ans = ans * BigInt(c[x][k]) % mod * qpow(BigInt(val), k) % mod;
    return Number(ans);
}
```

### Go

> 源码：[2842 Count K-Subsequences of a String With Maximum Beauty.go](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.go)

```go
// @desc see:https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/

func countKSubsequencesWithMaxBeauty(s string, k int) int {
	f := [26]int{}
	cnt := 0
	for _, c := range s {
		f[c-'a']++
		if f[c-'a'] == 1 {
			cnt++
		}
	}
	if cnt < k {
		return 0
	}
	vs := []int{}
	for _, x := range f {
		if x > 0 {
			vs = append(vs, x)
		}
	}
	sort.Slice(vs, func(i, j int) bool {
		return vs[i] > vs[j]
	})
	const mod int = 1e9 + 7
	ans := 1
	val := vs[k-1]
	x := 0
	for _, v := range vs {
		if v == val {
			x++
		}
	}
	for _, v := range vs {
		if v == val {
			break
		}
		k--
		ans = ans * v % mod
	}
	c := make([][]int, x+1)
	for i := range c {
		c[i] = make([]int, x+1)
		c[i][0] = 1
		for j := 1; j <= i; j++ {
			c[i][j] = (c[i-1][j-1] + c[i-1][j]) % mod
		}
	}
	qpow := func(a, n int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	ans = (ans * c[x][k] % mod) * qpow(val, k) % mod
	return ans
}
```

### Rust

> 源码：[2842 Count K-Subsequences of a String With Maximum Beauty.rs](./2842%20Count%20K-Subsequences%20of%20a%20String%20With%20Maximum%20Beauty.rs)

```rust
// @desc see:https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/

impl Solution {
    pub fn count_k_subsequences_with_max_beauty(s: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let mut f = [0i64; 26];
        let mut cnt = 0;
        for b in s.bytes() {
            let idx = (b - b'a') as usize;
            if f[idx] == 0 {
                cnt += 1;
            }
            f[idx] += 1;
        }
        if cnt < k {
            return 0;
        }
        let mut vs: Vec<i64> = f.into_iter().filter(|&x| x > 0).collect();
        vs.sort_unstable_by(|a, b| b.cmp(a));

        let mut k = k as usize;
        let val = vs[k - 1];
        let x = vs.iter().filter(|&&v| v == val).count();
        let mut ans = 1i64;
        for &v in &vs {
            if v == val {
                break;
            }
            k -= 1;
            ans = ans * v % MOD;
        }

        let mut c = vec![vec![0i64; x + 1]; x + 1];
        for i in 0..=x {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
            }
        }
        ans = (ans * c[x][k] % MOD) * qpow(val, k as i64) % MOD;
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2842](https://leetcode.cn/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/) · [LeetCode #2842](https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/)。
