# [4039. 解码值之和 (Sum of Decoded Numbers)](https://leetcode.cn/problems/sum-of-decoded-numbers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-decoded-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-decoded-numbers/description/) | 源码：[JavaScript](./4039%20Sum%20of%20Decoded%20Numbers.js) · [Go](./4039%20Sum%20of%20Decoded%20Numbers.go) · [Rust](./4039%20Sum%20of%20Decoded%20Numbers.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>每个 <code>nums[i]</code> 都是一个&nbsp;<strong>编码后的</strong>&nbsp;整数，表示两个正整数 <code>x<sub>i</sub></code> 和 <code>y<sub>i</sub></code>。要解码 <code>nums[i]</code>，定义：</p>

<ul>
	<li><code>width<sub>i</sub> = nums[i] % 10</code>。</li>
	<li><code>d<sub>i</sub> = floor(nums[i] / 10)</code>。</li>
	<li><code>x<sub>i</sub></code> 为由 <code>d<sub>i</sub></code> 的十进制表示中前 <code>width<sub>i</sub></code> 位数字组成的整数。</li>
	<li><code>y<sub>i</sub></code> 为由 <code>d<sub>i</sub></code> 的十进制表示中剩余所有数字组成的整数。</li>
</ul>

<p>保证 <code>d<sub>i</sub></code> 的十进制表示包含的数字位数大于 <code>width<sub>i</sub></code>。因此，<code>x<sub>i</sub></code> 和 <code>y<sub>i</sub></code> 都至少包含一位数字。</p>

<p><code>nums[i]</code> 的&nbsp;<strong>解码值</strong>&nbsp;为 <code>x<sub>i</sub><sup>y<sub>i</sub></sup></code>。</p>

<p>返回 <code>nums</code> 中所有元素的解码值之和，并对 <code>10<sup>9</sup> + 7</code> 取模。</p>

<p><code>floor()</code> 函数返回除法结果的整数部分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [231]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 231，有 <code>width = 1</code>、<code>d = 23</code>、<code>x = 2</code>、<code>y = 3</code>。</li>
	<li>231 的解码值为 <code>2<sup>3</sup> = 8</code>。</li>
	<li>由于 <code>nums</code> 中只有一个元素，因此所有解码值之和为 8。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2522,2101]</span></p>

<p><strong>输出：</strong> <span class="example-io">1649</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 2522，有 <code>width = 2</code>、<code>d = 252</code>、<code>x = 25</code>、<code>y = 2</code>。</li>
	<li>2522 的解码值为 <code>25<sup>2</sup> = 625</code>。</li>
	<li>对于 2101，有 <code>width = 1</code>、<code>d = 210</code>、<code>x = 2</code>、<code>y = 10</code>。</li>
	<li>2101 的解码值为 <code>2<sup>10</sup> = 1024</code>。</li>
	<li>所有解码值之和为 <code>625 + 1024 = 1649</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2301]</span></p>

<p><strong>输出：</strong> <span class="example-io">73741817</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 2301，有 <code>width = 1</code>、<code>d = 230</code>、<code>x = 2</code>、<code>y = 30</code>。</li>
	<li>其解码值为 <code>2<sup>30</sup> = 1073741824</code>。</li>
	<li>因此，答案为 <code>1073741824 modulo (10<sup>9</sup> + 7) = 73741817</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>100 &lt; nums[i] &lt; 10<sup>15</sup></code></li>
	<li><code>1 &lt;= width<sub>i</sub> &lt;= 9</code></li>
	<li><code>1 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt; 10<sup>9</sup></code></li>
	<li>用于构成 <code>x<sub>i</sub></code> 和 <code>y<sub>i</sub></code> 的数字序列均不包含前导零。</li>
	<li>保证 <code>nums</code> 中的每个元素都是有效的编码整数。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 快速幂

> **思考**
>
> 每个元素独立解码：宽度取末位，其余数字按宽度拆成 $x$ 与 $y$，再计算 $x^y$。元素之间没有共享状态。
>
> $y$ 可达 $10^9$，按乘法循环累加不可行。快速幂在 $O(\log y)$ 内求出 $x^y\bmod(10^9+7)$，再把各元素的结果累加取模。

我们直接按照题目描述对每个元素进行解码。对于 $\textit{nums}$ 中的每个元素 $v$，其宽度为 $w = v \bmod 10$，去掉末位后的数字为 $d = \lfloor v / 10 \rfloor$。将 $d$ 转成十进制字符串 $s$，那么 $x$ 为 $s$ 的前 $w$ 个字符对应的整数，而 $y$ 为剩余字符对应的整数。

