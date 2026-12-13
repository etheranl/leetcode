# [3890. 可由多种立方和构造的整数 (Integers With Multiple Sum of Two Cubes)](https://leetcode.cn/problems/integers-with-multiple-sum-of-two-cubes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`计数`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/integers-with-multiple-sum-of-two-cubes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/) | 源码：[JavaScript](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.js) · [Go](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.go) · [Rust](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>当存在<strong>&nbsp;至少&nbsp;</strong>两组不同的整数对 <code>(a, b)</code> 满足以下条件时，整数 <code>x</code> 被称为<strong>&nbsp;好整数</strong>：</p>

<ul>
	<li><code>a</code> 和 <code>b</code> 是正整数。</li>
	<li><code>a &lt;= b</code></li>
	<li><code>x = a<sup>3</sup> + b<sup>3</sup></code></li>
</ul>

<p>返回一个数组，其中包含所有小于等于 <code>n</code> 的好整数，并按升序排序。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4104</span></p>

<p><strong>输出：</strong> <span class="example-io">[1729,4104]</span></p>

<p><strong>解释：</strong></p>

<p>在小于等于 4104 的整数中，好整数包括：</p>

<ul>
	<li>1729：<code>1<sup>3</sup> + 12<sup>3</sup> = 1729</code>，以及 <code>9<sup>3</sup> + 10<sup>3</sup> = 1729</code>。</li>
	<li>4104：<code>2<sup>3</sup> + 16<sup>3</sup> = 4104</code>，以及 <code>9<sup>3</sup> + 15<sup>3</sup> = 4104</code>。</li>
</ul>

<p>因此，答案是 <code>[1729, 4104]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 578</span></p>

<p><strong>输出：</strong> <span class="example-io">[]</span></p>

<p><strong>解释：</strong></p>

<p>不存在小于等于 578 的好整数，因此答案是空数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 二分查找

> **思考**
>
> 好整数是能写成至少两种 $a^3+b^3$（ $1 \le a \le b$）的数，求不超过 $n$ 的全部。 $n \le 10^9$。
>
> $a,b > 1000$ 时立方和已超过 $10^9$，枚举范围有限，可离线预处理全部好数。
>
> 双重循环统计每个立方和的表示数，筛出出现多于一次的值并排序。
>
> 查询时二分上界，返回前缀。

我们注意到，当 $a$ 或 $b$ 大于 $1000$ 时，式子 $a^3 + b^3 > 10^9$。因此，我们只需要枚举 $1 \leq a \leq b \leq 1000$，统计每个整数 $x = a^3 + b^3$ 的出现次数。最后，筛选出出现次数大于 $1$ 的整数，并按升序排序，得到所有的好整数。

我们将所有好整数预处理出来，存储在数组 $\textit{GOOD}$ 中。对于每个查询，我们使用二分查找找到 $\textit{GOOD}$ 中第一个大于 $n$ 的整数的索引 $\textit{idx}$，返回 $\textit{GOOD}$ 中前 $\textit{idx}$ 个整数即可。

时间复杂度 $O(m^2 + k \log k)$，空间复杂度 $O(k)$。其中 $m = 1000$ 是枚举的范围，而 $k$ 是好整数的数量。

## Solution Explanation (English)

### Solution 1: Preprocessing + Binary Search

> **Thinking**
>
> A good integer has at least two writings $a^3+b^3$ with $1 \le a \le b$. We want all such values $\le n$, and $n \le 10^9$.
>
> If $a$ or $b$ exceeds $1000$ the sum already exceeds $10^9$, so the search range is finite and can be precomputed.
>
> A double loop counts representations of each sum of cubes; values with more than one representation are sorted.
>
> A query binary-searches the upper bound and returns that prefix.

We observe that when $a$ or $b$ is greater than $1000$, the expression $a^3 + b^3 > 10^9$. Therefore, we only need to enumerate $1 \leq a \leq b \leq 1000$ and count the occurrences of each integer $x = a^3 + b^3$. Finally, we filter out the integers that appear more than once and sort them in ascending order to obtain all good integers.

