# [3802. 给纸张涂色的方式数量 (Number of Ways to Paint Sheets) 🔒](https://leetcode.cn/problems/number-of-ways-to-paint-sheets/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-paint-sheets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/) | 源码：[JavaScript](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.js) · [Go](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.go) · [Rust](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>n</code>&nbsp;表示纸张的数量。</p>

<p>同时给定一个长度为&nbsp;<code>m</code>&nbsp;的整数数组&nbsp;<code>limit</code>，其中&nbsp;<code>limit[i]</code> 是使用颜色 <code>i</code>&nbsp;能够涂色的最大纸张数。</p>

<p>你必须在下列条件下给 <strong>所有</strong>&nbsp;<code>n</code>&nbsp;张纸涂色：</p>

<ul>
	<li><strong>恰好使用两种不同</strong>&nbsp;颜色。</li>
	<li>每种颜色必须覆盖 <strong>连续的一段</strong> 纸张。</li>
	<li>用颜色 <code>i</code> 涂的纸张数量不能超过 <code>limit[i]</code>。</li>
</ul>

<p>返回一个整数表示给所有纸张染色的 <strong>不同</strong>&nbsp;方式数量。由于答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取模的结果。</p>

<p><strong>注意：</strong>如果 <strong>至少</strong> 有一张纸涂上了不同的颜色，就是不同的两种方式。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, limit = [3,1,2]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><b>解释：</b></p>
对于每个有序数对&nbsp;<code>(i, j)</code>，其中颜色&nbsp;<code>i</code>&nbsp;被用于给第一段涂色，颜色&nbsp;<code>j</code>&nbsp;被用于给第二段涂色（<code>i != j</code>），<code>x</code> 和&nbsp;<code>4 - x</code>&nbsp;的分割是有效的，当且仅当&nbsp;<code>1 &lt;= x &lt;= limit[i]</code> 且&nbsp;<code>1 &lt;= 4 - x &lt;= limit[j]</code>。

<p>合法的数对以及数量是：</p>

<ul>
	<li><code>(0, 1): x = 3</code></li>
	<li><code>(0, 2): x = 2, 3</code></li>
	<li><code>(1, 0): x = 1</code></li>
	<li><code>(2, 0): x = 1, 2</code></li>
</ul>

<p>因此，总共有 6 种有效的方式。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, limit = [1,2]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>对于每个有序数对&nbsp;<code>(i, j)</code>，其中颜色&nbsp;<code>i</code>&nbsp;被用于给第一段涂色，颜色&nbsp;<code>j</code>&nbsp;被用于给第二段涂色（<code>i != j</code>），<code>x</code> 和 <code>3 - x</code>&nbsp;的分割是有效的，当且仅当&nbsp;<code>1 &lt;= x &lt;= limit[i]</code> 且&nbsp;<code>1 &lt;= 3 - x &lt;= limit[j]</code>。</p>

<p>合法的数对和数量是：</p>

<ul>
	<li><code>(0, 1): x = 1</code></li>
	<li><code>(1, 0): x = 2</code></li>
</ul>

<p>因此，总共有 2 种合法的方式。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 3, limit = [2,2]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>对于每个有序数对&nbsp;<code>(i, j)</code>，其中颜色&nbsp;<code>i</code>&nbsp;被用于给第一段涂色，颜色&nbsp;<code>j</code>&nbsp;被用于给第二段涂色（<code>i != j</code>），<code>x</code> 和 <code>3 - x</code>&nbsp;的分割是有效的，当且仅当&nbsp;<code>1 &lt;= x &lt;= limit[i]</code> 且&nbsp;<code>1 &lt;= 3 - x &lt;= limit[j]</code>。</p>

<p>合法的数对和数量是：</p>

<ul>
	<li><code>(0, 1): x = 1, 2</code></li>
	<li><code>(1, 0): x = 1, 2</code></li>
</ul>

