# [2954. 统计感冒序列的数目 (Count the Number of Infection Sequences)](https://leetcode.cn/problems/count-the-number-of-infection-sequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`组合数学`、`费马小定理`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-infection-sequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-infection-sequences/description/) | 源码：[JavaScript](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.js) · [Go](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.go) · [Rust](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>sick</code>&nbsp;，数组按 <strong>升序</strong>&nbsp;排序。</p>

<p>有&nbsp;<code>n</code>&nbsp;位小朋友站成一排，按顺序编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;。数组&nbsp;<code>sick</code>&nbsp;包含一开始得了感冒的小朋友的位置。如果位置为&nbsp;<code>i</code>&nbsp;的小朋友得了感冒，他会传染给下标为 <code>i - 1</code>&nbsp;或者 <code>i + 1</code>&nbsp;的小朋友，<strong>前提</strong> 是被传染的小朋友存在且还没有得感冒。每一秒中， <strong>至多一位</strong>&nbsp;还没感冒的小朋友会被传染。</p>

<p>经过有限的秒数后，队列中所有小朋友都会感冒。<strong>感冒序列</strong>&nbsp;指的是 <strong>所有</strong>&nbsp;一开始没有感冒的小朋友最后得感冒的顺序序列。请你返回所有感冒序列的数目。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后返回。</p>

<p><b>注意</b>，感冒序列 <strong>不</strong> 包含一开始就得了感冒的小朋友的下标。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 5, sick = [0,4]
<b>输出：</b>4
<b>解释：</b>一开始，下标为 1 ，2 和 3 的小朋友没有感冒。总共有 4 个可能的感冒序列：
- 一开始，下标为 1 和 3 的小朋友可以被传染，因为他们分别挨着有感冒的小朋友 0 和 4 ，令下标为 1 的小朋友先被传染。
然后，下标为 2 的小朋友挨着感冒的小朋友 1 ，下标为 3 的小朋友挨着感冒的小朋友 4 ，两位小朋友都可以被传染，令下标为 2 的小朋友被传染。
最后，下标为 3 的小朋友被传染，因为他挨着感冒的小朋友 2 和 4 ，感冒序列为 [1,2,3] 。
- 一开始，下标为 1 和 3 的小朋友可以被传染，因为他们分别挨着感冒的小朋友 0 和 4 ，令下标为 1 的小朋友先被传染。
然后，下标为 2 的小朋友挨着感冒的小朋友 1 ，下标为 3 的小朋友挨着感冒的小朋友 4 ，两位小朋友都可以被传染，令下标为 3 的小朋友被传染。
最后，下标为 2 的小朋友被传染，因为他挨着感冒的小朋友 1 和 3 ，感冒序列为  [1,3,2] 。
- 感冒序列 [3,1,2] ，被传染的顺序：[<strong><em>0</em></strong>,1,2,3,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,1,2,<strong><em>3</em></strong>,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,2,<em><strong>3</strong></em>,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>,<strong><em>4</em></strong>] 。
- 感冒序列 [3,2,1] ，被传染的顺序：[<strong><em>0</em></strong>,1,2,3,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,1,2,<strong><em>3</em></strong>,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,1,<strong><em>2</em></strong>,<strong><em>3</em></strong>,<strong><em>4</em></strong>] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>,<strong><em>4</em></strong>] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 4, sick = [1]
<b>输出：</b>3
<b>解释：</b>一开始，下标为 0 ，2 和 3 的小朋友没有感冒。总共有 3 个可能的感冒序列：
- 感冒序列 [0,2,3] ，被传染的顺序：[0,<strong><em>1</em></strong>,2,3] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,2,3] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,3] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>] 。
- 感冒序列 [2,0,3] ，被传染的顺序：[0,<strong><em>1</em></strong>,2,3] =&gt; [0,<strong><em>1</em></strong>,<strong><em>2</em></strong>,3] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,3] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>] 。
- 感冒序列 [2,3,0] ，被传染的顺序：[0,<strong><em>1</em></strong>,2,3] =&gt; [0,<strong><em>1</em></strong>,<strong><em>2</em></strong>,3] =&gt; [0,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>] =&gt; [<strong><em>0</em></strong>,<strong><em>1</em></strong>,<strong><em>2</em></strong>,<strong><em>3</em></strong>] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= sick.length &lt;= n - 1</code></li>
	<li><code>0 &lt;= sick[i] &lt;= n - 1</code></li>
	<li><code>sick</code>&nbsp;按升序排列。</li>
