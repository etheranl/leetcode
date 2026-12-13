# [1103. 分糖果 II (Distribute Candies to People)](https://leetcode.cn/problems/distribute-candies-to-people/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/distribute-candies-to-people/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distribute-candies-to-people/description/) | 源码：[JavaScript](./1103%20Distribute%20Candies%20to%20People.js) · [Go](./1103%20Distribute%20Candies%20to%20People.go) · [Rust](./1103%20Distribute%20Candies%20to%20People.rs)

## 题目描述

<p>排排坐，分糖果。</p>

<p>我们买了一些糖果 <code>candies</code>，打算把它们分给排好队的 <strong><code>n = num_people</code></strong> 个小朋友。</p>

<p>给第一个小朋友 1 颗糖果，第二个小朋友 2 颗，依此类推，直到给最后一个小朋友 <code>n</code>&nbsp;颗糖果。</p>

<p>然后，我们再回到队伍的起点，给第一个小朋友 <code>n&nbsp;+ 1</code> 颗糖果，第二个小朋友 <code>n&nbsp;+ 2</code> 颗，依此类推，直到给最后一个小朋友 <code>2 * n</code>&nbsp;颗糖果。</p>

<p>重复上述过程（每次都比上一次多给出一颗糖果，当到达队伍终点后再次从队伍起点开始），直到我们分完所有的糖果。注意，就算我们手中的剩下糖果数不够（不比前一次发出的糖果多），这些糖果也会全部发给当前的小朋友。</p>

<p>返回一个长度为 <code>num_people</code>、元素之和为 <code>candies</code> 的数组，以表示糖果的最终分发情况（即 <code>ans[i]</code> 表示第 <code>i</code> 个小朋友分到的糖果数）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>candies = 7, num_people = 4
<strong>输出：</strong>[1,2,3,1]
<strong>解释：</strong>
第一次，ans[0] += 1，数组变为 [1,0,0,0]。
第二次，ans[1] += 2，数组变为 [1,2,0,0]。
第三次，ans[2] += 3，数组变为 [1,2,3,0]。
第四次，ans[3] += 1（因为此时只剩下 1 颗糖果），最终数组变为 [1,2,3,1]。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>candies = 10, num_people = 3
<strong>输出：</strong>[5,2,3]
<strong>解释：</strong>
第一次，ans[0] += 1，数组变为 [1,0,0]。
第二次，ans[1] += 2，数组变为 [1,2,0]。
第三次，ans[2] += 3，数组变为 [1,2,3]。
第四次，ans[0] += 4，最终数组变为 [5,2,3]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= candies &lt;= 10^9</code></li>
	<li><code>1 &lt;= num_people &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 第 $i$ 次（从 $0$ 计）应发给第 $i\bmod \textit{num\_people}$ 个人 $\min(\textit{candies}, i+1)$ 颗糖。发放次数由三角数决定，约为 $\sqrt{2\cdot\textit{candies}}$，直接模拟即可在约束内结束。
>
> 无需对整轮发放推导闭式：每次用剩余糖数截断，糖发完即停。

我们可以直接模拟每一个人分到糖果的过程，按照题目描述的规则模拟即可。

时间复杂度 $O(\max(\sqrt{\textit{candies}}, \textit{num\_people}))$，空间复杂度 $O(\textit{num\_people})$。其中 $\textit{candies}$ 为糖果数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The $i$-th give (0-based) awards $\min(\textit{candies}, i+1)$ candies to person $i\bmod \textit{num\_people}$. The number of gives is governed by triangular numbers, about $\sqrt{2\cdot\textit{candies}}$, so a direct simulation finishes within the limits.
>
> A closed form for full rounds is unnecessary: clamp each gift by the remainder and stop when none are left.

We can directly simulate the process of each person receiving candies, following the rules described in the problem.

The time complexity is $O(\max(\sqrt{\textit{candies}}, \textit{num\_people}))$, and the space complexity is $O(\textit{num\_people})$, where $\textit{candies}$ is the number of candies.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 candies 与 num_people"]) --> A["初始化结果数组 ans[num_people] = 0，轮次 i = 0"]
    A --> B{"剩余糖果 candies 大于 0?"}
    B -->|"是"| C["计算本轮应发数量 give = min(candies, i + 1)"]
    C --> D["累加到 ans[i % num_people]，candies 减 give，i 加 1"]
    D --> B
    B -->|"否"| Z(["返回分配数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1103 Distribute Candies to People.js](./1103%20Distribute%20Candies%20to%20People.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distribute-candies-to-people/description/
 */

/**
 * @param {number} candies
 * @param {number} num_people
 * @return {number[]}
 */
function distributeCandies(candies, num_people) {
    const ans = Array(num_people).fill(0);
    for(let i = 0; candies > 0; ++i){
        ans[i % num_people] += Math.min(candies, i + 1);
        candies -= Math.min(candies, i + 1);
    }
    return ans;
}
```

### Go

> 源码：[1103 Distribute Candies to People.go](./1103%20Distribute%20Candies%20to%20People.go)

```go
// @desc see:https://leetcode.com/problems/distribute-candies-to-people/description/

func distributeCandies(candies int, num_people int) []int {
	ans := make([]int, num_people)
	for i := 0; candies > 0; i++ {
		ans[i%num_people] += min(candies, i+1)
		candies -= min(candies, i+1)
	}
	return ans
}
```

### Rust

> 源码：[1103 Distribute Candies to People.rs](./1103%20Distribute%20Candies%20to%20People.rs)

```rust
// @desc see:https://leetcode.com/problems/distribute-candies-to-people/description/

impl Solution {
    pub fn distribute_candies(candies: i32, num_people: i32) -> Vec<i32> {
        let mut candies = candies.cast_unsigned();
        let num_people = num_people.cast_unsigned();
        let mut required = 1;
        let mut result = vec![0; num_people as usize];

        loop {
            for target in &mut result {
                if candies <= required {
                    *target += candies as i32;

                    return result;
                }

                *target += required as i32;
                candies -= required;
                required += 1;
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1103](https://leetcode.cn/problems/distribute-candies-to-people/description/) · [LeetCode #1103](https://leetcode.com/problems/distribute-candies-to-people/description/)。
