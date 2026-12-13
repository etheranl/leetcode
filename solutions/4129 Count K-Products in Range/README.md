# [4129. 统计范围内的 K 乘积数 (Count K-Products in Range) 🔒](https://leetcode.cn/problems/count-k-products-in-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-k-products-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-k-products-in-range/description/) | 源码：[JavaScript](./4129%20Count%20K-Products%20in%20Range.js) · [Go](./4129%20Count%20K-Products%20in%20Range.go) · [Rust](./4129%20Count%20K-Products%20in%20Range.rs)

## 题目描述

<p>给定三个正整数 <code>k</code>、<code>l</code> 和 <code>r</code>。</p>

<p>如果一个正整数 <code>n</code> 可以表示为 <code>k</code> 个&nbsp;<strong>互不相同&nbsp;</strong>的正整数的乘积，则称 <code>n</code> 为一个 <code>k</code><strong>&nbsp;乘积数</strong>。例如，8 是一个 3 乘积数，因为 <code>8 = 1 * 2 * 4</code>。</p>

<p>返回一个整数，表示在区间 <code>[l, r]</code>（包含两个端点）内有多少个 <code>k</code>&nbsp;乘积数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 3, l = 1, r = 12</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>3 乘积数有 6、8、10、12。</p>

<ul>
	<li><code>6 = 1 * 2 * 3</code></li>
	<li><code>8 = 1 * 2 * 4</code></li>
	<li><code>10 = 1 * 2 * 5</code></li>
	<li><code>12 = 1 * 3 * 4</code></li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 4, l = 120, r = 128</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>4 乘积数有 120、126、128。</p>

<ul>
	<li><code>120 = 2 * 3 * 4 * 5</code></li>
	<li><code>126 = 1 * 3 * 6 * 7</code></li>
	<li><code>128 = 1 * 2 * 4 * 16</code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= k &lt;= 100</code></li>
	<li><code>1 &lt;= l &lt;= r &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学性质化简 + 剪枝回溯去重

> **思考**
>
> 若逐个判断 $[l, r]$ 内的整数能否拆成 $k$ 个互不相同的正整数乘积，在 $r \le 10^6$ 时逐数分解效率很低；反过来，从因子出发去构造所有落在 $[l, r]$ 内的乘积要高效得多。
>
> 一个关键观察是：任意 $k$ 乘积数都可以把最小因子固定为 $1$（若最小因子 $f_1 > 1$，把 $f_1$ 乘到最大因子 $f_k$ 上，再补上因子 $1$，仍得到 $k$ 个互不相同的正整数）。
>
> 这样只剩 $k - 1$ 个严格递增且 $\ge 2$ 的因子，最小可能乘积是 $k!$。因为 $10! > 10^6$，实际上只需处理 $k \le 9$，再用带下界剪枝的回溯并在最后一层直接按倍数标记即可。

#### 1. 固定最小因子为 $1$

设正整数 $n = f_1 f_2 \cdots f_k$（$1 \le f_1 < f_2 < \dots < f_k$）。若 $f_1 \ge 2$，则改写为 $n = 1 \cdot f_2 \cdots f_{k-1} \cdot (f_1 f_k)$，显然仍有 $1 < f_2 < \dots < f_{k-1} < f_1 f_k$。因此，$n$ 是 $k$ 乘积数**当且仅当** $n$ 可以表示为 $k - 1$ 个互不相同且 $\ge 2$ 的正整数的乘积。

由此，最小的 $k$ 乘积数为 $\textit{minProd} = 2 \times 3 \times \dots \times k = k!$。若 $\textit{minProd} > r$（特别地，当 $k \ge 10$ 时 $10! = 3{,}628{,}800 > 10^6 \ge r$），区间内无解，直接返回 $0$；否则令 $l = \max(l, \textit{minProd})$，开辟大小为 $r - l + 1$ 的布尔标记数组 `lookup` 用于去重。

#### 2. 剪枝回溯与末层倍数标记

调用 `backtrack(total, curr, cnt)`，表示已选因子的乘积为 `total`，还需从不小于 `curr` 的整数中严格递增地再选 `cnt` 个因子，入口为 `backtrack(1, 2, k - 1)`：

