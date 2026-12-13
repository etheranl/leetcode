# [3490. 统计美丽整数的数目 (Count Beautiful Numbers)](https://leetcode.cn/problems/count-beautiful-numbers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-beautiful-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-beautiful-numbers/description/) | 源码：[JavaScript](./3490%20Count%20Beautiful%20Numbers.js) · [Go](./3490%20Count%20Beautiful%20Numbers.go) · [Rust](./3490%20Count%20Beautiful%20Numbers.rs)

## 题目描述

<p data-end="387" data-start="189">给你两个正整数&nbsp;<code><font face="monospace">l</font></code>&nbsp;和&nbsp;<code><font face="monospace">r</font></code>&nbsp;。如果正整数每一位上的数字的乘积可以被这些数字之和整除，则认为该整数是一个 <strong>美丽整数</strong> 。</p>

<p data-end="529" data-start="448">统计并返回&nbsp;<code>l</code>&nbsp;和&nbsp;<code>r</code> 之间（包括 <code>l</code> 和 <code>r</code> ）的 <strong>美丽整数</strong> 的数目。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>l = 10, r = 20</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>范围内的美丽整数为&nbsp;10 和 20 。</p>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">l = 1, r = 15</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">10</span></p>

<p><b>解释：</b></p>

<p>范围内的美丽整数为 1、2、3、4、5、6、7、8、9 和 10 。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= l &lt;= r &lt; 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 美丽数要求各位数字之积能被各位之和整除。统计 $[l,r]$ 中的个数，值域大，只能数位 DP。
>
> 积增长快但因子只含 $2,3,5,7$；和至多 $9\times$ 位数。状态记位置、是否贴上界、是否仍为前导零、当前和与积（或积的质因子指数）。
>
> 分别算 $[1,r]$ 与 $[1,l-1]$ 再相减。前导零时积保持 $1$、和不累加，避免把 $0$ 乘进积里。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A beautiful number has digit-product divisible by digit-sum. The range is large, so we count with digit DP.
>
> The product’s primes are only $2,3,5,7$; the sum is at most $9$ times the length. A state stores position, tight flag, leading-zero flag, current sum, and product (or prime exponents).
>
> Subtract the count on $[1,l-1]$ from $[1,r]$. Leading zeros keep product $1$ and add nothing to the sum, so a $0$ is not multiplied in too early.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间边界 l 与 r"]) --> A["将问题拆为 count(r) - count(l - 1)"]
    A --> B["从高位到低位进行数位 DP，状态记数位和、数位积与贴界"]
    B --> C["处理前导零时积保持 1 且不累乘 0"]
    C --> D["末位筛选数位积能被数位和整除的状态累加"]
    D --> Z(["返回美丽整数个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3490 Count Beautiful Numbers.js](./3490%20Count%20Beautiful%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-beautiful-numbers/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var beautifulNumbers = function(l, r) {
  const count = (x) => {
    if (x <= 0) return 0;
    const s = String(x);
    let dp = [new Map(), new Map()];
    dp[1].set(100, 1);
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i) - 48;
      const next = [new Map(), new Map()];
      for (let b = 0; b < 2; b++) {
        const limit = b ? c : 9;
        for (const [key, cnt] of dp[b]) {
          const total = key % 100;
          const mul = (key - total) / 100;
          for (let d = 0; d <= limit; d++) {
            const nb = b && d === c ? 1 : 0;
            const nmul = total === 0 && d === 0 ? mul : mul * d;
            const nkey = nmul * 100 + (total + d);
            next[nb].set(nkey, (next[nb].get(nkey) || 0) + cnt);
          }
        }
      }
      dp = next;
    }
    let res = 0;
    for (let b = 0; b < 2; b++) {
      for (const [key, cnt] of dp[b]) {
        const total = key % 100;
        const mul = (key - total) / 100;
        if (total > 0 && mul % total === 0) res += cnt;
      }
    }
    return res;
  };
  return count(r) - count(l - 1);
};
```

### Go

> 源码：[3490 Count Beautiful Numbers.go](./3490%20Count%20Beautiful%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/count-beautiful-numbers/description/

import (
	"slices"
	"strconv"
)
type tuple struct{ i, m, s int }

var memo = map[tuple]int{}
var high []byte

func dfs(i, m, s int, isLimit, isNum bool) (res int) {
	if i < 0 {
		if s == 0 || m%s > 0 {
			return 0
		}
		return 1
	}
	if !isLimit && isNum {
		t := tuple{i, m, s}
		if v, ok := memo[t]; ok {
			return v
		}
		defer func() { memo[t] = res }()
	}

	hi := 9
	if isLimit {
		hi = int(high[i] - '0')
	}

	d := 0
	if !isNum {
		res = dfs(i-1, m, s, false, false) // 什么也不填
		d = 1
	}
	// 枚举填数字 d
	for ; d <= hi; d++ {
		res += dfs(i-1, m*d, s+d, isLimit && d == hi, true)
	}
	return
}

func calc(r int) int {
	high = []byte(strconv.Itoa(r))
	slices.Reverse(high)
	return dfs(len(high)-1, 1, 0, true, false)
}

func beautifulNumbers(l, r int) int {
	return calc(r) - calc(l-1)
}
```

### Rust

> 源码：[3490 Count Beautiful Numbers.rs](./3490%20Count%20Beautiful%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-beautiful-numbers/description/

use std::collections::HashMap;

impl Solution {
    pub fn beautiful_numbers(l: i32, r: i32) -> i32 {
        fn dfs(
            i: isize,
            m: i64,
            s: i32,
            is_limit: bool,
            is_num: bool,
            high: &[u8],
            memo: &mut HashMap<(isize, i64, i32), i32>,
        ) -> i32 {
            if i < 0 {
                return if s > 0 && m % (s as i64) == 0 { 1 } else { 0 };
            }
            if !is_limit && is_num {
                if let Some(&v) = memo.get(&(i, m, s)) {
                    return v;
                }
            }

            let hi = if is_limit {
                (high[i as usize] - b'0') as i32
            } else {
                9
            };

            let mut res = 0i32;
            let mut d = 0i32;
            if !is_num {
                res += dfs(i - 1, m, s, false, false, high, memo);
                d = 1;
            }
            while d <= hi {
                res += dfs(
                    i - 1,
                    m * (d as i64),
                    s + d,
                    is_limit && d == hi,
                    true,
                    high,
                    memo,
                );
                d += 1;
            }

            if !is_limit && is_num {
                memo.insert((i, m, s), res);
            }
            res
        }

        fn calc(x: i32, memo: &mut HashMap<(isize, i64, i32), i32>) -> i32 {
            let mut high: Vec<u8> = x.to_string().into_bytes();
            high.reverse();
            dfs(high.len() as isize - 1, 1, 0, true, false, &high, memo)
        }

        let mut memo = HashMap::new();
        calc(r, &mut memo) - calc(l - 1, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #3490](https://leetcode.cn/problems/count-beautiful-numbers/description/) · [LeetCode #3490](https://leetcode.com/problems/count-beautiful-numbers/description/)。
