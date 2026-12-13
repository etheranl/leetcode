# [4049. 统计等间距出现整数数目 II (Count Values With Equally Spaced Occurrences II)](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/description/) | 源码：[JavaScript](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.js) · [Go](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.go) · [Rust](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果一个整数 <code>x</code> 满足以下条件，则被称为 <strong>特别</strong> 的：</p>

<ul>
	<li><code>x</code> 在 <code>nums</code> 中 <strong>至少出现三次</strong>。</li>
	<li><code>x</code> 的 <strong>所有</strong> 出现，在 <code>nums</code> 中都是 <strong>等间隔</strong> 的。换句话说，如果 <code>x</code> 的所有出现位置的下标为 <code>i<sub>1</sub> &lt; i<sub>2</sub> &lt; ... &lt; i<sub>m</sub></code>，那么 <code>i<sub>2</sub> - i<sub>1</sub> = i<sub>3</sub> - i<sub>2</sub> = ... = i<sub>m</sub> - i<sub>m-1</sub></code>。</li>
</ul>

<p>返回 <code>nums</code> 中 <strong>不同</strong> 特别整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,8,1,5,1,5,8,5]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>1 是特别的，因为它出现的等间隔下标为 0、2 和 4。</li>
	<li>5 是特别的，因为它出现的等间隔下标为 3、5 和 7。</li>
	<li>8 不是特别的，因为它只出现了两次。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [8,8,8,8]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<p>8 是特别的，因为它出现的等间隔下标为 0、1、2 和 3。因此，答案是 1。</p>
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
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 上一问只处理恰好三次出现；这里至少三次，且每一次出现都要落在同一公差上。 $n = 10^5$，不能再对每个值反复扫描原数组。
>
> 按值收集下标后，所有列表的总长度仍是 $n$。相邻下标之差若都等于第一段间距，整段就是等差。
>
> 因此分组之后对每个列表线性检查即可。

我们用哈希表记录每个整数出现的所有下标。遍历数组 $\textit{nums}$，将下标 $i$ 加入 $\textit{nums}[i]$ 对应的列表中。

然后遍历哈希表中的每个下标列表 $\textit{pos}$。若长度小于 $3$，则跳过。否则令 $d = \textit{pos}[1] - \textit{pos}[0]$，检查相邻下标之差是否都等于 $d$。若是，则该整数是特别的，将答案加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The previous problem only handled exactly three occurrences. Here a value must appear at least three times, and every occurrence must lie on the same common difference. With $n = 10^5$ we cannot rescan the original array for each value.
>
> After grouping indices by value, the lists still have total length $n$. If every adjacent gap equals the first gap, the whole sequence is an arithmetic progression.
>
> Grouping followed by a linear scan of each list is enough.

We use a hash table to record all indices where each integer appears. Traverse $\textit{nums}$ and append index $i$ to the list of $\textit{nums}[i]$.

Then iterate over each index list $\textit{pos}$ in the hash table. Skip it if its length is less than $3$. Otherwise let $d = \textit{pos}[1] - \textit{pos}[0]$ and check whether every adjacent gap equals $d$. If so, the integer is special and we increment the answer by $1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["哈希表 g 收集每个值的所有出现下标"]
    A --> B["遍历下标列表 pos"]
    B --> C{"列表长度 小于 3?"}
    C -->|"是"| D["跳过当前值"]
    C -->|"否"| E["取首段公差 d = pos[1]-pos[0] 检验后续间距"]
    E --> F{"全部相邻下标差均等于 d?"}
    F -->|"是"| G["ans 加 1"]
    F -->|"否"| D
    G --> Z(["返回满足等间距出现的值总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4049 Count Values With Equally Spaced Occurrences II.js](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/description/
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
        if (pos.length < 3) {
            continue;
        }
        const d = pos[1] - pos[0];
        let ok = true;
        for(let i = 1; i < pos.length; i++){
            if (pos[i] - pos[i - 1] !== d) {
                ok = false;
                break;
            }
        }
        if (ok) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4049 Count Values With Equally Spaced Occurrences II.go](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/description/

func countSpecialIntegers(nums []int) int {
	g := make(map[int][]int)
	for i, x := range nums {
		g[x] = append(g[x], i)
	}

	ans := 0
	for _, pos := range g {
		if len(pos) < 3 {
			continue
		}

		d := pos[1] - pos[0]
		ok := true
		for i := 1; i < len(pos); i++ {
			if pos[i]-pos[i-1] != d {
				ok = false
				break
			}
		}

		if ok {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4049 Count Values With Equally Spaced Occurrences II.rs](./4049%20Count%20Values%20With%20Equally%20Spaced%20Occurrences%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

enum State {
    One(u32),
    Two(u32, u32),
    Valid(u32, u32),
    Bad,
}

impl Solution {
    pub fn count_special_integers(nums: Vec<i32>) -> i32 {
        let mut states = HashMap::new();

        (0..).zip(nums).for_each(|(i, num)| match states.entry(num) {
            Entry::Occupied(occupied_entry) => {
                let state = occupied_entry.into_mut();

                *state = match *state {
                    State::One(prev) => State::Two(i, i - prev),
                    State::Two(prev, step) | State::Valid(prev, step) => {
                        if i == prev + step {
                            State::Valid(i, step)
                        } else {
                            State::Bad
                        }
                    }
                    State::Bad => return,
                };
            }
            Entry::Vacant(vacant_entry) => {
                vacant_entry.insert(State::One(i));
            }
        });

        states
            .values()
            .filter(|state| matches!(state, State::Valid(..)))
            .count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4049](https://leetcode.cn/problems/count-values-with-equally-spaced-occurrences-ii/description/) · [LeetCode #4049](https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/description/)。
