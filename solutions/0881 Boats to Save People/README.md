# [881. 救生艇 (Boats to Save People)](https://leetcode.cn/problems/boats-to-save-people/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`、`Tim 排序`
>
> [力扣中文题面](https://leetcode.cn/problems/boats-to-save-people/description/) · [LeetCode 英文题面](https://leetcode.com/problems/boats-to-save-people/description/) | 源码：[JavaScript](./881%20Boats%20to%20Save%20People.js) · [Go](./881%20Boats%20to%20Save%20People.go) · [Rust](./881%20Boats%20to%20Save%20People.rs)

## 题目描述

<p>给定数组<meta charset="UTF-8" />&nbsp;<code>people</code>&nbsp;。<code>people[i]</code>表示第 <code>i</code><sup>&nbsp;</sup>个人的体重&nbsp;，<strong>船的数量不限</strong>，每艘船可以承载的最大重量为&nbsp;<code>limit</code>。</p>

<p>每艘船最多可同时载两人，但条件是这些人的重量之和最多为&nbsp;<code>limit</code>。</p>

<p>返回 <em>承载所有人所需的最小船数</em>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>people = [1,2], limit = 3
<strong>输出：</strong>1
<strong>解释：</strong>1 艘船载 (1, 2)
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>people = [3,2,2,1], limit = 3
<strong>输出：</strong>3
<strong>解释：</strong>3 艘船分别载 (1, 2), (2) 和 (3)
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>people = [3,5,3,4], limit = 5
<strong>输出：</strong>4
<strong>解释：</strong>4 艘船分别载 (3), (3), (4), (5)</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= people.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= people[i] &lt;= limit &lt;= 3 * 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 双指针

> **思考**
>
> 每艘船最多两人且体重和不超过 $\textit{limit}$，求最少船数。 $n\le 5\cdot 10^4$，应让最重者尽量与最轻者同船。
>
> 排序后双指针：两端能同船则两人一起走，否则最重者独自走。每步消耗一艘船，直到指针交错。

排序后，使用双指针分别指向数组首尾，每次取两个指针指向的元素之和与 $\textit{limit}$ 比较，如果小于等于 $\textit{limit}$，则两个指针同时向中间移动一位，否则只移动右指针。累加答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{people}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Two Pointers

> **Thinking**
>
> Each boat holds at most two people whose weights sum to at most $\textit{limit}$. $n\le 5\cdot 10^4$, so pair the heaviest with the lightest when possible.
>
> Sort and use two pointers: if the ends fit, both board; otherwise the heavier one goes alone. Each step uses one boat until the pointers cross.

After sorting, use two pointers to point to the beginning and end of the array respectively. Each time, compare the sum of the elements pointed to by the two pointers with $\textit{limit}$. If it is less than or equal to $\textit{limit}$, then both pointers move one step towards the middle. Otherwise, only the right pointer moves. Accumulate the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{people}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入体重数组 people 与载重 limit"]) --> A["升序排序 people，置双指针 i = 0, j = n - 1"]
    A --> B{"i ≤ j?"}
    B -->|"否"| Z(["返回最少船数 ans"])
    B -->|"是"| C{"people[i] + people[j] ≤ limit?"}
    C -->|"是"| D["最轻与最重同船：i++, j--, ans++"]
    C -->|"否"| E["最重者独乘一船：j--, ans++"]
    D --> B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[881 Boats to Save People.js](./881%20Boats%20to%20Save%20People.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/boats-to-save-people/description/
 */

/**
 * @param {number[]} people
 * @param {number} limit
 * @return {number}
 */
function numRescueBoats(people, limit) {
    people.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0, j = people.length - 1; i <= j; --j){
        if (people[i] + people[j] <= limit) {
            ++i;
        }
        ++ans;
    }
    return ans;
}
```

### Go

> 源码：[881 Boats to Save People.go](./881%20Boats%20to%20Save%20People.go)

```go
// @desc see:https://leetcode.com/problems/boats-to-save-people/description/

func numRescueBoats(people []int, limit int) int {
	sort.Ints(people)
	ans := 0
	for i, j := 0, len(people)-1; i <= j; j-- {
		if people[i]+people[j] <= limit {
			i++
		}
		ans++
	}
	return ans
}
```

### Rust

> 源码：[881 Boats to Save People.rs](./881%20Boats%20to%20Save%20People.rs)

```rust
// @desc see:https://leetcode.com/problems/boats-to-save-people/description/

impl Solution {
    pub fn num_rescue_boats(people: Vec<i32>, limit: i32) -> i32 {
        let mut people = people;

        people.sort_unstable();

        let mut result = 0;
        let mut iter = people.iter().copied();

        'outer: while let Some(left) = iter.next() {
            loop {
                result += 1;

                if let Some(right) = iter.next_back() {
                    if left + right <= limit {
                        break;
                    }
                } else {
                    break 'outer;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #881](https://leetcode.cn/problems/boats-to-save-people/description/) · [LeetCode #881](https://leetcode.com/problems/boats-to-save-people/description/)。