</ul>

## 解题思路（中文）

### 方法一：组合数学 + 乘法逆元 + 快速幂

> **思考**
>
> 已感染下标把未感染者切成若干间隙。全部间隙的感染顺序是多重集排列 $s! / \prod x_i!$，其中 $s$ 为未感染总数。两端的间隙只能从内侧单向推进，中间间隙每次可从左右两端选一侧，有 $2^{x-1}$ 种。
>
> 预处理阶乘，除法用逆元，幂用快速幂。 $n \le 10^5$，线性预处理即可。

根据题目描述，感冒的小朋友把还没有感冒的小朋友划分成了若干个连续段。我们可以用一个数组 $\textit{nums}$ 记录每一段不感冒的小朋友的认识，不感冒人数一共有 $s = \sum_{i=0}^{k} \textit{nums}[k]$ 人。我们可以发现，感冒序列的数目就是 $s$ 个不同元素的全排列数，即 $s!$。

假设每一段不感冒小朋友只有一种传播方案，那么一共有 $\frac{s!}{\prod_{i=0}^{k} \textit{nums}[k]!}$ 种感冒序列。

接下来，我们再考虑每一段不感冒小朋友的传播方案。假设一段不感冒小朋友有 $x$ 个人，那么他们的传播方案有 $2^{x-1}$ 种，因为每一次可以从一段的左右两端选择其中一端传播，即：两种选择，一共有 $x-1$ 次传播。不过，如果是第一段或者最后一段，那么只有一种选择。

综上所述，总的感冒序列数目为：

$$
\frac{s!}{\prod_{i=0}^{k} \textit{nums}[k]!} \prod_{i=1}^{k-1} 2^{\textit{nums}[i]-1}
$$

最后，我们需要考虑到答案可能很大，需要对 $10^9 + 7$ 取模。因此，我们需要预处理阶乘和乘法逆元。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是数组 $\textit{sick}$ 的长度。

## Solution Explanation (English)

### Solution 1: Combinatorial Mathematics + Multiplicative Inverse + Fast Power

> **Thinking**
>
> Infected indices cut the healthy children into gaps. Orders of infecting all gaps are multinomial $s! / \prod x_i!$. End gaps grow from only one side; an interior gap of length $x$ may always expand at either end, giving $2^{x-1}$ ways.
>
> Factorials are precomputed, division uses inverses, and powers are binary exponentiation. $n \le 10^5$ needs a linear preprocess.

According to the problem description, the children who have a cold have divided the children who have not yet caught a cold into several continuous segments. We can use an array $\textit{nums}$ to record the number of children who are not cold in each segment, and there are a total of $s = \sum_{i=0}^{k} \textit{nums}[k]$ children who are not cold. We can find that the number of cold sequences is the number of permutations of $s$ different elements, that is, $s!$.

Assuming that there is only one transmission scheme for each segment of children who are not cold, there are $\frac{s!}{\prod_{i=0}^{k} \textit{nums}[k]!}$ cold sequences in total.

Next, we consider the transmission scheme of each segment of children who are not cold. Suppose there are $x$ children in a segment who are not cold, then they have $2^{x-1}$ transmission schemes, because each time you can choose one end from the left and right ends of a segment to transmit, that is: two choices, there are a total of $x-1$ transmissions. However, if it is the first segment or the last segment, there is only one choice.

In summary, the total number of cold sequences is:

$$
\frac{s!}{\prod_{i=0}^{k} \textit{nums}[k]!} \prod_{i=1}^{k-1} 2^{\textit{nums}[i]-1}
$$