- **递归出口（`cnt === 1`）**：最后一个因子 $f$ 需满足 $f \ge \textit{curr}$ 且 $l \le \textit{total} \cdot f \le r$，故起点为 $\textit{start} = \max\big(\textit{curr}, \lceil l / \textit{total} \rceil\big)$。以 `total` 为步长直接枚举 `prod = total * start, total * (start + 1), ... <= r`，首次访问 `lookup[prod - l]` 时置 $1$ 并令 `result++`。
- **递归分支（`cnt >= 2`）**：若当前选 `curr`，剩余 `cnt` 个因子的最小可能总乘积为 $\textit{mn} = \textit{total} \cdot \prod_{i=0}^{\textit{cnt}-1} (\textit{curr} + i)$。仅当 $\textit{mn} \le r$ 时递归 `backtrack(total * curr, curr + 1, cnt - 1)`，随后将 `curr` 加 $1$ 并用 $\textit{mn} \leftarrow (\textit{mn} / \textit{curr}) \cdot (\textit{curr} + \textit{cnt})$ 在 $O(1)$ 内更新下界，一旦 $\textit{mn} > r$ 立即剪枝终止。

时间复杂度：若 $k! > r$ 为 $O(k)$；否则每个合法前 $k - 2$ 因子元组在末层扫描其倍数，总操作数上界为 $O\left(\frac{r (\log r)^{k-2}}{(k-2)!}\right)$（由于 $k! \le r \le 10^6$ 限制了 $3 \le k \le 9$，实际非常小）。空间复杂度 $O(r - l + 1 + k)$（标记数组 `lookup` 与深度为 $k - 1$ 的递归栈）。

## Solution Explanation (English)

### Solution 1: Mathematical Reduction + Pruned Backtracking with Deduplication

> **Thinking**
>
> Checking whether each integer in $[l, r]$ can be factored into $k$ distinct positive integers is too slow when $r \le 10^6$; conversely, constructing all valid products within $[l, r]$ directly from factors is much faster.
>
> A key observation is that for any $k$-product number, we can fix its smallest factor to $1$ (if the smallest factor $f_1 > 1$, multiplying $f_1$ into the largest factor $f_k$ and prepending $1$ still gives $k$ distinct positive integers).
>
> This leaves only $k - 1$ strictly increasing factors $\ge 2$, with a minimum possible product of $k!$. Because $10! > 10^6$, we only ever need to handle $k \le 9$, using lower-bound pruned backtracking and directly marking multiples at the final level.

#### 1. Fixing the Smallest Factor to $1$

Suppose a positive integer $n = f_1 f_2 \cdots f_k$ ($1 \le f_1 < f_2 < \dots < f_k$). If $f_1 \ge 2$, rewrite it as $n = 1 \cdot f_2 \cdots f_{k-1} \cdot (f_1 f_k)$, which clearly still satisfies $1 < f_2 < \dots < f_{k-1} < f_1 f_k$. Therefore, $n$ is a $k$-product number **if and only if** $n$ can be written as a product of $k - 1$ distinct positive integers $\ge 2$.

Consequently, the smallest $k$-product number is $\textit{minProd} = 2 \times 3 \times \dots \times k = k!$. If $\textit{minProd} > r$ (in particular, for $k \ge 10$, $10! = 3{,}628{,}800 > 10^6 \ge r$), no solution exists in the range, so return $0$ directly. Otherwise, set $l = \max(l, \textit{minProd})$ and allocate a boolean array `lookup` of size $r - l + 1$ for deduplication.

#### 2. Pruned Backtracking and Last-Level Multiple Marking

Call `backtrack(total, curr, cnt)`, where `total` is the product of factors chosen so far and we must pick `cnt` more strictly increasing factors starting from at least `curr`. The entry point is `backtrack(1, 2, k - 1)`:

- **Base case (`cnt === 1`)**: The last factor $f$ must satisfy $f \ge \textit{curr}$ and $l \le \textit{total} \cdot f \le r$, so its starting value is $\textit{start} = \max\big(\textit{curr}, \lceil l / \textit{total} \rceil\big)$. Step by `total` to enumerate `prod = total * start, total * (start + 1), ... <= r`; when visiting `lookup[prod - l]` for the first time, mark it as `1` and increment `result++`.
- **Recursive case (`cnt >= 2`)**: When choosing `curr`, the minimum possible final product of the remaining `cnt` factors is $\textit{mn} = \textit{total} \cdot \prod_{i=0}^{\textit{cnt}-1} (\textit{curr} + i)$. Recurse into `backtrack(total * curr, curr + 1, cnt - 1)` only if $\textit{mn} \le r$. Then increment `curr` by $1$ and update the lower bound in $O(1)$ via $\textit{mn} \leftarrow (\textit{mn} / \textit{curr}) \cdot (\textit{curr} + \textit{cnt})$, pruning and breaking immediately once $\textit{mn} > r$.

