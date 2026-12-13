# [3457. 吃披萨 (Eat Pizzas!)](https://leetcode.cn/problems/eat-pizzas/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/eat-pizzas/description/) · [LeetCode 英文题面](https://leetcode.com/problems/eat-pizzas/description/) | 源码：[JavaScript](./3457%20Eat%20Pizzas!.js) · [Go](./3457%20Eat%20Pizzas!.go) · [Rust](./3457%20Eat%20Pizzas!.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组 <code>pizzas</code>，其中 <code>pizzas[i]</code> 表示第 <code>i</code>&nbsp;个披萨的重量。每天你会吃&nbsp;<strong>恰好</strong> 4 个披萨。由于你的新陈代谢能力惊人，当你吃重量为 <code>W</code>、<code>X</code>、<code>Y</code> 和 <code>Z</code> 的披萨（其中 <code>W &lt;= X &lt;= Y &lt;= Z</code>）时，你只会增加 1 个披萨的重量！体重增加规则如下：</p>

<ul>
	<li>在&nbsp;<strong><span style="box-sizing: border-box; margin: 0px; padding: 0px;">奇数天</span></strong>（按 <strong>1 开始计数</strong>）你会增加 <code>Z</code> 的重量。</li>
	<li>在&nbsp;<strong>偶数天</strong>，你会增加 <code>Y</code> 的重量。</li>
</ul>

<p>请你设计吃掉&nbsp;<strong>所有&nbsp;</strong>披萨的最优方案，并计算你可以增加的&nbsp;<strong>最大&nbsp;</strong>总重量。</p>

<p><strong>注意：</strong>保证 <code>n</code> 是 4 的倍数，并且每个披萨只吃一次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">pizzas = [1,2,3,4,5,6,7,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 天，你吃掉下标为 <code>[1, 2, 4, 7] = [2, 3, 5, 8]</code> 的披萨。你增加的重量为 8。</li>
	<li>第 2 天，你吃掉下标为 <code>[0, 3, 5, 6] = [1, 4, 6, 7]</code> 的披萨。你增加的重量为 6。</li>
</ul>

<p>吃掉所有披萨后，你增加的总重量为 <code>8 + 6 = 14</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">pizzas = [2,1,1,1,1,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 天，你吃掉下标为 <code>[4, 5, 6, 0] = [1, 1, 1, 2]</code> 的披萨。你增加的重量为 2。</li>
	<li>第 2 天，你吃掉下标为 <code>[1, 2, 3, 7] = [1, 1, 1, 1]</code> 的披萨。你增加的重量为 1。</li>
</ul>

