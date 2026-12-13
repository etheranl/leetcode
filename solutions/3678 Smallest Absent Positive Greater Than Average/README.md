# [3678. 大于平均值的最小未出现正整数 (Smallest Absent Positive Greater Than Average)](https://leetcode.cn/problems/smallest-absent-positive-greater-than-average/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-absent-positive-greater-than-average/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/) | 源码：[JavaScript](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.js) · [Go](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.go) · [Rust](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>返回 <code>nums</code> 中 <strong>严格大于</strong> <code>nums</code> 中所有元素 <strong>平均值</strong> 的 <strong>最小未出现正整数</strong>。</p>
数组的 <strong>平均值</strong> 定义为数组中所有元素的总和除以元素的数量。

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [3,5]</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的平均值是 <code>(3 + 5) / 2 = 8 / 2 = 4</code> 。</li>
	<li>大于 4 的最小未出现正整数是 6。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [-1,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的平均值是 <code>(-1 + 1 + 2) / 3 = 2 / 3 = 0.667</code> 。</li>
	<li>大于 0.667 的最小未出现正整数是 3 。</li>
</ul>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,-1]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li><code>nums</code> 的平均值是 <code>(4 + (-1)) / 2 = 3 / 2 = 1.50</code>。</li>
	<li>大于 1.50 的最小未出现正整数是 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要找不在数组中、且严格大于平均值的最小正整数。从 $\max(1,\lfloor\textit{avg}\rfloor+1)$ 起逐个试探即可，因为缺失的正整数不会太远。
>
> 先把数组放进集合，平均值用整除得到下界。若候选已出现则加一，直到不在集合中。
>
> 最坏沿值域走一小段，仍与 $n$ 同阶。

我们用一个哈希表 $s$ 来记录数组 $\textit{nums}$ 中出现过的元素。

然后，我们计算数组 $\textit{nums}$ 的平均值 $\textit{avg}$，并将答案 $\textit{ans}$ 初始化为 $\max(1, \lfloor \textit{avg} \rfloor + 1)$。

如果 $\textit{ans}$ 在 $s$ 中出现过，那么我们将 $\textit{ans}$ 加一，直到 $\textit{ans}$ 不在 $s$ 中出现过为止。

最后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Map

> **Thinking**
>
> We want the least positive integer absent from the array and strictly above the average. Starting at $\max(1,\lfloor\textit{avg}\rfloor+1)$ is enough: a missing positive cannot lie far away.
>
> Store the array in a set and take the integer average as a lower bound. Increment the candidate while it remains in the set.
>
> The walk along the value axis is short and still linear in $n$.

We use a hash map $s$ to record the elements that appear in the array $\textit{nums}$.

Then, we calculate the average value $\textit{avg}$ of the array $\textit{nums}$, and initialize the answer $\textit{ans}$ as $\max(1, \lfloor \textit{avg} \rfloor + 1)$.

If $\textit{ans}$ appears in $s$, we increment $\textit{ans}$ until it no longer appears in $s$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 存入哈希集合 s 并求平均值 avg"]
    A --> B["初始化候选 ans = max(1, floor(avg) + 1)"]
    B --> C{"ans 存在于集合 s 中?"}
    C -->|"是"| D["ans 自增 1"]
    D --> C
    C -->|"否"| Z(["返回缺失最小正整数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3678 Smallest Absent Positive Greater Than Average.js](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestAbsent(nums) {
    const s = new Set(nums);
    const sum = nums.reduce((a, b)=>a + b, 0);
    let ans = Math.max(1, Math.floor(sum / nums.length) + 1);
    while(s.has(ans)){
        ans++;
    }
    return ans;
}
```

### Go

> 源码：[3678 Smallest Absent Positive Greater Than Average.go](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.go)

```go
// @desc see:https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/

func smallestAbsent(nums []int) int {
	s := map[int]bool{}
	sum := 0
	for _, x := range nums {
		s[x] = true
		sum += x
	}
	ans := max(1, sum/len(nums)+1)
	for s[ans] {
		ans++
	}
	return ans
}
```

### Rust

> 源码：[3678 Smallest Absent Positive Greater Than Average.rs](./3678%20Smallest%20Absent%20Positive%20Greater%20Than%20Average.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/

impl Solution {
    pub fn smallest_absent(nums: Vec<i32>) -> i32 {
        let mut exists = [false; 100];
        let mut sum = 0;
        let n = nums.len() as _;

        for num in nums {
            sum += num;

            if let Some(exists) = exists.get_mut((num as usize).wrapping_sub(1)) {
                *exists = true;
            }
        }

        let min_value = sum.div_euclid(n).max(0) + 1;

        exists
            .get((min_value as usize - 1)..)
            .and_then(|candidates| candidates.iter().position(|&exists| !exists))
            .map_or(101, |i| min_value + i as i32)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3678](https://leetcode.cn/problems/smallest-absent-positive-greater-than-average/description/) · [LeetCode #3678](https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/)。