<p>因此，总共有 4 种合法的方式。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>2 &lt;= m == limit.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= limit[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 须用恰好两种颜色、各涂一段连续纸张，且张数不超过对应 $\textit{limit}$。 $n \le 10^9$，不能按纸张枚举分割点。
>
> 对有序颜色对 $(i,j)$，合法分割点 $x$ 落在一个由 $n$ 与两个上限决定的整数区间内，区间长度可 $O(1)$ 求出。
>
> 颜色数 $m \le 10^5$，两两枚举达 $O(m^2)$，在 $n$ 已闭式处理后仍过慢。瓶颈在于如何对大量上限做批量计数。
>
> 注意到每种颜色的贡献只取决于其上限与 $n$ 的相对大小，可按 $\textit{limit}$ 排序后用前缀信息累加区间长度，再对 $10^9+7$ 取模。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must use exactly two colors, each on a contiguous block, without exceeding $\textit{limit}$. $n \le 10^9$ forbids enumerating cut positions sheet by sheet.
>
> For an ordered pair $(i,j)$, valid cuts $x$ form an integer interval determined by $n$ and the two limits, whose length is $O(1)$.
>
> With $m \le 10^5$, pairing every two colors is $O(m^2)$ even after the cut is closed-form. The bottleneck is counting many limits at once.
>
> Each color's contribution depends only on how its limit sits relative to $n$. Sorting $\textit{limit}$ and accumulating interval lengths with prefix sums yields the answer modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与颜色上限数组 limit"]) --> A["截断上限为 min(limit[i], n-1) 并排序求后缀和"]
    A --> B["枚举一种颜色作为首段固定其上限 a"]
    B --> C["双指针定位能与之凑满 n 且满足总长的配对颜色区间"]
    C --> D["利用区间长度闭式与后缀和 O(1) 批量累加合法方式"]
    D --> E["对 10^9 + 7 取模并继续下一颜色"]
    E --> Z(["返回涂色方案总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3802 Number of Ways to Paint Sheets.js](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/
 */

var numberOfWays = function(n, limit) {
  const MOD = 1000000007;
  const m = limit.length;
  const arr = new Array(m);
  for (let i = 0; i < m; i++) {
    arr[i] = limit[i] < n - 1 ? limit[i] : n - 1;
  }
  arr.sort((a, b) => a - b);
  const suffix = new Float64Array(m + 1);
  for (let i = m - 1; i >= 0; i--) {
    suffix[i] = suffix[i + 1] + arr[i];
  }
  let result = 0;
  for (let i = m - 1, j = 0; i >= 0; i--) {
    while (j < m && arr[i] + arr[j] < n) {
      j++;
    }
    let cnt = (arr[i] - n + 1) * (m - j) + suffix[j];
    if (i >= j) {
      cnt -= 2 * arr[i] - n + 1;
    }
    result = (result + cnt) % MOD;
  }
  return result;
};
```

### Go

> 源码：[3802 Number of Ways to Paint Sheets.go](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/

import "slices"

func numberOfWays(n int, limit []int) int {
	const mod int64 = 1000000007
	m := len(limit)
	arr := make([]int, m)
	for i, v := range limit {
		if v < n-1 {
			arr[i] = v
		} else {
			arr[i] = n - 1
		}
	}
	slices.Sort(arr)

	suffix := make([]int64, m+1)
	for i := m - 1; i >= 0; i-- {
		suffix[i] = suffix[i+1] + int64(arr[i])
	}

	var result int64
	n64 := int64(n)
	for i, j := m-1, 0; i >= 0; i-- {
		for j < m && arr[i]+arr[j] < n {
			j++
		}
		ai := int64(arr[i])
		cnt := (ai-n64+1)*int64(m-j) + suffix[j]
		if i >= j {
			cnt -= 2*ai - n64 + 1
		}
		result = (result + cnt%mod) % mod
	}
	return int(result)
}
```

### Rust

> 源码：[3802 Number of Ways to Paint Sheets.rs](./3802%20Number%20of%20Ways%20to%20Paint%20Sheets.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/

impl Solution {
    pub fn number_of_ways(n: i32, limit: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n64 = n as i64;
        let m = limit.len();
        let mut arr: Vec<i64> = limit.into_iter().map(|x| (x as i64).min(n64 - 1)).collect();
        arr.sort_unstable();

        let mut suffix = vec![0i64; m + 1];
        for i in (0..m).rev() {
            suffix[i] = suffix[i + 1] + arr[i];
        }

        let mut result = 0i64;
        let mut j = 0;
        for i in (0..m).rev() {
            while j < m && arr[i] + arr[j] < n64 {
                j += 1;
            }
            let mut cnt = (arr[i] - n64 + 1) * (m - j) as i64 + suffix[j];
            if i >= j {
                cnt -= 2 * arr[i] - n64 + 1;
            }
            result = (result + cnt).rem_euclid(MOD);
        }
        result as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3802](https://leetcode.cn/problems/number-of-ways-to-paint-sheets/description/) · [LeetCode #3802](https://leetcode.com/problems/number-of-ways-to-paint-sheets/description/)。
