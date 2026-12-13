# [3533. 判断连接可整除性 (Concatenated Divisibility)](https://leetcode.cn/problems/concatenated-divisibility/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/concatenated-divisibility/description/) · [LeetCode 英文题面](https://leetcode.com/problems/concatenated-divisibility/description/) | 源码：[JavaScript](./3533%20Concatenated%20Divisibility.js) · [Go](./3533%20Concatenated%20Divisibility.go) · [Rust](./3533%20Concatenated%20Divisibility.rs)

## 题目描述

<p data-end="378" data-start="31">给你一个正整数数组 <code data-end="85" data-start="79">nums</code> 和一个正整数 <code data-end="112" data-start="109">k</code>。</p>

<p data-end="378" data-start="31">当&nbsp;<code data-end="137" data-start="131">nums</code>&nbsp;的一个 <span data-keyword="permutation-array">排列</span> 中的所有数字，按照排列顺序&nbsp;<strong data-end="183" data-start="156">连接其十进制表示&nbsp;</strong>后形成的数可以&nbsp;<strong>被</strong> <code data-end="359" data-start="356">k</code>&nbsp; 整除时，我们称该排列形成了一个&nbsp;<strong>可整除连接&nbsp;</strong>。</p>

<p data-end="561" data-start="380">返回能够形成&nbsp;<strong>可整除连接 </strong>且&nbsp;<strong><span data-keyword="lexicographically-smaller-string">字典序</span> 最小 </strong>的排列（按整数列表的形式表示）。如果不存在这样的排列，返回一个空列表。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,12,45], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">[3,12,45]</span></p>

<p><strong>解释:</strong></p>

<table data-end="896" data-start="441" node="[object Object]" style="border: 1px solid black;">
	<thead data-end="497" data-start="441">
		<tr data-end="497" data-start="441">
			<th data-end="458" data-start="441" style="border: 1px solid black;">排列</th>
			<th data-end="479" data-start="458" style="border: 1px solid black;">连接后的值</th>
			<th data-end="497" data-start="479" style="border: 1px solid black;">是否能被 5 整除</th>
		</tr>
	</thead>
	<tbody data-end="896" data-start="555">
		<tr data-end="611" data-start="555">
			<td style="border: 1px solid black;">[3, 12, 45]</td>
			<td style="border: 1px solid black;">31245</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr data-end="668" data-start="612">
			<td style="border: 1px solid black;">[3, 45, 12]</td>
			<td style="border: 1px solid black;">34512</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr data-end="725" data-start="669">
			<td style="border: 1px solid black;">[12, 3, 45]</td>
			<td style="border: 1px solid black;">12345</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr data-end="782" data-start="726">
			<td style="border: 1px solid black;">[12, 45, 3]</td>
			<td style="border: 1px solid black;">12453</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr data-end="839" data-start="783">
			<td style="border: 1px solid black;">[45, 3, 12]</td>
			<td style="border: 1px solid black;">45312</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr data-end="896" data-start="840">
			<td style="border: 1px solid black;">[45, 12, 3]</td>
			<td style="border: 1px solid black;">45123</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
	</tbody>
</table>

<p data-end="1618" data-start="1525">可以形成可整除连接且字典序最小的排列是 <code>[3,12,45]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [10,5], k = 10</span></p>

<p><strong>输出:</strong> <span class="example-io">[5,10]</span></p>

<p><strong>解释:</strong></p>

<table data-end="1421" data-start="1200" node="[object Object]" style="border: 1px solid black;">
	<thead data-end="1255" data-start="1200">
		<tr data-end="1255" data-start="1200">
			<th data-end="1216" data-start="1200" style="border: 1px solid black;">排列</th>
			<th data-end="1237" data-start="1216" style="border: 1px solid black;">连接后的值</th>
			<th data-end="1255" data-start="1237" style="border: 1px solid black;">是否能被 10 整除</th>
		</tr>
	</thead>
	<tbody data-end="1421" data-start="1312">
		<tr data-end="1366" data-start="1312">
			<td style="border: 1px solid black;">[5, 10]</td>
			<td style="border: 1px solid black;">510</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
		<tr data-end="1421" data-start="1367">
			<td style="border: 1px solid black;">[10, 5]</td>
			<td style="border: 1px solid black;">105</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
	</tbody>
</table>

<p data-end="2011" data-start="1921">可以形成可整除连接且字典序最小的排列是 <code>[5,10]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3], k = 5</span></p>

<p><strong>输出:</strong> <span class="example-io">[]</span></p>

<p><strong>解释:</strong></p>

