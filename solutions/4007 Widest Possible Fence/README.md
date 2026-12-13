# [4007. 栅栏的最宽宽度 (Widest Possible Fence)](https://leetcode.cn/problems/widest-possible-fence/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/widest-possible-fence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/widest-possible-fence/description/) | 源码：[JavaScript](./4007%20Widest%20Possible%20Fence.js) · [Go](./4007%20Widest%20Possible%20Fence.go) · [Rust](./4007%20Widest%20Possible%20Fence.rs)

## 题目描述

<p>给你一个整数数组 <code>planks</code>，其中 <code>planks[i]</code> 表示第 <code>i</code>&nbsp;块木板的高度。每块木板的宽度为 1 个单位。</p>

<p>你想要用木板建造一个栅栏，栅栏中的所有木板必须具有 <strong>相同</strong> 的高度。</p>

<p>你可以直接使用原本的木板，或者将两块不同的原始木板组合成一块新木板，其高度 <strong>等于</strong> 这两块木板的高度之和。每块原始木板 <strong>最多</strong> 只能使用一次，并且不需要使用所有的原始木板。</p>

<p>返回可以建造的栅栏的 <strong>最大可能宽度</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">planks = [1,3,2,5,7,5,4,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>我们可以得到四块高度为 5 的木板。</p>

<ul>
	<li><code>planks[3] = 5</code></li>
	<li><code>planks[5] = 5</code></li>
	<li><code>planks[0] + planks[6] = 1 + 4 = 5</code></li>
	<li><code>planks[1] + planks[2] = 3 + 2 = 5</code></li>
</ul>

