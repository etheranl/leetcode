# [4048. 统计等间距出现整数数目 I (Count Values With Equally Spaced Occurrences I)](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/description/) | 源码：[JavaScript](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.js) · [Go](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.go) · [Rust](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个整数 <code>x</code> 满足以下条件，则被称为 <strong>特别</strong> 的：</p>

<ul>
	<li><code>x</code> 在 <code>nums</code> 中 <strong>恰好出现三次</strong>。</li>
	<li><code>x</code> 的 <strong>所有</strong> 三次出现，在 <code>nums</code> 中都是 <strong>等间隔</strong> 的。换句话说，如果 <code>x</code> 的所有出现位置的下标为 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; i<sub>3</sub></code>，那么 <code>i<sub>2</sub> - i<sub>1</sub> = i<sub>3</sub> - i<sub>2</sub></code>。</li>
</ul>

<p>返回 <code>nums</code> 中 <strong>不同</strong> 特别整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,8,1,5,1,5,8,5]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>1 是特别的，因为它恰好出现三次，且出现的等间隔下标为 0、2 和 4。</li>
	<li>5 是特别的，因为它恰好出现三次，且出现的等间隔下标为 3、5 和 7。</li>
	<li>8 不是特别的，因为它只出现了两次。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [8,8,8,8]</span></p>

<p><strong>输出:</strong>&nbsp;0</p>

<p><strong>解释:</strong></p>

<p>8 不是特别的，因为它出现的次数不是恰好三次。因此，答案是 0。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [8,6,6,8,8]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>8 出现的下标为 0、3 和 4，这些下标不是等间隔的。6 只出现了两次。因此，没有整数是特别的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n \le 100$，即便对每个值再扫一遍数组也能通过。特别整数要求恰好出现三次，且三次下标成等差。
>
> 把同一值的下标收集到一起后，判断退化成两件事：列表长度是否为 $3$，以及首末下标之和是否等于中间下标的两倍。
>
> 用哈希表按值分组，一次遍历即可统计。

我们用哈希表记录每个整数出现的所有下标。遍历数组 $\textit{nums}$，将下标 $i$ 加入 $\textit{nums}[i]$ 对应的列表中。

然后遍历哈希表中的每个下标列表 $\textit{pos}$。若 $\textit{pos}$ 的长度为 $3$，且 $\textit{pos}[0] + \textit{pos}[2] = 2 \times \textit{pos}[1]$（即三次出现等间隔），则该整数是特别的，将答案加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> $n \le 100$, so even scanning the array once per distinct value would pass. A special integer must appear exactly three times, and those three indices must form an arithmetic progression.
>
> After collecting the indices of each value, the check reduces to two facts: the list has length $3$, and the first plus the last index equals twice the middle one.
>
> A hash table groups the indices in a single pass.

We use a hash table to record all indices where each integer appears. Traverse $\textit{nums}$ and append index $i$ to the list of $\textit{nums}[i]$.

Then iterate over each index list $\textit{pos}$ in the hash table. If $\textit{pos}$ has length $3$ and $\textit{pos}[0] + \textit{pos}[2] = 2 \times \textit{pos}[1]$ (the three occurrences are equally spaced), the integer is special and we increment the answer by $1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["哈希表 g 按数值收集全部出现下标列表"]
    A --> B["遍历哈希表中的每个下标列表 pos"]
    B --> C{"pos.length = 3 且 pos[0]+pos[2] = 2*pos[1]?"}
    C -->|"是"| D["符合条件整数计数 ans 加 1"]
    C -->|"否"| E{"是否遍历完所有不同值?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回特殊整数个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4048 Count Values With Equally Spaced Occurrences I.js](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countSpecialIntegers(nums) {
    const g = new Map();
    for(let i = 0; i < nums.length; i++){
        if (!g.has(nums[i])) {
            g.set(nums[i], []);
        }
        g.get(nums[i]).push(i);
    }
    let ans = 0;
    for (const pos of g.values()){
        if (pos.length === 3 && pos[0] + pos[2] === pos[1] * 2) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4048 Count Values With Equally Spaced Occurrences I.go](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/description/

func countSpecialIntegers(nums []int) int {
	g := make(map[int][]int)
	for i, x := range nums {
		g[x] = append(g[x], i)
	}

	ans := 0
	for _, pos := range g {
		if len(pos) == 3 && pos[0]+pos[2] == pos[1]*2 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4048 Count Values With Equally Spaced Occurrences I.rs](./4048%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/description/

enum State {
    Zero,
    One(u8),
    Two(u8),
    Three,
    Bad,
}

impl Solution {
    pub fn count_special_integers(nums: Vec<i32>) -> i32 {
        let mut states = [const { State::Zero }; 100];

        (0..).zip(nums).for_each(|(i, num)| {
            let state = &mut states[num.cast_unsigned() as usize - 1];

            *state = match *state {
                State::Zero => State::One(i),
                State::One(prev) => State::Two(i * 2 - prev),
                State::Two(expected) => {
                    if i == expected {
                        State::Three
                    } else {
                        State::Bad
                    }
                }
                State::Three => State::Bad,
                State::Bad => return,
            }
        });

        states.iter().filter(|state| matches!(state, State::Three)).count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4048](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-i/description/) · [LeetCode #4048](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/description/)。
