# [1994. 好子集的数目 (The Number of Good Subsets)](https://leetcode.cn/problems/the-number-of-good-subsets/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`动态规划`、`位掩码`、`计数`、`数论`、`筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/the-number-of-good-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-number-of-good-subsets/description/) | 源码：[JavaScript](./1994%20The%20Number%20of%20Good%20Subsets.js) · [Go](./1994%20The%20Number%20of%20Good%20Subsets.go) · [Rust](./1994%20The%20Number%20of%20Good%20Subsets.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。如果&nbsp;<code>nums</code>&nbsp;的一个子集中，所有元素的乘积可以表示为一个或多个 <strong>互不相同的质数</strong> 的乘积，那么我们称它为&nbsp;<strong>好子集</strong>&nbsp;。</p>

<ul>
	<li>比方说，如果&nbsp;<code>nums = [1, 2, 3, 4]</code>&nbsp;：
    <ul>
    	<li><code>[2, 3]</code>&nbsp;，<code>[1, 2, 3]</code>&nbsp;和&nbsp;<code>[1, 3]</code>&nbsp;是 <strong>好</strong>&nbsp;子集，乘积分别为&nbsp;<code>6 = 2*3</code>&nbsp;，<code>6 = 2*3</code>&nbsp;和&nbsp;<code>3 = 3</code>&nbsp;。</li>
    	<li><code>[1, 4]</code> 和&nbsp;<code>[4]</code>&nbsp;不是 <strong>好</strong>&nbsp;子集，因为乘积分别为&nbsp;<code>4 = 2*2</code> 和&nbsp;<code>4 = 2*2</code>&nbsp;。</li>
    </ul>
    </li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中不同的&nbsp;<strong>好</strong>&nbsp;子集的数目对<em>&nbsp;</em><code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;的结果。</p>

<p><code>nums</code>&nbsp;中的 <strong>子集</strong>&nbsp;是通过删除 <code>nums</code>&nbsp;中一些（可能一个都不删除，也可能全部都删除）元素后剩余元素组成的数组。如果两个子集删除的下标不同，那么它们被视为不同的子集。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>6
<b>解释：</b>好子集为：
- [1,2]：乘积为 2 ，可以表示为质数 2 的乘积。
- [1,2,3]：乘积为 6 ，可以表示为互不相同的质数 2 和 3 的乘积。
- [1,3]：乘积为 3 ，可以表示为质数 3 的乘积。
- [2]：乘积为 2 ，可以表示为质数 2 的乘积。
- [2,3]：乘积为 6 ，可以表示为互不相同的质数 2 和 3 的乘积。
- [3]：乘积为 3 ，可以表示为质数 3 的乘积。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [4,2,3,15]
<b>输出：</b>5
<b>解释：</b>好子集为：
- [2]：乘积为 2 ，可以表示为质数 2 的乘积。
- [2,3]：乘积为 6 ，可以表示为互不相同质数 2 和 3 的乘积。
- [2,15]：乘积为 30 ，可以表示为互不相同质数 2，3 和 5 的乘积。
- [3]：乘积为 3 ，可以表示为质数 3 的乘积。
- [15]：乘积为 15 ，可以表示为互不相同质数 3 和 5 的乘积。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩动态规划

> **思考**
>
> 好子集的乘积无平方因子，元素在 $[1,30]$。平方数倍数直接排除，其余数的质因子互异，可用 $10$ 个质数的掩码表示。
>
> 背包： $f[\textit{state}]$ 为当前质因子集合的方案。按 $x$ 从大到小更新包含其掩码的状态。任意个 $1$ 乘在空集上，最后对非空状态求和。

注意到题目中 $\textit{nums}[i]$ 的范围为 $[1, 30]$，因此我们可以预处理出所有小于等于 $30$ 的质数，即 $[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]$。

好子集中，所有元素的乘积可以表示为一个或多个互不相同的质数的乘积，也即是说，每个质因数最多只能出现一次。因此，我们可以使用一个二进制数来表示一个子集中的质因数，其中二进制数的第 $i$ 位表示质数 $\textit{primes}[i]$ 是否出现在子集中。

我们可以使用状态压缩动态规划的方法来求解本题。设 $f[i]$ 表示二进制数 $i$ 表示的子集中的质因数的乘积为一个或多个互不相同的质数的乘积的方案数。初始时 $f[0]=1$。

我们在 $[2,..30]$ 的范围内枚举一个数 $x$，如果 $x$ 不在 $\textit{nums}$ 中，或者 $x$ 为 $4, 9, 25$ 的倍数，那么我们可以直接跳过。否则，我们可以将 $x$ 的质因数用一个二进制数 $\textit{mask}$ 表示，然后我们从大到小枚举当前的状态 $\textit{state}$，如果 $\textit{state}$ 与 $\textit{mask}$ 按位与的结果为 $\textit{mask}$，那么我们可以从状态 $f[\textit{state} \oplus \textit{mask}]$ 转移到状态 $f[\textit{state}]$，转移方程为 $f[\textit{state}] = f[\textit{state}] + \textit{cnt}[x] \times f[\textit{state} \oplus \textit{mask}]$，其中 $\textit{cnt}[x]$ 表示 $x$ 在 $\textit{nums}$ 中出现的次数。

注意，我们没有从数字 $1$ 开始枚举，因为我们可以选择任意个数字 $1$，加入到好子集中。那么最终的答案为 $\sum_{i=1}{2^{10}-1} f[i] \times 2^{\textit{cnt}[1]}$。

时间复杂度 $O(n + C \times M)$，空间复杂度 $O(M)$。其中 $n$ 为 $\textit{nums}$ 的长度；而 $C$ 和 $M$ 分别为题目中 $\textit{nums}[i]$ 的范围和状态的个数，本题中 $C=30$, $M=2^{10}$。

