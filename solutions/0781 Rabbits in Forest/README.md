# [781. 森林中的兔子 (Rabbits in Forest)](https://leetcode.cn/problems/rabbits-in-forest/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/rabbits-in-forest/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rabbits-in-forest/description/) | 源码：[JavaScript](./781%20Rabbits%20in%20Forest.js) · [Go](./781%20Rabbits%20in%20Forest.go) · [Rust](./781%20Rabbits%20in%20Forest.rs)

## 题目描述

<p>森林中有未知数量的兔子。提问其中若干只兔子<strong> "还有多少只其它兔子与你（指被提问的兔子）颜色相同?"</strong> ，将答案收集到一个整数数组 <code>answers</code> 中，其中 <code>answers[i]</code> 是第 <code>i</code> 只兔子的回答。</p>

<p>给你数组 <code>answers</code> ，返回森林中兔子的最少数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>answers = [1,1,2]
<strong>输出：</strong>5
<strong>解释：</strong>
两只回答了 "1" 的兔子可能有相同的颜色，设为红色。 
之后回答了 "2" 的兔子不会是红色，否则他们的回答会相互矛盾。
设回答了 "2" 的兔子为蓝色。 
此外，森林中还应有另外 2 只蓝色兔子的回答没有包含在数组中。 
因此森林中兔子的最少数量是 5 只：3 只回答的和 2 只没有回答的。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>answers = [10,10,10]
<strong>输出：</strong>11
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= answers.length &lt;= 1000</code></li>
	<li><code>0 &lt;= answers[i] &lt; 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 哈希表

> **思考**
>
> 回答 $x$ 表示该颜色共有 $x+1$ 只。不同回答不能同色；相同回答可以分到若干组，每组最多 $x+1$ 只。
>
> 要人数最少，同答 $x$ 的 $v$ 只兔子应尽量填满大小为 $x+1$ 的组，组数为 $\lceil v/(x+1)\rceil$。
>
> 计数后对每种 $x$ 累加组数乘组大小。

根据题目描述，回答相同的兔子，可能属于同一种颜色，而回答不同的兔子，不可能属于同一种颜色。

因此，我们用一个哈希表 $\textit{cnt}$ 记录每种回答出现的次数。对于每种回答 $x$ 及其出现次数 $v$，我们按照每种颜色有 $x + 1$ 只兔子的原则，计算出兔子的最少数量，并将其加入答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{answers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Hash Map

> **Thinking**
>
> An answer $x$ means that color has $x+1$ rabbits. Different answers cannot share a color; the same answer fills groups of size $x+1$.
>
> The fewest rabbits pack $v$ answers of $x$ into $\lceil v/(x+1)\rceil$ groups.
>
> Count, then add $\textit{groups}\times(x+1)$ for each $x$.

According to the problem description, rabbits that give the same answer may belong to the same color, while rabbits that give different answers cannot belong to the same color.

Therefore, we use a hash map $\textit{cnt}$ to record the number of occurrences of each answer. For each answer $x$ and its occurrence $v$, we calculate the minimum number of rabbits based on the principle that each color has $x + 1$ rabbits, and add it to the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{answers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入回答数组 answers"]) --> A["用哈希表 cnt 统计每种回答 x 的数量 v"]
    A --> B["遍历每个键值对 (x, v)"]
    B --> C["组容量 g = x + 1，组数 = ceil(v / g)"]
    C --> D["累加 组数 × g 到总兔子数 ans"]
    D --> E{"是否还有未遍历的回答?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回最小兔子数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[781 Rabbits in Forest.js](./781%20Rabbits%20in%20Forest.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rabbits-in-forest/description/
 */

/**
 * @param {number[]} answers
 * @return {number}
 */
function numRabbits(answers) {
    const cnt = new Map();
    for (const x of answers){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    let ans = 0;
    for (const [x, v] of cnt.entries()){
        const group = x + 1;
        ans += Math.floor((v + group - 1) / group) * group;
    }
    return ans;
}
```

### Go

> 源码：[781 Rabbits in Forest.go](./781%20Rabbits%20in%20Forest.go)

```go
// @desc see:https://leetcode.com/problems/rabbits-in-forest/description/

func numRabbits(answers []int) (ans int) {
	cnt := map[int]int{}
	for _, x := range answers {
		cnt[x]++
	}
	for x, v := range cnt {
		group := x + 1
		ans += (v + group - 1) / group * group
	}
	return
}
```

### Rust

> 源码：[781 Rabbits in Forest.rs](./781%20Rabbits%20in%20Forest.rs)

```rust
// @desc see:https://leetcode.com/problems/rabbits-in-forest/description/

use std::collections::HashMap;

impl Solution {
    fn next_multiple_of(lhs: u32, rhs: u32) -> u32 {
        match lhs % rhs {
            0 => lhs,
            r => lhs + (rhs - r),
        }
    }

    pub fn num_rabbits(answers: Vec<i32>) -> i32 {
        let mut counter = HashMap::new();

        for num in answers {
            counter
                .entry(num.cast_unsigned())
                .and_modify(|count: &mut u32| *count += 1)
                .or_insert(1);
        }

        let mut result = 0;

        for (num, count) in counter {
            result += Self::next_multiple_of(count, num + 1);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #781](https://leetcode.cn/problems/rabbits-in-forest/description/) · [LeetCode #781](https://leetcode.com/problems/rabbits-in-forest/description/)。
