# [1744. 你能在你最喜欢的那天吃到你最喜欢的糖果吗？ (Can You Eat Your Favorite Candy on Your Favorite Day?)](https://leetcode.cn/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/) | 源码：[JavaScript](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.js) · [Go](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.go) · [Rust](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的正整数数组 <code>candiesCount</code> ，其中 <code>candiesCount[i]</code> 表示你拥有的第 <code>i</code> 类糖果的数目。同时给你一个二维数组 <code>queries</code> ，其中 <code>queries[i] = [favoriteType<sub>i</sub>, favoriteDay<sub>i</sub>, dailyCap<sub>i</sub>]</code> 。</p>

<p>你按照如下规则进行一场游戏：</p>

<ul>
	<li>你从第 <code><strong>0</strong></code><strong> </strong>天开始吃糖果。</li>
	<li>你在吃完 <strong>所有</strong> 第 <code>i - 1</code> 类糖果之前，<strong>不能</strong> 吃任何一颗第 <code>i</code> 类糖果。</li>
	<li>在吃完所有糖果之前，你必须每天 <strong>至少</strong> 吃 <strong>一颗</strong> 糖果。</li>
</ul>

<p>请你构建一个布尔型数组 <code>answer</code> ，用以给出 <code>queries</code> 中每一项的对应答案。此数组满足：</p>

<ul>
	<li><code>answer.length == queries.length</code> 。<code>answer[i]</code> 是 <code>queries[i]</code> 的答案。</li>
	<li><code>answer[i]</code> 为 <code>true</code> 的条件是：在每天吃 <strong>不超过</strong> <code>dailyCap<sub>i</sub></code><sub> </sub>颗糖果的前提下，你可以在第 <code>favoriteDay<sub>i</sub></code> 天吃到第 <code>favoriteType<sub>i</sub></code> 类糖果；否则 <code>answer[i]</code> 为 <code>false</code> 。</li>
</ul>

<p>注意，只要满足上面 3 条规则中的第二条规则，你就可以在同一天吃不同类型的糖果。</p>

