# [3645. 最优激活顺序得到的最大总和 (Maximum Total from Optimal Activation Order)](https://leetcode.cn/problems/maximum-total-from-optimal-activation-order/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-from-optimal-activation-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/) | 源码：[JavaScript](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.js) · [Go](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.go) · [Rust](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>value</code> 和 <code>limit</code>。</p>

<p>初始时，所有元素都是&nbsp;<strong>非活跃&nbsp;</strong>的。你可以按任意顺序激活它们。</p>

<ul>
	<li>要激活一个非活跃元素 <code>i</code>，<strong>当前</strong> 活跃元素的数量必须&nbsp;<strong>严格小于</strong> <code>limit[i]</code>。</li>
	<li>当你激活元素 <code>i</code> 时，它的 <code>value[i]</code> 会被加到&nbsp;<strong>总和&nbsp;</strong>中（即所有进行过激活操作的元素 <code>value[i]</code> 之和）。</li>
	<li>每次激活后，如果&nbsp;<strong>当前&nbsp;</strong>活跃元素的数量变为 <code>x</code>，那么&nbsp;<strong>所有&nbsp;</strong>满足 <code>limit[j] &lt;= x</code> 的元素 <code>j</code> 都会永久变为非活跃状态，即使它们已经处于活跃状态。</li>
</ul>

<p>返回通过最优选择激活顺序可以获得的&nbsp;<strong>最大总和&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">value = [3,5,8], limit = [2,1,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">16</span></p>

<p><strong>解释:</strong></p>

<p>一个最优的激活顺序是:</p>

<table>
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;">激活的 <code>i</code></th>
			<th align="center" style="border: 1px solid black;"><code>value[i]</code></th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 前的活跃数</th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 后的活跃数</th>
			<th align="center" style="border: 1px solid black;">变为非活跃的 <code>j</code></th>
			<th align="center" style="border: 1px solid black;">非活跃元素</th>
			<th align="center" style="border: 1px solid black;">总和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">5</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;"><code>j = 1</code> 因为 <code>limit[1] = 1</code></td>
			<td align="center" style="border: 1px solid black;">[1]</td>
			<td align="center" style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[1]</td>
			<td align="center" style="border: 1px solid black;">8</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">8</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>j = 0</code> 因为 <code>limit[0] = 2</code></td>
			<td align="center" style="border: 1px solid black;">[0, 1]</td>
			<td align="center" style="border: 1px solid black;">16</td>
		</tr>
	</tbody>
</table>

<p>因此，可能的最大总和是 16。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">value = [4,2,6], limit = [1,1,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>一个最优的激活顺序是:</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;">激活的 <code>i</code></th>
			<th align="center" style="border: 1px solid black;"><code>value[i]</code></th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 前的活跃数</th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 后的活跃数</th>
			<th align="center" style="border: 1px solid black;">变为非活跃的 <code>j</code></th>
			<th align="center" style="border: 1px solid black;">非活跃元素</th>
			<th align="center" style="border: 1px solid black;">总和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">6</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;"><code>j = 0, 1, 2</code> 因为 <code>limit[j] = 1</code></td>
			<td align="center" style="border: 1px solid black;">[0, 1, 2]</td>
			<td align="center" style="border: 1px solid black;">6</td>
		</tr>
	</tbody>
</table>

<p>因此，可能的最大总和是 6。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">value = [4,1,5,2], limit = [3,3,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">12</span></p>

<p><strong>解释:</strong></p>

