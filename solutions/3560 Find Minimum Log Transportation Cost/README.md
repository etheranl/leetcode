# [3560. 木材运输的最小成本 (Find Minimum Log Transportation Cost)](https://leetcode.cn/problems/find-minimum-log-transportation-cost/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-minimum-log-transportation-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-minimum-log-transportation-cost/description/) | 源码：[JavaScript](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.js) · [Go](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.go) · [Rust](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.rs)

## 题目描述

<p>给你三个整数 <code>n</code>、<code>m</code> 和 <code>k</code>。</p>

<p>有两根长度分别为 <code>n</code> 和 <code>m</code> 单位的木材，需要通过三辆卡车运输。每辆卡车最多只能装载一根长度&nbsp;<strong>不超过</strong> <code>k</code> 单位的木材。</p>

<p>你可以将木材切成更小的段，其中将长度为 <code>x</code> 的木材切割成长度为 <code>len1</code> 和 <code>len2</code> 的段的成本为 <code>cost = len1 * len2</code>，并且满足 <code>len1 + len2 = x</code>。</p>

<p>返回将木材分配到卡车上的&nbsp;<strong>最小总成本&nbsp;</strong>。如果木材不需要切割，总成本为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, m = 5, k = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>将长度为 6 的木材切割成长度为 1 和 5 的两段，成本为 <code>1 * 5 == 5</code>。现在三段长度分别为 1、5 和 5 的木材可以分别装载到每辆卡车。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, m = 4, k = 6</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>两根木材已经可以直接装载到卡车上，因此不需要切割。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= n, m &lt;= 2 * k</code></li>
	<li>输入数据保证木材总存在能被运输的方案。</li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 至多一根原木长于 $k$，且只需切一刀使两段都不超过 $k$。较长者记为 $x$，若 $x \le k$ 则无需切割。
>
> 切成 $k$ 与 $x-k$ 时代价为 $k \cdot (x-k)$，这是唯一合法切法的代价。常数时间计算即可。

如果两根木材的长度都不超过卡车的最大载重 $k$，则不需要切割，直接返回 $0$。

否则，说明只有一个木材的长度超过了 $k$，我们需要将其切割成两段。设较长的木材长度为 $x$，则切割成本为 $k \times (x - k)$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> At most one log is longer than $k$, and a single cut must make both pieces at most $k$. Let $x$ be the longer log; if $x \le k$ there is nothing to cut.
>
> Cutting into $k$ and $x-k$ costs $k \cdot (x-k)$, which is the only legal cut. The value is $O(1)$.

If the lengths of both logs do not exceed the truck's maximum load $k$, then no cutting is needed, and we simply return $0$.

Otherwise, it means that only one log has a length greater than $k$, and we need to cut it into two pieces. Let the longer log have length $x$, then the cutting cost is $k \times (x - k)$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两根木长 n、m 与限重 k"]) --> A["取较长木材长度 x = max(n, m)"]
    A --> B{"x ≤ k?"}
    B -->|"是"| Z(["无需切割返回成本 0"])
    B -->|"否"| C["切为 k 与 x - k 两段"]
    C --> D(["返回唯一合法切割成本 k × (x - k)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3560 Find Minimum Log Transportation Cost.js](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-minimum-log-transportation-cost/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
function minCuttingCost(n, m, k) {
    const x = Math.max(n, m);
    return x <= k ? 0 : k * (x - k);
}
```

### Go

> 源码：[3560 Find Minimum Log Transportation Cost.go](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/find-minimum-log-transportation-cost/description/

func minCuttingCost(n int, m int, k int) int64 {
	x := max(n, m)
	if x <= k {
		return 0
	}
	return int64(k * (x - k))
}
```

### Rust

> 源码：[3560 Find Minimum Log Transportation Cost.rs](./3560%20Find%20Minimum%20Log%20Transportation%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/find-minimum-log-transportation-cost/description/

impl Solution {
    pub fn min_cutting_cost(n: i32, m: i32, k: i32) -> i64 {
        let max = n.cast_unsigned().max(m.cast_unsigned());
        let k = k.cast_unsigned();

        (if max > k { u64::from(max - k) * u64::from(k) } else { 0 }).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3560](https://leetcode.cn/problems/find-minimum-log-transportation-cost/description/) · [LeetCode #3560](https://leetcode.com/problems/find-minimum-log-transportation-cost/description/)。