<p>由于不存在任何可以形成有效可整除连接的排列，因此返回空列表。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 13</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n \le 13$，排列可搜索，但连接十进制数后再判整除若每次从零拼数会重复计算。目标还要求字典序最小。
>
> 预处理每个数的位数幂，状压 DP 记录已用集合与当前对 $k$ 的余数，并沿字典序更小的路径回溯。不存在可行状态则返回空列表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n \le 13$ allows a search over permutations, but rebuilding the concatenated integer from scratch repeats work. We also need the lexicographically smallest permutation.
>
> Precompute each value’s power of ten. A subset DP stores the used set and the running remainder modulo $k$, and reconstructs along the lexicographically smaller path. If no state works, return an empty list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与模数 k"]) --> A["升序排序并预处理位数幂 mul 与余数"]
    A --> B["状压 DP 记录状态 (mask, rem) 可行性"]
    B --> C["从空集与余数 0 起按升序贪心回溯"]
    C --> D{"是否存在余数为 0 的合法转移?"}
    D -->|"是"| E["将对应数字加入结果序列并推进状态"]
    D -->|"否"| Z(["返回空数组"])
    E --> F(["返回字典序最小拼接序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3533 Concatenated Divisibility.js](./3533%20Concatenated%20Divisibility.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/concatenated-divisibility/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var concatenatedDivisibility = function(nums, k) {
  const n = nums.length;
  const arr = nums.slice().sort((a, b) => a - b);
  const mul = new Int32Array(n);
  const rem = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    let x = arr[i];
    let p = 1 % k;
    while (x > 0) {
      p = (p * 10) % k;
      x = Math.floor(x / 10);
    }
    mul[i] = p;
    rem[i] = arr[i] % k;
  }

  const full = (1 << n) - 1;
  const dp = new Uint8Array((1 << n) * k);
  dp[full * k] = 1;

  for (let mask = full - 1; mask >= 0; mask--) {
    const base = mask * k;
    for (let r = 0; r < k; r++) {
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) continue;
        const nr = (r * mul[i] + rem[i]) % k;
        if (dp[(mask | (1 << i)) * k + nr]) {
          dp[base + r] = 1;
          break;
        }
      }
    }
  }

  if (!dp[0]) return [];

  const res = [];
  let mask = 0;
  let r = 0;
  for (let step = 0; step < n; step++) {
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) continue;
      const nr = (r * mul[i] + rem[i]) % k;
      if (dp[(mask | (1 << i)) * k + nr]) {
        res.push(arr[i]);
        mask |= 1 << i;
        r = nr;
        break;
      }
    }
  }
  return res;
};
```

### Go

> 源码：[3533 Concatenated Divisibility.go](./3533%20Concatenated%20Divisibility.go)

```go
// @desc see:https://leetcode.com/problems/concatenated-divisibility/description/

import (
	"math"
	"math/bits"
	"slices"
	"strconv"
)
func concatenatedDivisibility(nums []int, k int) []int {
	slices.Sort(nums)
	n := len(nums)
	pow10 := make([]int, n)
	for i, x := range nums {
		pow10[i] = int(math.Pow10(len(strconv.Itoa(x))))
	}

	ans := make([]int, 0, n)
	vis := make([][]bool, 1<<n)
	for i := range vis {
		vis[i] = make([]bool, k)
	}
	var dfs func(int, int) bool
	dfs = func(s, x int) bool {
		if s == 0 {
			return x == 0
		}
		if vis[s][x] {
			return false
		}
		vis[s][x] = true
		// 枚举在 s 中的下标 i
		for t := uint(s); t > 0; t &= t - 1 {
			i := bits.TrailingZeros(t)
			if dfs(s^1<<i, (x*pow10[i]+nums[i])%k) {
				ans = append(ans, nums[i])
				return true
			}
		}
		return false
	}
	if !dfs(1<<n-1, 0) {
		return nil
	}
	slices.Reverse(ans) // nums[i] 是倒序加入答案的，所以要反转
	return ans
}
```

### Rust

> 源码：[3533 Concatenated Divisibility.rs](./3533%20Concatenated%20Divisibility.rs)

```rust
// @desc see:https://leetcode.com/problems/concatenated-divisibility/description/

impl Solution {
    pub fn concatenated_divisibility(mut nums: Vec<i32>, k: i32) -> Vec<i32> {
        nums.sort_unstable();
        let n = nums.len();
        let ku = k as usize;
        let mut pow10 = Vec::with_capacity(n);
        for &x in &nums {
            let mut p = 1usize;
            let mut v = x;
            loop {
                p = p * 10 % ku;
                v /= 10;
                if v == 0 {
                    break;
                }
            }
            pow10.push(p);
        }

        let mut ans = Vec::with_capacity(n);
        let mut vis = vec![vec![false; ku]; 1usize << n];

        fn dfs(
            s: usize,
            x: usize,
            ku: usize,
            nums: &[i32],
            pow10: &[usize],
            vis: &mut [Vec<bool>],
            ans: &mut Vec<i32>,
        ) -> bool {
            if s == 0 {
                return x == 0;
            }
            if vis[s][x] {
                return false;
            }
            vis[s][x] = true;
            let mut t = s;
            while t > 0 {
                let i = t.trailing_zeros() as usize;
                t &= t - 1;
                let nx = (x * pow10[i] + nums[i] as usize) % ku;
                if dfs(s ^ (1usize << i), nx, ku, nums, pow10, vis, ans) {
                    ans.push(nums[i]);
                    return true;
                }
            }
            false
        }

        if !dfs((1usize << n) - 1, 0, ku, &nums, &pow10, &mut vis, &mut ans) {
            return Vec::new();
        }
        ans.reverse();
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3533](https://leetcode.cn/problems/concatenated-divisibility/description/) · [LeetCode #3533](https://leetcode.com/problems/concatenated-divisibility/description/)。