<p>吃掉所有披萨后，你增加的总重量为 <code>2 + 1 = 3</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= n == pizzas.length &lt;= 2 * 10<sup><span style="font-size: 10.8333px;">5</span></sup></code></li>
	<li><code>1 &lt;= pizzas[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 是 4 的倍数。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每天吃四块：奇数天拿最大值，偶数天拿次大值。 $n$ 为 $4$ 的倍数且可达 $2\times 10^5$，不能搜索分组。
>
> 奇数天应独占最大的若干块；偶数天必须「浪费」一块更大的来取出次大。排序后这两种贡献的位置是固定的。
>
> 设奇数天 $\textit{odd}=\lceil\textit{days}/2\rceil$。答案先加上最大的 $\textit{odd}$ 块，再从剩余里每隔一块取一个作为偶数天的次大值。

根据题目描述，我们每天可以吃 $4$ 个披萨。在奇数天，我们可以得到这 $4$ 个披萨中的最大值，而在偶数天，我们可以得到这 $4$ 个披萨中的第二大值。

因此，我们可以将披萨按重量从小到大排序，一共能吃 $\textit{days} = n / 4$ 天，那么一共有 $\textit{odd} = (\textit{days} + 1) / 2$ 天是奇数天，一共有 $\textit{even} = \textit{days} - \textit{odd}$ 天是偶数天。

考虑奇数天，我们可以选择最大的 $\textit{odd}$ 个披萨，以及最小的 $\textit{odd} \times 3$ 个披萨，增加的重量为 $\sum_{i = n - \textit{odd}}^{n - 1} \textit{pizzas}[i]$。

考虑偶数天，我们在剩余的披萨中，每次贪心地选择最大的两个披萨，以及最小的两个披萨，增加的重量为 $\sum_{i = n - \textit{odd} - 2}^{n - \textit{odd} - 2 \times \textit{even}} \textit{pizzas}[i]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{pizzas}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each day we eat four pizzas: the max on odd days, the second max on even days. $n$ is a multiple of $4$ up to $2\times 10^5$, so groupings cannot be searched.
>
> Odd days should claim the largest pizzas; even days must “waste” one larger pizza to take the second largest. After sorting, those contributions sit at fixed indices.
>
> Let $\textit{odd}=\lceil\textit{days}/2\rceil$. Add the largest $\textit{odd}$ pizzas, then from the remainder take every other pizza as an even-day second maximum.

According to the problem description, we can eat $4$ pizzas each day. On odd days, we get the maximum value among these $4$ pizzas, and on even days, we get the second largest value among these $4$ pizzas.

Therefore, we can sort the pizzas by weight in ascending order. We can eat for $\textit{days} = n / 4$ days, with $\textit{odd} = (\textit{days} + 1) / 2$ days being odd days and $\textit{even} = \textit{days} - \textit{odd}$ days being even days.

For odd days, we can choose the largest $\textit{odd}$ pizzas and the smallest $\textit{odd} \times 3$ pizzas, with the increased weight being $\sum_{i = n - \textit{odd}}^{n - 1} \textit{pizzas}[i]$.

For even days, among the remaining pizzas, we greedily choose the largest two pizzas and the smallest two pizzas each time, with the increased weight being $\sum_{i = n - \textit{odd} - 2}^{n - \textit{odd} - 2 \times \textit{even}} \textit{pizzas}[i]$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{pizzas}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 pizzas"]) --> A["升序排序 pizzas，days = n/4，odd = ⌈days/2⌉"]
    A --> B["先取最大的 odd 块披萨作为奇数天最大值"]
    B --> C["从次大端起每隔一块取 even = days - odd 块"]
    C --> D["累加所有选中披萨重量"]
    D --> Z(["返回最大总重量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3457 Eat Pizzas!.js](./3457%20Eat%20Pizzas!.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/eat-pizzas/description/
 */

/**
 * @param {number[]} pizzas
 * @return {number}
 */
function maxWeight(pizzas) {
    const n = pizzas.length;
    const days = n >> 2;
    pizzas.sort((a, b)=>a - b);
    const odd = days + 1 >> 1;
    let even = days - odd;
    let ans = 0;
    for(let i = n - odd; i < n; ++i){
        ans += pizzas[i];
    }
    for(let i = n - odd - 2; even; --even){
        ans += pizzas[i];
        i -= 2;
    }
    return ans;
}
```

### Go

> 源码：[3457 Eat Pizzas!.go](./3457%20Eat%20Pizzas!.go)

```go
// @desc see:https://leetcode.com/problems/eat-pizzas/description/

func maxWeight(pizzas []int) (ans int64) {
	n := len(pizzas)
	days := n / 4
	sort.Ints(pizzas)
	odd := (days + 1) / 2
	even := days - odd
	for i := n - odd; i < n; i++ {
		ans += int64(pizzas[i])
	}
	for i := n - odd - 2; even > 0; even-- {
		ans += int64(pizzas[i])
		i -= 2
	}
	return
}
```

### Rust

> 源码：[3457 Eat Pizzas!.rs](./3457%20Eat%20Pizzas!.rs)

```rust
// @desc see:https://leetcode.com/problems/eat-pizzas/description/

impl Solution {
    pub fn max_weight(pizzas: Vec<i32>) -> i64 {
        let mut pizzas = pizzas.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = pizzas.len();
        let days = n / 4;
        let even_days = days / 2;
        let odd_days = days - even_days;
        let size_1 = even_days * 2;
        let size_2 = odd_days;
        let split = n - size_1 - size_2;

        pizzas.select_nth_unstable(split);

        let right = &mut pizzas[split..];

        right.select_nth_unstable(size_1);

        let (right_left, right_right) = right.split_at_mut(size_1);

        right_left.sort_unstable();

        right_left
            .iter()
            .step_by(2)
            .chain(&*right_right)
            .fold(0, |sum, &pizza| sum + i64::from(pizza))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3457](https://leetcode.cn/problems/eat-pizzas/description/) · [LeetCode #3457](https://leetcode.com/problems/eat-pizzas/description/)。