The time complexity is $O(k)$ if $k! > r$; otherwise, each valid $(k - 2)$-tuple of leading factors scans its multiples at the final level, giving an upper bound of $O\left(\frac{r (\log r)^{k-2}}{(k-2)!}\right)$ operations (since $k! \le r \le 10^6$ restricts $3 \le k \le 9$, this is very small in practice). The space complexity is $O(r - l + 1 + k)$ for the marker array `lookup` and the recursion stack of depth $k - 1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入因子数 k 与区间 [l, r]"]) --> A["计算最小 k 因子乘积 minProd 并检查是否大于 r"]
    A --> B["固定最小因子为 1 后对剩余 k-1 个递增因子 ≥ 2 回溯"]
    B --> C["乘积下界与上界剪枝并在叶子处直接定位最后一个因子范围"]
    C --> D["用标记数组 lookup 对落入 [l, r] 的乘积去重并计数"]
    D --> Z(["返回 K 乘积数总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4129 Count K-Products in Range.js](./4129%20Count%20K-Products%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-k-products-in-range/description/
 */

var countKProducts = function(k, l, r) {
  let minProd = 1;
  for (let i = 2; i <= k; i++) {
    minProd *= i;
    if (minProd > r) return 0;
  }
  if (l < minProd) l = minProd;

  const lookup = new Uint8Array(r - l + 1);
  let result = 0;

  function backtrack(total, curr, cnt) {
    if (cnt === 1) {
      const start = Math.max(curr, Math.floor((l + total - 1) / total));
      for (let prod = total * start; prod <= r; prod += total) {
        const idx = prod - l;
        if (lookup[idx] === 0) {
          lookup[idx] = 1;
          result++;
        }
      }
      return;
    }
    let mn = total;
    for (let i = 0; i < cnt; i++) mn *= curr + i;
    while (mn <= r) {
      backtrack(total * curr, curr + 1, cnt - 1);
      mn = (mn / curr) * (curr + cnt);
      curr++;
    }
  }

  backtrack(1, 2, k - 1);
  return result;
};
```

### Go

> 源码：[4129 Count K-Products in Range.go](./4129%20Count%20K-Products%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-k-products-in-range/description/

func countKProducts(k int, l int, r int) int {
	minProd := 1
	for i := 2; i <= k; i++ {
		minProd *= i
		if minProd > r {
			return 0
		}
	}
	if l < minProd {
		l = minProd
	}

	lookup := make([]bool, r-l+1)
	result := 0

	var backtrack func(total, curr, cnt int)
	backtrack = func(total, curr, cnt int) {
		if cnt == 1 {
			start := max(curr, (l+total-1)/total)
			for prod := total * start; prod <= r; prod += total {
				idx := prod - l
				if !lookup[idx] {
					lookup[idx] = true
					result++
				}
			}
			return
		}
		mn := int64(total)
		for i := 0; i < cnt; i++ {
			mn *= int64(curr + i)
		}
		for mn <= int64(r) {
			backtrack(total*curr, curr+1, cnt-1)
			mn = (mn / int64(curr)) * int64(curr+cnt)
			curr++
		}
	}

	backtrack(1, 2, k-1)
	return result
}
```

### Rust

> 源码：[4129 Count K-Products in Range.rs](./4129%20Count%20K-Products%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-k-products-in-range/description/

impl Solution {
    pub fn count_k_products(k: i32, l: i32, r: i32) -> i32 {
        let mut l = l as i64;
        let r = r as i64;
        if k <= 1 {
            l = l.max(2);
            return if l > r { 0 } else { (r - l + 1) as i32 };
        }

        let mut min_prod = 1i64;
        for i in 2..=k as i64 {
            match min_prod.checked_mul(i) {
                Some(p) if p <= r => min_prod = p,
                _ => return 0,
            }
        }
        if l < min_prod {
            l = min_prod;
        }
        if l > r {
            return 0;
        }

        let mut lookup = vec![0u8; (r - l + 1) as usize];
        let mut result = 0i32;

        fn backtrack(
            total: i64,
            mut curr: i64,
            cnt: i32,
            l: i64,
            r: i64,
            lookup: &mut [u8],
            result: &mut i32,
        ) {
            if cnt == 1 {
                let start = curr.max((l + total - 1) / total);
                let mut prod = total * start;
                while prod <= r {
                    let idx = (prod - l) as usize;
                    if lookup[idx] == 0 {
                        lookup[idx] = 1;
                        *result += 1;
                    }
                    prod += total;
                }
                return;
            }

            let mut mn = total as i128;
            for i in 0..cnt as i128 {
                mn *= curr as i128 + i;
            }
            let r128 = r as i128;
            while mn <= r128 {
                backtrack(total * curr, curr + 1, cnt - 1, l, r, lookup, result);
                mn = (mn / curr as i128) * (curr as i128 + cnt as i128);
                curr += 1;
            }
        }

        backtrack(1, 2, k - 1, l, r, &mut lookup, &mut result);
        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4129](https://leetcode.cn/problems/count-k-products-in-range/description/) · [LeetCode #4129](https://leetcode.com/problems/count-k-products-in-range/description/)。