We preprocess all good integers and store them in an array $\textit{GOOD}$. For each query, we use binary search to find the index $\textit{idx}$ of the first integer in $\textit{GOOD}$ that is greater than $n$, then return the first $\textit{idx}$ integers in $\textit{GOOD}$.

The time complexity is $O(m^2 + k \log k)$, and the space complexity is $O(k)$, where $m = 1000$ is the enumeration range and $k$ is the number of good integers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入上界 n"]) --> A["离线枚举 1 ≤ a ≤ b ≤ 1000 统计立方和 a^3 + b^3 频次"]
    A --> B["筛选出现至少 2 次的数并升序存入数组 GOOD"]
    B --> C["二分查找 GOOD 中首个大于 n 的位置 idx"]
    C --> Z(["返回前缀切片 GOOD[0..idx-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3890 Integers With Multiple Sum of Two Cubes.js](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/
 */

const LIMIT = 1e9;
const GOOD = (()=>{
    const cnt = new Map();
    const cubes = Array.from({
        length: 1001
    }, (_1, i)=>i * i * i);
    for(let a = 1; a <= 1000; a++){
        for(let b = a; b <= 1000; b++){
            const x = cubes[a] + cubes[b];
            if (x > LIMIT) break;
            cnt.set(x, (cnt.get(x) ?? 0) + 1);
        }
    }
    const res = [];
    for (const [x, v] of cnt.entries()){
        if (v > 1) res.push(x);
    }
    res.sort((a, b)=>a - b);
    return res;
})();
/**
 * @param {number} n
 * @return {number[]}
 */
function findGoodIntegers(n) {
    const idx = _sortedLastIndex(GOOD, n);
    return GOOD.slice(0, idx);
}

function _sortedLastIndex(a, x) { let l = 0, r = a.length; while (l < r) { const m = (l + r) >>> 1; if (a[m] <= x) l = m + 1; else r = m; } return l; }
```

### Go

> 源码：[3890 Integers With Multiple Sum of Two Cubes.go](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.go)

```go
// @desc see:https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/

var GOOD []int

func init() {
	const LIMIT = 1e9

	cnt := make(map[int]int)
	cubes := make([]int, 1001)

	for i := 0; i <= 1000; i++ {
		cubes[i] = i * i * i
	}

	for a := 1; a <= 1000; a++ {
		for b := a; b <= 1000; b++ {
			x := cubes[a] + cubes[b]
			if x > LIMIT {
				break
			}
			cnt[x]++
		}
	}

	for x, v := range cnt {
		if v > 1 {
			GOOD = append(GOOD, x)
		}
	}

	sort.Ints(GOOD)
}

func findGoodIntegers(n int) []int {
	idx := sort.Search(len(GOOD), func(i int) bool {
		return GOOD[i] > n
	})
	return GOOD[:idx]
}
```

### Rust

> 源码：[3890 Integers With Multiple Sum of Two Cubes.rs](./3890%20Integers%20With%20Multiple%20Sum%20of%20Two%20Cubes.rs)

```rust
// @desc see:https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/

use std::collections::HashMap;
use std::sync::OnceLock;

impl Solution {
    pub fn find_good_integers(n: i32) -> Vec<i32> {
        static GOOD: OnceLock<Vec<i32>> = OnceLock::new();
        let good = GOOD.get_or_init(|| {
            const LIMIT: i64 = 1_000_000_000;
            let cubes: Vec<i64> = (0..=1000_i64).map(|i| i * i * i).collect();
            let mut cnt: HashMap<i32, i32> = HashMap::new();
            for a in 1..=1000 {
                for b in a..=1000 {
                    let x = cubes[a] + cubes[b];
                    if x > LIMIT {
                        break;
                    }
                    *cnt.entry(x as i32).or_insert(0) += 1;
                }
            }
            let mut res: Vec<i32> = cnt
                .into_iter()
                .filter_map(|(x, v)| if v > 1 { Some(x) } else { None })
                .collect();
            res.sort_unstable();
            res
        });
        let idx = good.partition_point(|&x| x <= n);
        good[..idx].to_vec()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3890](https://leetcode.cn/problems/integers-with-multiple-sum-of-two-cubes/description/) · [LeetCode #3890](https://leetcode.com/problems/integers-with-multiple-sum-of-two-cubes/description/)。
