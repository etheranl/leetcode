# [2183. 统计可以被 K 整除的下标对数目 (Count Array Pairs Divisible by K)](https://leetcode.cn/problems/count-array-pairs-divisible-by-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/count-array-pairs-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-array-pairs-divisible-by-k/description/) | 源码：[JavaScript](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.js) · [Go](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.go) · [Rust](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code> ，返回满足下述条件的下标对 <code>(i, j)</code> 的数目：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt;= n - 1</code> 且</li>
	<li><code>nums[i] * nums[j]</code> 能被 <code>k</code> 整除。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5], k = 2
<strong>输出：</strong>7
<strong>解释：</strong>
共有 7 对下标的对应积可以被 2 整除：
(0, 1)、(0, 3)、(1, 2)、(1, 3)、(1, 4)、(2, 3) 和 (3, 4)
它们的积分别是 2、4、6、8、10、12 和 20 。
其他下标对，例如 (0, 2) 和 (2, 4) 的乘积分别是 3 和 15 ，都无法被 2 整除。    
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4], k = 5
<strong>输出：</strong>0
<strong>解释：</strong>不存在对应积可以被 5 整除的下标对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计 $i<j$ 且 $\textit{nums}[i]\cdot\textit{nums}[j]$ 能被 $k$ 整除的对数。 $n\le 10^5$，二重循环不可行。乘积对 $k$ 取模只取决于 $\gcd(\textit{nums}[i],k)$ 与 $\gcd(\textit{nums}[j],k)$ 能否拼满 $k$ 的全部素因子。
>
> 将每个数换成 $\gcd(x,k)$，取值不过 $k$ 的约数个数。对约数计数后，枚举约数对 $(a,b)$，若 $a\cdot b$ 被 $k$ 整除则按频次组合成对。
>
> 哈希表统计约数频次，两重枚举约数即可在可接受时间内完成。题面代码栏留空，思考按该数论计数给出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count pairs whose product is divisible by $k$. $n\le 10^5$ forbids a double loop. Whether $a\cdot b$ is $0$ modulo $k$ depends only on $\gcd(a,k)$ and $\gcd(b,k)$ covering every prime power in $k$.
>
> Replace each value by $\gcd(x,k)$, whose distinct values are the divisors of $k$. After counting those gcds, enumerate divisor pairs $(a,b)$ whose product is a multiple of $k$ and combine frequencies.
>
> A hash map of gcd frequencies plus a double loop over divisors is enough. The code tabs are empty; this write-up follows that number-theoretic count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与整数 k"]) --> A["初始化哈希表 map 记录约数频次，pairs = 0"]
    A --> B["遍历 nums 中每个元素 num"]
    B --> C["计算 g1 = gcd(num, k)"]
    C --> D["枚举 map 中已有 (g2, count)"]
    D --> E{"(g1 × g2) mod k = 0?"}
    E -->|"是"| F["pairs 累加 count"]
    E -->|"否"| G["将 g1 频次存入 map 加 1"]
    F --> G
    G --> B
    B -->|"遍历结束"| Z(["返回 pairs"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2183 Count Array Pairs Divisible by K.js](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-array-pairs-divisible-by-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countPairs = function(nums, k) {
  const map = new Map();
  let pairs = 0;

  for (const num of nums) {
    const gcd1 = gcd(num, k);
    for (const [gcd2, count] of map) {
      if ((gcd1 * gcd2) % k === 0) {
        pairs += count;
      }
    }
    map.set(gcd1, (map.get(gcd1) || 0) + 1);
  }

  return pairs;
};

function gcd(a, b) {
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}
```

### Go

> 源码：[2183 Count Array Pairs Divisible by K.go](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-array-pairs-divisible-by-k/description/

import "math"

func countPairs(nums []int, k int) int64 {
	n := int(math.Sqrt(float64(k)))
	gcds, res := make(map[int]int, n), 0
	for _, num := range nums {
		gcds[gcd(num, k)]++
	}

	for a, n1 := range gcds {
		for b, n2 := range gcds {
			if a > b || (a*b)%k != 0 {
				continue
			}
			if a != b {
				res += n1 * n2
			} else { // a == b
				res += n1 * (n1 - 1) / 2
			}
		}
	}
	return int64(res)
}

func gcd(a, b int) int {
	for a%b != 0 {
		a, b = b, a%b
	}
	return b
}
```

### Rust

> 源码：[2183 Count Array Pairs Divisible by K.rs](./2183%20Count%20Array%20Pairs%20Divisible%20by%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-array-pairs-divisible-by-k/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::num::NonZeroU32;

impl Solution {
    fn gcd(mut x: u32, mut y: NonZeroU32) -> NonZeroU32 {
        while let Some(z) = NonZeroU32::new(x % y) {
            x = y.get();
            y = z;
        }

        y
    }

    pub fn count_pairs(nums: Vec<i32>, k: i32) -> i64 {
        let k = NonZeroU32::new(k.cast_unsigned()).unwrap();
        let mut factors = Vec::new();
        let middle = NonZeroU32::new(k.get().isqrt()).unwrap();

        for candidate in 1..middle.get() {
            let candidate = NonZeroU32::new(candidate).unwrap();

            if k.get() % candidate == 0 {
                factors.extend([candidate, NonZeroU32::new(k.get() / candidate).unwrap()]);
            }
        }

        if k.get() % middle == 0 {
            if middle.get() * middle.get() == k.get() {
                factors.push(middle);
            } else {
                factors.extend([middle, NonZeroU32::new(k.get() / middle).unwrap()]);
            }
        }

        let mut counts = HashMap::<_, u32>::new();

        nums.into_iter().fold(0_u64, |mut result, num| {
            let num = num.cast_unsigned();

            result += u64::from(counts.get(&(k.get() / Self::gcd(num, k))).copied().unwrap_or(0));

            for &factor in &factors {
                if num % factor == 0 {
                    match counts.entry(factor.get()) {
                        Entry::Occupied(entry) => *entry.into_mut() += 1,
                        Entry::Vacant(entry) => {
                            entry.insert(1);
                        }
                    }
                }
            }

            result
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Go 题解实现参考自 [halfrost/LeetCode-Go](https://github.com/halfrost/LeetCode-Go)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2183](https://leetcode.cn/problems/count-array-pairs-divisible-by-k/description/) · [LeetCode #2183](https://leetcode.com/problems/count-array-pairs-divisible-by-k/description/)。