<p>一个最优的激活顺序是:</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th align="center" style="border: 1px solid black;">步骤</th>
			<th align="center" style="border: 1px solid black;">激活的 <code>i</code></th>
			<th align="center" style="border: 1px solid black;"><code>value[i]</code></th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 前的活跃数</th>
			<th align="center" style="border: 1px solid black;">激活 <code>i</code> 后的活跃数</th>
			<th align="center" style="border: 1px solid black;">变为非活跃的 <code>j</code></th>
			<th align="center" style="border: 1px solid black;">非活跃元素</th>
			<th align="center" style="border: 1px solid black;">总和</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">5</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[ ]</td>
			<td align="center" style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">0</td>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;"><code>j = 2</code> 因为 <code>limit[2] = 2</code></td>
			<td align="center" style="border: 1px solid black;">[2]</td>
			<td align="center" style="border: 1px solid black;">9</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">1</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">-</td>
			<td align="center" style="border: 1px solid black;">[2]</td>
			<td align="center" style="border: 1px solid black;">10</td>
		</tr>
		<tr>
			<td align="center" style="border: 1px solid black;">4</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">2</td>
			<td align="center" style="border: 1px solid black;">3</td>
			<td align="center" style="border: 1px solid black;"><code>j = 0, 1, 3</code> 因为 <code>limit[j] = 3</code></td>
			<td align="center" style="border: 1px solid black;">[0, 1, 2, 3]</td>
			<td align="center" style="border: 1px solid black;">12</td>
		</tr>
	</tbody>
</table>

<p>因此，可能的最大总和是 12。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == value.length == limit.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= value[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= limit[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 激活一个元素会占用一个「额度」 $\textit{limit}$，且同时处于激活状态的个数不能超过该额度。同类 $\textit{limit}$ 互相竞争。
>
> 按 $\textit{limit}$ 分组后，一组内至多保留 $\textit{limit}$ 个最大价值：额度就是组的容量。
>
> 各组独立，排序后取后缀 $\textit{lim}$ 个求和。不同额度之间没有交叉约束。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Activating a value consumes a slot bounded by its $\textit{limit}$, and items that share a limit compete for those slots.
>
> Group by $\textit{limit}$. Inside a group at most $\textit{limit}$ values may be kept, so retain the largest ones.
>
> Groups are independent: sort each list and sum the last $\textit{lim}$ entries. Distinct limits do not constrain one another.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 value 与 limit"]) --> A["按 limit[i] 将 value[i] 分组入表 g"]
    A --> B["初始化总和 ans = 0"]
    B --> C["遍历每组 [lim, vs]"]
    C --> D["将组内价值 vs 降序排序"]
    D --> E["累加前 min(lim, len(vs)) 个最大价值"]
    E --> F{"所有分组处理完?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回最大总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3645 Maximum Total from Optimal Activation Order.js](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/
 */

/**
 * @param {number[]} value
 * @param {number[]} limit
 * @return {number}
 */
function maxTotal(value, limit) {
    const g = new Map();
    for(let i = 0; i < value.length; i++){
        if (!g.has(limit[i])) {
            g.set(limit[i], []);
        }
        g.get(limit[i]).push(value[i]);
    }
    let ans = 0;
    for (const [lim, vs] of g){
        vs.sort((a, b)=>b - a);
        ans += vs.slice(0, lim).reduce((acc, v)=>acc + v, 0);
    }
    return ans;
}
```

### Go

> 源码：[3645 Maximum Total from Optimal Activation Order.go](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/

func maxTotal(value []int, limit []int) (ans int64) {
	g := make(map[int][]int)
	for i := range value {
		g[limit[i]] = append(g[limit[i]], value[i])
	}
	for lim, vs := range g {
		slices.SortFunc(vs, func(a, b int) int { return b - a })
		for i := 0; i < min(lim, len(vs)); i++ {
			ans += int64(vs[i])
		}
	}
	return
}
```

### Rust

> 源码：[3645 Maximum Total from Optimal Activation Order.rs](./3645%20Maximum%20Total%20from%20Optimal%20Activation%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_total(value: Vec<i32>, limit: Vec<i32>) -> i64 {
        let mut g: HashMap<i32, Vec<i32>> = HashMap::new();
        for (v, lim) in value.into_iter().zip(limit.into_iter()) {
            g.entry(lim).or_default().push(v);
        }
        let mut ans = 0i64;
        for (lim, mut vs) in g {
            vs.sort_unstable_by(|a, b| b.cmp(a));
            for &v in vs.iter().take(lim.max(0) as usize) {
                ans += v as i64;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3645](https://leetcode.cn/problems/maximum-total-from-optimal-activation-order/description/) · [LeetCode #3645](https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/)。