相似题目：

- [2572. 无平方子集计数](https://github.com/doocs/leetcode/blob/main/solution/2500-2599/2572.Count%20the%20Number%20of%20Square-Free%20Subsets/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A good subset is square-free and values lie in $[1,30]$. Multiples of squares are skipped; remaining numbers have distinct prime factors that fit in a $10$-bit mask.
>
> $f[\textit{state}]$ counts subsets with that prime set. For each $x$ we update states containing its mask from high to low. Any number of ones scales the empty set, and we sum the nonempty states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["统计 1~30 频次 freq，列出 10 个质数的掩码映射"]
    A --> B["初始化状压 DP：dp[0] = 1"]
    B --> C["枚举无平方因子的数值 x（2 到 30）及其质因子掩码 mask"]
    C --> D["倒序遍历状态 state，若 state 包含 mask 则转移"]
    D --> E["dp[state] = (dp[state] + dp[state ^ mask] × freq[x]) mod M"]
    E --> C
    C -->|"枚举结束"| F["对非空状态求和并乘以 2^freq[1] mod M"]
    F --> Z(["返回好子集总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1994 The Number of Good Subsets.js](./1994%20The%20Number%20of%20Good%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-number-of-good-subsets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfGoodSubsets = function(nums) {
  const MOD = 1e9 + 7;
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const freq = new Array(31).fill(0);
  for (const num of nums) {
    freq[num]++;
  }

  const dp = new Array(1 << primes.length).fill(0);
  dp[0] = 1;
  for (let i = 0; i < freq[1]; i++) {
    dp[0] = (dp[0] * 2) % MOD;
  }

  for (let num = 2; num <= 30; num++) {
    if (freq[num] === 0) continue;
    let mask = 0;
    let valid = true;
    for (let i = 0; i < primes.length; i++) {
      let count = 0;
      let temp = num;
      while (temp % primes[i] === 0) {
        count++;
        temp /= primes[i];
      }
      if (count > 1) {
        valid = false;
        break;
      }
      if (count === 1) {
        mask |= 1 << i;
      }
    }

    if (!valid) continue;

    const prev = dp.slice();
    for (let j = 0; j < 1 << primes.length; j++) {
      if ((j & mask) === 0) {
        dp[j | mask] = (dp[j | mask] + prev[j] * freq[num]) % MOD;
      }
    }
  }

  let result = 0;
  for (let i = 1; i < 1 << primes.length; i++) {
    result = (result + dp[i]) % MOD;
  }

  return result;
};
```

### Go

> 源码：[1994 The Number of Good Subsets.go](./1994%20The%20Number%20of%20Good%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/the-number-of-good-subsets/description/

func numberOfGoodSubsets(nums []int) (ans int) {
	primes := []int{2, 3, 5, 7, 11, 13, 17, 19, 23, 29}
	cnt := [31]int{}
	for _, x := range nums {
		cnt[x]++
	}
	const mod int = 1e9 + 7
	n := 10
	f := make([]int, 1<<n)
	f[0] = 1
	for i := 0; i < cnt[1]; i++ {
		f[0] = f[0] * 2 % mod
	}
	for x := 2; x < 31; x++ {
		if cnt[x] == 0 || x%4 == 0 || x%9 == 0 || x%25 == 0 {
			continue
		}
		mask := 0
		for i, p := range primes {
			if x%p == 0 {
				mask |= 1 << i
			}
		}
		for state := 1<<n - 1; state > 0; state-- {
			if state&mask == mask {
				f[state] = (f[state] + f[state^mask]*cnt[x]) % mod
			}
		}
	}
	for i := 1; i < 1<<n; i++ {
		ans = (ans + f[i]) % mod
	}
	return
}
```

### Rust

> 源码：[1994 The Number of Good Subsets.rs](./1994%20The%20Number%20of%20Good%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/the-number-of-good-subsets/description/

impl Solution {
    fn get_factors(x: i32, f: impl FnOnce(u16)) {
        f(match x {
            1 => 0b_0000000000,
            2 => 0b_0000000001,
            3 => 0b_0000000010,
            5 => 0b_0000000100,
            6 => 0b_0000000011,
            7 => 0b_0000001000,
            10 => 0b_0000000101,
            11 => 0b_0000010000,
            13 => 0b_0000100000,
            14 => 0b_0000001001,
            15 => 0b_0000000110,
            17 => 0b_0001000000,
            19 => 0b_0010000000,
            21 => 0b_0000001010,
            22 => 0b_0000010001,
            23 => 0b_0100000000,
            26 => 0b_0000100001,
            29 => 0b_1000000000,
            30 => 0b_0000000111,
            _ => return,
        });
    }

    fn assign_add(target: &mut u32, value: u32) {
        *target += value;
        *target = target.checked_sub(1_000_000_007).unwrap_or(*target);
    }

    pub fn number_of_good_subsets(nums: Vec<i32>) -> i32 {
        let mut cache = [0_u32; 1024];

        cache[0] = 1;

        for num in nums {
            Self::get_factors(num, |factors| {
                let extra_bits = 1023 ^ factors;
                let mut state = extra_bits;

                loop {
                    let extra_count = cache[usize::from(state)];

                    Self::assign_add(&mut cache[usize::from(factors | state)], extra_count);

                    if state == 0 {
                        break;
                    }

                    state = (state - 1) & extra_bits;
                }
            });
        }

        let mut result = 0;

        for &count in &cache[1..] {
            Self::assign_add(&mut result, count);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1994](https://leetcode.cn/problems/the-number-of-good-subsets/description/) · [LeetCode #1994](https://leetcode.com/problems/the-number-of-good-subsets/description/)。
