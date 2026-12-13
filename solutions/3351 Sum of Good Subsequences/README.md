# [3351. 好子序列的元素之和 (Sum of Good Subsequences)](https://leetcode.cn/problems/sum-of-good-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-good-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-good-subsequences/description/) | 源码：[JavaScript](./3351%20Sum%20of%20Good%20Subsequences.js) · [Go](./3351%20Sum%20of%20Good%20Subsequences.go) · [Rust](./3351%20Sum%20of%20Good%20Subsequences.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。<strong>好子序列</strong> 的定义是：子序列中任意 <strong>两个 </strong>连续元素的绝对差 <strong>恰好 </strong>为 1。</p>

<p><strong>子序列 </strong>是指可以通过删除某个数组的部分元素（或不删除）得到的数组，并且不改变剩余元素的顺序。</p>

<p>返回 <code>nums</code> 中所有<strong> 可能存在的 </strong>好子序列的 <strong>元素之和</strong>。</p>

<p>因为答案可能非常大，返回结果需要对 <code>10<sup>9</sup> + 7</code> 取余。</p>

<p><strong>注意</strong>，长度为 1 的子序列默认为好子序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,1]</span></p>

<p><strong>输出：</strong><span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>好子序列包括：<code>[1]</code>, <code>[2]</code>, <code>[1]</code>, <code>[1,2]</code>, <code>[2,1]</code>, <code>[1,2,1]</code>。</li>
	<li>这些子序列的元素之和为 14。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [3,4,5]</span></p>

<p><strong>输出：</strong><span class="example-io">40</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>好子序列包括：<code>[3]</code>, <code>[4]</code>, <code>[5]</code>, <code>[3,4]</code>, <code>[4,5]</code>, <code>[3,4,5]</code>。</li>
	<li>这些子序列的元素之和为 40。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 好子序列要求相邻元素差的绝对值为 $1$。 $n \le 10^5$，不能枚举子序列，应按值做递推。
>
> 令 $g[x]$ 为以 $x$ 结尾的好子序列条数， $f[x]$ 为其元素和。新的 $x$ 可单独成段，也可接在已有的 $x-1$ 或 $x+1$ 之后。
>
> 接上时，新和为「旧和 + 旧条数 $\times x$」。按输入顺序更新，才能把「当前 $x$」与「此前同值」一并计入。最后对所有 $f$ 求和取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A good subsequence has consecutive absolute differences equal to $1$. With $n \le 10^5$ we cannot list subsequences; we DP on values.
>
> Let $g[x]$ be the number of good subsequences ending with $x$ and $f[x]$ their element sum. A new $x$ starts a singleton or appends to existing $x-1$ or $x+1$.
>
> Appending adds “old sum + old count $\times x$”. Updates follow input order so earlier copies of $x$ are included. The answer is the sum of all $f$, modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["按值初始化条数数组 g 与元素和数组 f"]
    A --> B["遍历每个元素 x，先记单元素序列：f[x]+=x, g[x]+=1"]
    B --> C["若 x - 1 存在则接续：f[x] += f[x-1] + g[x-1]*x, g[x] += g[x-1]"]
    C --> D["若 x + 1 存在则接续：f[x] += f[x+1] + g[x+1]*x, g[x] += g[x+1]"]
    D --> E["全程对 10^9 + 7 取模"]
    E --> B
    B --> Z(["对所有 f[v] 求和并取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3351 Sum of Good Subsequences.js](./3351%20Sum%20of%20Good%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-good-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfGoodSubsequences(nums) {
    const mod = 10 ** 9 + 7;
    const mx = Math.max(...nums);
    const f = Array(mx + 1).fill(0);
    const g = Array(mx + 1).fill(0);
    for (const x of nums){
        f[x] += x;
        g[x] += 1;
        if (x > 0) {
            f[x] = (f[x] + f[x - 1] + g[x - 1] * x % mod) % mod;
            g[x] = (g[x] + g[x - 1]) % mod;
        }
        if (x + 1 <= mx) {
            f[x] = (f[x] + f[x + 1] + g[x + 1] * x % mod) % mod;
            g[x] = (g[x] + g[x + 1]) % mod;
        }
    }
    return f.reduce((acc, cur)=>(acc + cur) % mod, 0);
}
```

### Go

> 源码：[3351 Sum of Good Subsequences.go](./3351%20Sum%20of%20Good%20Subsequences.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-good-subsequences/description/

func sumOfGoodSubsequences(nums []int) (ans int) {
	mod := int(1e9 + 7)
	mx := slices.Max(nums)

	f := make([]int, mx+1)
	g := make([]int, mx+1)

	for _, x := range nums {
		f[x] += x
		g[x] += 1

		if x > 0 {
			f[x] = (f[x] + f[x-1] + g[x-1]*x%mod) % mod
			g[x] = (g[x] + g[x-1]) % mod
		}

		if x+1 <= mx {
			f[x] = (f[x] + f[x+1] + g[x+1]*x%mod) % mod
			g[x] = (g[x] + g[x+1]) % mod
		}
	}

	for _, x := range f {
		ans = (ans + x) % mod
	}
	return
}
```

### Rust

> 源码：[3351 Sum of Good Subsequences.rs](./3351%20Sum%20of%20Good%20Subsequences.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-good-subsequences/description/

impl Solution {
    pub fn sum_of_good_subsequences(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mx = *nums.iter().max().unwrap_or(&0) as usize;
        let mut f = vec![0i64; mx + 1];
        let mut g = vec![0i64; mx + 1];

        for x in nums {
            let xu = x as usize;
            let x64 = x as i64;
            f[xu] = (f[xu] + x64) % MOD;
            g[xu] = (g[xu] + 1) % MOD;

            if xu > 0 {
                f[xu] = (f[xu] + f[xu - 1] + g[xu - 1] * x64) % MOD;
                g[xu] = (g[xu] + g[xu - 1]) % MOD;
            }
            if xu + 1 <= mx {
                f[xu] = (f[xu] + f[xu + 1] + g[xu + 1] * x64) % MOD;
                g[xu] = (g[xu] + g[xu + 1]) % MOD;
            }
        }

        let mut ans = 0i64;
        for v in f {
            ans = (ans + v) % MOD;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3351](https://leetcode.cn/problems/sum-of-good-subsequences/description/) · [LeetCode #3351](https://leetcode.com/problems/sum-of-good-subsequences/description/)。