<p>请你返回得到的数组<em> </em><code>answer</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>candiesCount = [7,4,5,3,8], queries = [[0,2,2],[4,2,4],[2,13,1000000000]]
<b>输出：</b>[true,false,true]
<strong>提示：</strong>
1- 在第 0 天吃 2 颗糖果(类型 0），第 1 天吃 2 颗糖果（类型 0），第 2 天你可以吃到类型 0 的糖果。
2- 每天你最多吃 4 颗糖果。即使第 0 天吃 4 颗糖果（类型 0），第 1 天吃 4 颗糖果（类型 0 和类型 1），你也没办法在第 2 天吃到类型 4 的糖果。换言之，你没法在每天吃 4 颗糖果的限制下在第 2 天吃到第 4 类糖果。
3- 如果你每天吃 1 颗糖果，你可以在第 13 天吃到类型 2 的糖果。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>candiesCount = [5,2,6,4,1], queries = [[3,1,2],[4,10,3],[3,10,100],[4,100,30],[1,3,1]]
<b>输出：</b>[false,true,true,false,false]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= candiesCount.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= candiesCount[i] <= 10<sup>5</sup></code></li>
	<li><code>1 <= queries.length <= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 3</code></li>
	<li><code>0 <= favoriteType<sub>i</sub> < candiesCount.length</code></li>
	<li><code>0 <= favoriteDay<sub>i</sub> <= 10<sup>9</sup></code></li>
	<li><code>1 <= dailyCap<sub>i</sub> <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 糖果必须按种类顺序吃，每天至少 $1$ 颗、至多 $\textit{dailyCap}$ 颗。询问多，不能对每个询问模拟逐日食用。
>
> 前缀和 $s[t]$ 是第 $t$ 类之前的糖果总数。要在第 $\textit{day}$ 天吃到类型 $t$，最慢也得在那天之前吃掉不到 $s[t+1]$ 颗，最快也不能在到达 $t$ 之前就把 $s[t]$ 吃完。
>
> 即 $\textit{day}<s[t+1]$ 且 $(\textit{day}+1)\cdot mx>s[t]$。对每个询问 $O(1)$ 判断。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{candiesCount}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Types must be eaten in order, at least one and at most $\textit{dailyCap}$ per day. Many queries forbid day-by-day simulation.
>
> Prefix sums $s[t]$ count candies before type $t$. To reach type $t$ on day $\textit{day}$, even the slowest schedule must not exhaust $s[t+1]$ before that day, and the fastest must not finish $s[t]$ first.
>
> That is $\textit{day}<s[t+1]$ and $(\textit{day}+1)\cdot mx>s[t]$. Each query is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 candiesCount 与 queries"]) --> A["预处理糖果数前缀和 prefixSums"]
    A --> B["遍历每个询问 [type, day, cap]"]
    B --> C["计算第 day 天能吃到的最少与最多糖果总数范围"]
    C --> D["检查是否与第 type 类糖果区间 [s[type]+1, s[type+1]] 重叠"]
    D --> E["记录当前询问布尔结果"]
    E --> B
    B --> Z(["返回所有询问的布尔结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1744 Can You Eat Your Favorite Candy on Your Favorite Day.js](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/
 */

/**
 * @param {number[]} candiesCount
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canEat = function(candiesCount, queries) {
  const prefixSums = [0];
  for (const count of candiesCount) {
    prefixSums.push(prefixSums.at(-1) + count);
  }

  const result = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const [type, day, cap] = queries[i];
    const minCandies = day;
    const maxCandies = (day + 1) * cap;
    const typeStart = prefixSums[type];
    const typeEnd = prefixSums[type + 1] - 1;
    result[i] = maxCandies > typeStart && minCandies <= typeEnd;
  }

  return result;
};
```

### Go

> 源码：[1744 Can You Eat Your Favorite Candy on Your Favorite Day.go](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.go)

```go
// @desc see:https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/

func canEat(candiesCount []int, queries [][]int) (ans []bool) {
	n := len(candiesCount)
	s := make([]int, n+1)
	for i, v := range candiesCount {
		s[i+1] = s[i] + v
	}
	for _, q := range queries {
		t, day, mx := q[0], q[1], q[2]
		least, most := day, (day+1)*mx
		ans = append(ans, least < s[t+1] && most > s[t])
	}
	return
}
```

### Rust

> 源码：[1744 Can You Eat Your Favorite Candy on Your Favorite Day.rs](./1744%20Can%20You%20Eat%20Your%20Favorite%20Candy%20on%20Your%20Favorite%20Day.rs)

```rust
// @desc see:https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/

impl Solution {
    fn interval_overlaps(left: (u32, u32), right: (u32, u32)) -> bool {
        left.0 <= right.1 && left.1 >= right.0
    }

    pub fn can_eat(candies_count: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<bool> {
        let mut candy_sums = candies_count;
        let mut sum = 0;

        for target in &mut candy_sums {
            sum += *target;
            *target = sum;
        }

        queries
            .into_iter()
            .map(|query| {
                let [favorite_type, favorite_day, daily_cap] = query.try_into().ok().unwrap();
                let favorite_type = favorite_type.cast_unsigned() as usize;
                let favorite_day = favorite_day.cast_unsigned() as usize;
                let daily_cap = daily_cap.cast_unsigned();
                let left_sum = candy_sums
                    .get(favorite_type.wrapping_sub(1))
                    .copied()
                    .unwrap_or(0)
                    .cast_unsigned();

                Self::interval_overlaps(
                    (
                        left_sum.saturating_sub(daily_cap - 1),
                        candy_sums[favorite_type].cast_unsigned() - 1,
                    ),
                    (favorite_day as _, daily_cap.saturating_mul(favorite_day as _)),
                )
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1744](https://leetcode.cn/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/) · [LeetCode #1744](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/description/)。