Finally, we need to consider that the answer may be very large and need to be modulo $10^9 + 7$. Therefore, we need to preprocess the factorial and multiplicative inverse.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the length of the array $\textit{sick}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 sick"]) --> A["预处理阶乘 fac 及逆元，计算未感染间隙长度列表"]
    A --> B["用多重集排列公式累乘总间隙阶乘与各间隙阶乘逆元"]
    B --> C["对非首尾的中间间隙长度 x 乘以快速幂 2^(x-1) mod P"]
    C --> D{"还有未处理的间隙?"}
    D -->|"是"| C
    D -->|"否"| Z(["返回总方案数 mod 10^9+7"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2954 Count the Number of Infection Sequences.js](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-infection-sequences/description/
 */

const MX = 1e5;
const MOD = BigInt(1e9 + 7);
const fac = Array(MX + 1);
const init = (()=>{
    fac[0] = 1n;
    for(let i = 1; i <= MX; ++i){
        fac[i] = fac[i - 1] * BigInt(i) % MOD;
    }
    return 0;
})();
function qpow(a, n) {
    let ans = 1n;
    for(; n > 0; n >>= 1){
        if (n & 1) {
            ans = ans * a % MOD;
        }
        a = a * a % MOD;
    }
    return ans;
}
/**
 * @param {number} n
 * @param {number[]} sick
 * @return {number}
 */
function numberOfSequence(n, sick) {
    const m = sick.length;
    const nums = Array(m + 1);
    nums[0] = sick[0];
    nums[m] = n - sick[m - 1] - 1;
    for(let i = 1; i < m; i++){
        nums[i] = sick[i] - sick[i - 1] - 1;
    }
    const s = nums.reduce((acc, x)=>acc + x, 0);
    let ans = fac[s];
    for (let x of nums){
        if (x > 0) {
            ans = ans * qpow(fac[x], Number(MOD) - 2) % MOD;
        }
    }
    for(let i = 1; i < nums.length - 1; ++i){
        if (nums[i] > 1) {
            ans = ans * qpow(2n, nums[i] - 1) % MOD;
        }
    }
    return Number(ans);
}
```

### Go

> 源码：[2954 Count the Number of Infection Sequences.go](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-infection-sequences/description/

const MX = 1e5
const MOD = 1e9 + 7

var fac [MX + 1]int

func init() {
	fac[0] = 1
	for i := 1; i <= MX; i++ {
		fac[i] = fac[i-1] * i % MOD
	}
}

func qpow(a, n int) int {
	ans := 1
	for n > 0 {
		if n&1 == 1 {
			ans = (ans * a) % MOD
		}
		a = (a * a) % MOD
		n >>= 1
	}
	return ans
}

func numberOfSequence(n int, sick []int) int {
	m := len(sick)
	nums := make([]int, m+1)

	nums[0] = sick[0]
	nums[m] = n - sick[m-1] - 1
	for i := 1; i < m; i++ {
		nums[i] = sick[i] - sick[i-1] - 1
	}

	s := 0
	for _, x := range nums {
		s += x
	}
	ans := fac[s]
	for _, x := range nums {
		if x > 0 {
			ans = ans * qpow(fac[x], MOD-2) % MOD
		}
	}
	for i := 1; i < len(nums)-1; i++ {
		if nums[i] > 1 {
			ans = ans * qpow(2, nums[i]-1) % MOD
		}
	}
	return ans
}
```

### Rust

> 源码：[2954 Count the Number of Infection Sequences.rs](./2954%20Count%20the%20Number%20of%20Infection%20Sequences.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-infection-sequences/description/

impl Solution {
    pub fn number_of_sequence(n: i32, sick: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        fn qpow(mut a: i64, mut n: i64) -> i64 {
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let m = sick.len();
        let mut nums = vec![0i32; m + 1];
        nums[0] = sick[0];
        nums[m] = n - sick[m - 1] - 1;
        for i in 1..m {
            nums[i] = sick[i] - sick[i - 1] - 1;
        }
        let s: usize = nums.iter().map(|&x| x as usize).sum();
        let mut fac = vec![1i64; s + 1];
        for i in 1..=s {
            fac[i] = fac[i - 1] * i as i64 % MOD;
        }
        let mut ans = fac[s];
        for &x in &nums {
            if x > 0 {
                ans = ans * qpow(fac[x as usize], MOD - 2) % MOD;
            }
        }
        for i in 1..(nums.len() - 1) {
            if nums[i] > 1 {
                ans = ans * qpow(2, (nums[i] - 1) as i64) % MOD;
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2954](https://leetcode.cn/problems/count-the-number-of-infection-sequences/description/) · [LeetCode #2954](https://leetcode.com/problems/count-the-number-of-infection-sequences/description/)。