<p>因此，最大宽度为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">planks = [2,3,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>即使组合两块不同的原始木板，也不可能形成两块高度相同的木板。</li>
	<li>由于不需要使用所有的原始木板，我们可以选择任意一块木板作为栅栏。</li>
	<li>因此，最大可能宽度为 1。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= planks.length &lt;= 1000</code></li>
	<li><code>1 &lt;= planks[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 同一行栅栏必须等高，木板可以单根使用、两根同高叠放，或两根不同高叠放。若按木板逐根搜索组合，方案数随 $n$ 增长过快。
>
> 高度先计数后，每一种目标行高只来自「高度 $h$ 本身」「两根 $h/2$」或「一对 $x+y=h$」。同一根木板不会同时进入两种配对，故可按高度对直接累加列数。
>
> $n\le 1000$，枚举所有有序高度对是 $O(m^2)$，取这些列数的最大值即可。

我们先用哈希表 $\textit{cnt}$ 统计每种高度木板的数量。

对于目标高度 $h$，能够得到的高度为 $h$ 的木板数量由三部分组成：

- 直接使用高度为 $h$ 的木板，共 $\textit{cnt}[h]$ 块；
- 若 $h$ 为偶数，两块高度为 $h/2$ 的木板可以组合成一块，共 $\lfloor \textit{cnt}[h/2] / 2 \rfloor$ 块；
- 对于满足 $x + y = h$ 且 $x < y$ 的每对高度，可以组合出 $\min(\textit{cnt}[x], \textit{cnt}[y])$ 块。

对于固定的 $h$，这三部分以及不同的 $(x, h - x)$ 高度对所涉及的原始木板互不重叠，因此可以直接相加。

我们枚举 $\textit{cnt}$ 中的每种高度 $x$，把贡献累加到哈希表 $t$ 中：

- $t[x] \mathrel{+}= \textit{cnt}[x]$，表示直接使用高度为 $x$ 的木板；
- $t[2x] \mathrel{+}= \lfloor \textit{cnt}[x] / 2 \rfloor$，表示两块高度为 $x$ 的木板两两组合；
- 对于每种高度 $y > x$， $t[x + y] \mathrel{+}= \min(\textit{cnt}[x], \textit{cnt}[y])$，表示高度 $x$ 与高度 $y$ 的木板组合。

答案即为 $t$ 中的最大值。

时间复杂度 $O(n + m^2)$，空间复杂度 $O(m)$。其中 $n$ 为木板数量， $m$ 为不同高度的数量， $m \leq n$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Every column of the fence must share one height. A plank may be used alone, two equal planks may be stacked, or two different heights may be stacked. Searching combinations plank by plank grows too quickly in $n$.
>
> After counting heights, each target height comes from height $h$ itself, two copies of $h/2$, or a pair $x+y=h$. A plank cannot join two pairings at once, so we may add column counts over height pairs directly.
>
> With $n\le 1000$, enumerating ordered height pairs is $O(m^2)$. The answer is the maximum among those column counts.

We first use a hash table $\textit{cnt}$ to count the number of planks of each height.

For a target height $h$, the number of planks of height $h$ we can obtain consists of three parts:

- Using planks of height $h$ directly, giving $\textit{cnt}[h]$ planks;
- If $h$ is even, two planks of height $h/2$ can be combined into one, giving $\lfloor \textit{cnt}[h/2] / 2 \rfloor$ planks;
- For each pair of heights $x + y = h$ with $x < y$, we can combine $\min(\textit{cnt}[x], \textit{cnt}[y])$ planks.

For a fixed $h$, these three parts and the different height pairs $(x, h - x)$ involve disjoint sets of original planks, so they can be summed directly.

We iterate over each height $x$ in $\textit{cnt}$ and accumulate the contributions into another hash table $t$:

- $t[x] \mathrel{+}= \textit{cnt}[x]$, using planks of height $x$ directly;
- $t[2x] \mathrel{+}= \lfloor \textit{cnt}[x] / 2 \rfloor$, pairing up two planks of height $x$;
- For each height $y > x$, $t[x + y] \mathrel{+}= \min(\textit{cnt}[x], \textit{cnt}[y])$, combining planks of heights $x$ and $y$.

The answer is the maximum value in $t$.

The time complexity is $O(n + m^2)$, and the space complexity is $O(m)$, where $n$ is the number of planks and $m$ is the number of distinct heights, with $m \leq n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入木板高度数组 planks"]) --> A["哈希表 cnt 统计各高度木板数量"]
    A --> B["初始化目标行高宽度表 t"]
    B --> C["枚举有序高度对 (x, y) 及同高 2x, 单根 x"]
    C --> D["累加单根、同高对折与异高配对的列数到 t"]
    D --> E["取所有目标高度在 t 中的最大列数"]
    E --> Z(["返回最宽栅栏宽度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4007 Widest Possible Fence.js](./4007%20Widest%20Possible%20Fence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/widest-possible-fence/description/
 */

/**
 * @param {number[]} planks
 * @return {number}
 */
function maximumWidth(planks) {
    const cnt = new Map();
    for (const x of planks){
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const t = new Map();
    let ans = 0;
    for (const [x, v1] of cnt){
        t.set(x, (t.get(x) ?? 0) + v1);
        ans = Math.max(ans, t.get(x));
        t.set(x * 2, (t.get(x * 2) ?? 0) + Math.floor(v1 / 2));
        ans = Math.max(ans, t.get(x * 2));
        for (const [y, v2] of cnt){
            if (y > x) {
                const key = x + y;
                t.set(key, (t.get(key) ?? 0) + Math.min(v1, v2));
                ans = Math.max(ans, t.get(key));
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4007 Widest Possible Fence.go](./4007%20Widest%20Possible%20Fence.go)

```go
// @desc see:https://leetcode.com/problems/widest-possible-fence/description/

func maximumWidth(planks []int) int {
	cnt := make(map[int]int)
	for _, x := range planks {
		cnt[x]++
	}

	t := make(map[int]int)
	ans := 0

	for x, v1 := range cnt {
		t[x] += v1
		if t[x] > ans {
			ans = t[x]
		}

		t[x*2] += v1 / 2
		if t[x*2] > ans {
			ans = t[x*2]
		}

		for y, v2 := range cnt {
			if y > x {
				key := x + y
				if v1 < v2 {
					t[key] += v1
				} else {
					t[key] += v2
				}
				if t[key] > ans {
					ans = t[key]
				}
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[4007 Widest Possible Fence.rs](./4007%20Widest%20Possible%20Fence.rs)

```rust
// @desc see:https://leetcode.com/problems/widest-possible-fence/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_width(planks: Vec<i32>) -> i32 {
        let mut cnt: HashMap<i64, i32> = HashMap::new();
        for &x in &planks {
            *cnt.entry(x as i64).or_insert(0) += 1;
        }

        let mut t: HashMap<i64, i32> = HashMap::new();
        let mut ans = 0;

        for (&x, &v1) in &cnt {
            let e = t.entry(x).or_insert(0);
            *e += v1;
            ans = ans.max(*e);

            let e2 = t.entry(x * 2).or_insert(0);
            *e2 += v1 / 2;
            ans = ans.max(*e2);

            for (&y, &v2) in &cnt {
                if y > x {
                    let key = x + y;
                    let ek = t.entry(key).or_insert(0);
                    *ek += v1.min(v2);
                    ans = ans.max(*ek);
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4007](https://leetcode.cn/problems/widest-possible-fence/description/) · [LeetCode #4007](https://leetcode.com/problems/widest-possible-fence/description/)。