由于 $y$ 最大可以达到 $10^9$，直接连乘会超时，我们用快速幂在 $O(\log y)$ 的时间内求出 $x^y \bmod (10^9 + 7)$，再把每个元素的解码值累加取模即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(\log M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation + Fast Power

> **Thinking**
>
> Each element decodes independently: the width is the last digit, the remaining digits split into $x$ and $y$, and we compute $x^y$. Elements do not share state.
>
> $y$ can reach $10^9$, so multiplying in a loop is impossible. Fast exponentiation yields $x^y\bmod(10^9+7)$ in $O(\log y)$, and we add the results modulo the same prime.

We decode each element exactly as the statement describes. For each element $v$ in $\textit{nums}$, its width is $w = v \bmod 10$, and the number left after dropping the last digit is $d = \lfloor v / 10 \rfloor$. Converting $d$ to its decimal string $s$, the value $x$ is the integer formed by the first $w$ characters of $s$, and $y$ is the integer formed by the remaining characters.

Since $y$ can be as large as $10^9$, multiplying repeatedly would be too slow, so we use fast power to compute $x^y \bmod (10^9 + 7)$ in $O(\log y)$ time, then accumulate the decoded values modulo $10^9 + 7$.

The time complexity is $O(n \log M)$, and the space complexity is $O(\log M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码整数数组 nums"]) --> A["初始化总和 ans = 0"]
    A --> B["取要素末位宽度 w = v%10 与其余数字 d"]
    B --> C["将 d 按前 w 位拆分为底数 x 与指数 y"]
    C --> D["快速幂计算 x^y mod (10^9+7) 并累加至 ans"]
    D --> E{"是否处理完所有元素?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回取模后的解码总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4039 Sum of Decoded Numbers.js](./4039%20Sum%20of%20Decoded%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-decoded-numbers/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumDecoded(nums) {
    const mod = 1000000007n;
    let ans = 0n;
    for (const v of nums){
        const d = Math.floor(v / 10);
        const w = v % 10;
        const s = String(d);
        const x = BigInt(s.slice(0, w));
        const y = BigInt(s.slice(w));
        ans = (ans + pow(x, y, mod)) % mod;
    }
    return Number(ans);
}
function pow(x, y, mod) {
    let res = 1n;
    while(y > 0n){
        if (y & 1n) {
            res = res * x % mod;
        }
        x = x * x % mod;
        y >>= 1n;
    }
    return res;
}
```

### Go

> 源码：[4039 Sum of Decoded Numbers.go](./4039%20Sum%20of%20Decoded%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-decoded-numbers/description/

func sumDecoded(nums []int64) int {
	const mod int64 = 1000000007
	var ans int64

	for _, v := range nums {
		d, w := v/10, int(v%10)
		s := strconv.FormatInt(d, 10)

		x, _ := strconv.ParseInt(s[:w], 10, 64)
		y, _ := strconv.ParseInt(s[w:], 10, 64)

		ans = (ans + pow(x, y, mod)) % mod
	}

	return int(ans)
}

func pow(x, y, mod int64) int64 {
	res := int64(1)
	for y > 0 {
		if y&1 != 0 {
			res = res * x % mod
		}
		x = x * x % mod
		y >>= 1
	}
	return res
}
```

### Rust

> 源码：[4039 Sum of Decoded Numbers.rs](./4039%20Sum%20of%20Decoded%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-decoded-numbers/description/

impl Solution {
    fn mod_pow(mut x: i64, mut y: i64, m: i64) -> i64 {
        let mut res = 1_i64;
        x %= m;
        while y > 0 {
            if y & 1 != 0 {
                res = res * x % m;
            }
            x = x * x % m;
            y >>= 1;
        }
        res
    }

    pub fn sum_decoded(nums: Vec<i64>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut ans = 0_i64;
        for v in nums {
            let d = v / 10;
            let w = (v % 10) as usize;
            let s = d.to_string();
            let x: i64 = s[..w].parse().unwrap();
            let y: i64 = s[w..].parse().unwrap();
            ans = (ans + Self::mod_pow(x, y, MOD)) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4039](https://leetcode.cn/problems/sum-of-decoded-numbers/description/) · [LeetCode #4039](https://leetcode.com/problems/sum-of-decoded-numbers/description/)。
