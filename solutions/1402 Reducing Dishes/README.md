# [1402. 做菜顺序 (Reducing Dishes)](https://leetcode.cn/problems/reducing-dishes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/reducing-dishes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reducing-dishes/description/) | 源码：[JavaScript](./1402%20Reducing%20Dishes.js) · [Go](./1402%20Reducing%20Dishes.go) · [Rust](./1402%20Reducing%20Dishes.rs)

## 题目描述

<p>一个厨师收集了他&nbsp;<code>n</code>&nbsp;道菜的满意程度&nbsp;<code>satisfaction</code>&nbsp;，这个厨师做出每道菜的时间都是 1 单位时间。</p>

<p>一道菜的 「&nbsp;<strong>like-time 系数&nbsp;</strong>」定义为烹饪这道菜结束的时间（包含之前每道菜所花费的时间）乘以这道菜的满意程度，也就是&nbsp;<code>time[i]</code>*<code>satisfaction[i]</code>&nbsp;。</p>

<p>返回厨师在准备了一定数量的菜肴后可以获得的最大 <strong>like-time 系数</strong> 总和。</p>

<p>你可以按&nbsp;<strong>任意</strong>&nbsp;顺序安排做菜的顺序，你也可以选择放弃做某些菜来获得更大的总和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>satisfaction = [-1,-8,0,5,-9]
<strong>输出：</strong>14
<strong>解释：</strong>去掉第二道和最后一道菜，最大的 like-time 系数和为 (-1*1 + 0*2 + 5*3 = 14) 。每道菜都需要花费 1 单位时间完成。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>satisfaction = [4,3,2]
<strong>输出：</strong>20
<strong>解释：可以</strong>按照任意顺序做菜 (2*1 + 3*2 + 4*3 = 20)
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>satisfaction = [-1,-4,-5]
<strong>输出：</strong>0
<strong>解释：</strong>大家都不喜欢这些菜，所以不做任何菜就可以获得最大的 like-time 系数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == satisfaction.length</code></li>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>-1000 &lt;= satisfaction[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 对每个子集再枚举烹饪顺序， $n\le 500$ 无法承受。满意度可正可负，空菜单的得分为 $0$，因此只需在「按时间系数放大后的加权和」中取最大者。
>
> 同一组菜应让满意度高的菜获得更大的时间系数，故最优顺序必为升序烹饪。从高到低依次纳入一道菜时，总得分的增量恰好等于当前已选菜的满意度之和。
>
> 将数组降序排列，累加前缀和 $s$，仅当 $s>0$ 时把 $s$ 加入答案；一旦前缀非正，再纳入更小的菜只会降低得分，随即停止。

假如我们只选择一道菜，那么我们应该选择满意度最大的那道菜 $s_0$，并且判断 $s_0$ 是否大于 0，如果 $s_0 \leq 0$，那么我们就不做菜了，否则我们做这道菜，得到的总满意度为 $s_0$。

假如我们选择两道菜，那么我们应该选择满足度最大的两道菜 $s_0$ 和 $s_1$，满意度为 $s_1 + 2 \times s_0$，此时要保证选择之后的满意度大于选择之前的满意度，即 $s_1 + 2 \times s_0 > s_0$，即 只要满足 $s_1 + s_0 > 0$，我们就可以选择这两道菜。

依此类推，我们可以得到一个规律，即我们应该选择满意度最大的 $k$ 道菜，并且保证前 $k$ 道菜的满意度之和大于 $0$。

在实现上，我们可以先对所有菜的满意度进行排序，然后从满意度最大的菜开始选择，每次累加当前这道菜的满意度，如果累加的结果小于等于 $0$，那么我们就不再选择后面的菜了，否则我们就选择这道菜。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Trying every subset and every cooking order is impossible for $n\le 500$. Satisfaction can be negative and the empty menu scores $0$, so we only need the maximum like-time coefficient sum.
>
> Within a chosen set, larger values should receive larger time multipliers, so the optimal order is increasing. Adding the next-highest dish increases the total by the sum of dishes already chosen.
>
> Sort descending, maintain the prefix sum $s$, and add $s$ to the answer while $s>0$. Once the prefix is non-positive, smaller dishes cannot help.

Suppose we only choose one dish, then we should choose the dish with the highest satisfaction $s_0$, and check whether $s_0$ is greater than 0. If $s_0 \leq 0$, then we don't cook any dishes, otherwise, we cook this dish, and the total satisfaction is $s_0$.

If we choose two dishes, then we should choose the two dishes with the highest satisfaction $s_0$ and $s_1$, and the satisfaction is $s_1 + 2 \times s_0$. At this time, we need to ensure that the satisfaction after the selection is greater than the satisfaction before the selection, that is, $s_1 + 2 \times s_0 > s_0$, which means as long as $s_1 + s_0 > 0$, we can choose these two dishes.

By analogy, we can find a rule, that is, we should choose the $k$ dishes with the highest satisfaction, and ensure that the sum of the satisfaction of the first $k$ dishes is greater than $0$.

In implementation, we can first sort the satisfaction of all dishes, and then start choosing from the dish with the highest satisfaction. Each time we add the satisfaction of the current dish, if the result of the addition is less than or equal to $0$, then we no longer choose the dishes behind, otherwise, we choose this dish.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入满意度数组 satisfaction"]) --> A["按满意度从大到小降序排序"]
    A --> B["初始化总得分 ans = 0，前缀和 s = 0"]
    B --> C["遍历菜品满意度 x，更新 s = s + x"]
    C --> D{"s ≤ 0?"}
    D -->|"是"| E(["停止纳入，返回 ans"])
    D -->|"否"| F["ans = ans + s，继续下一道菜"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1402 Reducing Dishes.js](./1402%20Reducing%20Dishes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reducing-dishes/description/
 */

/**
 * @param {number[]} satisfaction
 * @return {number}
 */
function maxSatisfaction(satisfaction) {
    satisfaction.sort((a, b)=>b - a);
    let [ans, s] = [
        0,
        0
    ];
    for (const x of satisfaction){
        s += x;
        if (s <= 0) {
            break;
        }
        ans += s;
    }
    return ans;
}
```

### Go

> 源码：[1402 Reducing Dishes.go](./1402%20Reducing%20Dishes.go)

```go
// @desc see:https://leetcode.com/problems/reducing-dishes/description/

func maxSatisfaction(satisfaction []int) (ans int) {
	sort.Slice(satisfaction, func(i, j int) bool { return satisfaction[i] > satisfaction[j] })
	s := 0
	for _, x := range satisfaction {
		s += x
		if s <= 0 {
			break
		}
		ans += s
	}
	return
}
```

### Rust

> 源码：[1402 Reducing Dishes.rs](./1402%20Reducing%20Dishes.rs)

```rust
// @desc see:https://leetcode.com/problems/reducing-dishes/description/

impl Solution {
    pub fn max_satisfaction(satisfaction: Vec<i32>) -> i32 {
        let mut satisfaction = satisfaction;

        satisfaction.sort_unstable();

        let mut sum = 0;
        let mut result = 0;

        for value in satisfaction.into_iter().rev() {
            sum += value;

            if sum <= 0 {
                break;
            }

            result += sum;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1402](https://leetcode.cn/problems/reducing-dishes/description/) · [LeetCode #1402](https://leetcode.com/problems/reducing-dishes/description/)。
