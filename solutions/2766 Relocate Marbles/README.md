# [2766. 重新放置石块 (Relocate Marbles)](https://leetcode.cn/problems/relocate-marbles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/relocate-marbles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/relocate-marbles/description/) | 源码：[JavaScript](./2766%20Relocate%20Marbles.js) · [Go](./2766%20Relocate%20Marbles.go) · [Rust](./2766%20Relocate%20Marbles.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，表示一些石块的初始位置。再给你两个长度<strong>&nbsp;相等</strong>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>moveFrom</code> 和&nbsp;<code>moveTo</code>&nbsp;。</p>

<p>在&nbsp;<code>moveFrom.length</code>&nbsp;次操作内，你将改变石块的位置。在第&nbsp;<code>i</code>&nbsp;次操作中，你将位置在&nbsp;<code>moveFrom[i]</code>&nbsp;的所有石块移到位置&nbsp;<code>moveTo[i]</code>&nbsp;。</p>

<p>完成这些操作后，请你按升序返回所有 <strong>有</strong>&nbsp;石块的位置。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>如果一个位置至少有一个石块，我们称这个位置 <strong>有</strong>&nbsp;石块。</li>
	<li>一个位置可能会有多个石块。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,6,7,8], moveFrom = [1,7,2], moveTo = [2,9,5]
<b>输出：</b>[5,6,8,9]
<b>解释：</b>一开始，石块在位置 1,6,7,8 。
第 i = 0 步操作中，我们将位置 1 处的石块移到位置 2 处，位置 2,6,7,8 有石块。
第 i = 1 步操作中，我们将位置 7 处的石块移到位置 9 处，位置 2,6,8,9 有石块。
第 i = 2 步操作中，我们将位置 2 处的石块移到位置 5 处，位置 5,6,8,9 有石块。
最后，至少有一个石块的位置为 [5,6,8,9] 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,3,3], moveFrom = [1,3], moveTo = [2,2]
<b>输出：</b>[2]
<b>解释：</b>一开始，石块在位置 [1,1,3,3] 。
第 i = 0 步操作中，我们将位置 1 处的石块移到位置 2 处，有石块的位置为 [2,2,3,3] 。
第 i = 1 步操作中，我们将位置 3 处的石块移到位置 2 处，有石块的位置为 [2,2,2,2] 。
由于 2 是唯一有石块的位置，我们返回 [2] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= moveFrom.length &lt;= 10<sup>5</sup></code></li>
	<li><code>moveFrom.length == moveTo.length</code></li>
	<li><code>1 &lt;= nums[i], moveFrom[i], moveTo[i] &lt;= 10<sup>9</sup></code></li>
	<li>测试数据保证在进行第&nbsp;<code>i</code>&nbsp;步操作时，<code>moveFrom[i]</code>&nbsp;处至少有一个石块。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每次把某一位置上的全部石子移到另一位置，求最终有石子的位置。同一位置可堆叠，数组模拟移动需要反复查找。
>
> 用集合保存有石子的坐标：移出时删除起点，移入时加入终点。最后排序输出。

我们用一个哈希表 $\textit{pos}$ 记录所有有石块的位置，初始时 $\textit{pos}$ 中包含 $\textit{nums}$ 中的所有元素。然后我们遍历 $\textit{moveFrom}$ 和 $\textit{moveTo}$，每次将 $\textit{moveFrom}[i]$ 从 $\textit{pos}$ 中移除，再将 $\textit{moveTo}[i]$ 添加到 $\textit{pos}$ 中。最后我们将 $\textit{pos}$ 中的元素排序后返回即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each move sends every marble from one position to another; we want the occupied positions at the end. Stacks at a position make an array scan costly.
>
> Store occupied coordinates in a set: delete the source and insert the destination. Sort the set for the answer.

Let's use a hash table $\textit{pos}$ to record all stone positions. Initially, $\textit{pos}$ contains all elements of $\textit{nums}$. Then we iterate through $\textit{moveFrom}$ and $\textit{moveTo}$. Each time, we remove $\textit{moveFrom}[i]$ from $\textit{pos}$ and add $\textit{moveTo}[i]$ to $\textit{pos}$. Finally, we sort the elements in $\textit{pos}$ and return.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, moveFrom, moveTo"]) --> A["用哈希集合 pos 记录 nums 中所有初始坐标"]
    A --> B["遍历每次石块移动操作 i"]
    B --> C["从 pos 删除起点 moveFrom[i]"]
    C --> D["向 pos 添加终点 moveTo[i]"]
    D --> E{"是否完成所有移动?"}
    E -->|"否"| B
    E -->|"是"| Z(["将 pos 转为数组并升序排序返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2766 Relocate Marbles.js](./2766%20Relocate%20Marbles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/relocate-marbles/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} moveFrom
 * @param {number[]} moveTo
 * @return {number[]}
 */
function relocateMarbles(nums, moveFrom, moveTo) {
    const pos = new Set(nums);
    for(let i = 0; i < moveFrom.length; i++){
        pos.delete(moveFrom[i]);
        pos.add(moveTo[i]);
    }
    return [
        ...pos
    ].sort((a, b)=>a - b);
}
```

### Go

> 源码：[2766 Relocate Marbles.go](./2766%20Relocate%20Marbles.go)

```go
// @desc see:https://leetcode.com/problems/relocate-marbles/description/

func relocateMarbles(nums []int, moveFrom []int, moveTo []int) (ans []int) {
	pos := map[int]bool{}
	for _, x := range nums {
		pos[x] = true
	}
	for i, f := range moveFrom {
		t := moveTo[i]
		pos[f] = false
		pos[t] = true
	}
	for x, ok := range pos {
		if ok {
			ans = append(ans, x)
		}
	}
	sort.Ints(ans)
	return
}
```

### Rust

> 源码：[2766 Relocate Marbles.rs](./2766%20Relocate%20Marbles.rs)

```rust
// @desc see:https://leetcode.com/problems/relocate-marbles/description/

use std::collections::HashSet;
use std::iter;

impl Solution {
    pub fn relocate_marbles(nums: Vec<i32>, move_from: Vec<i32>, move_to: Vec<i32>) -> Vec<i32> {
        let mut occupied = HashSet::<_>::from_iter(nums);

        iter::zip(move_from, move_to).for_each(|(from, to)| {
            if occupied.remove(&from) {
                occupied.insert(to);
            }
        });

        let mut result = Vec::from_iter(occupied);

        result.sort_unstable();

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2766](https://leetcode.cn/problems/relocate-marbles/description/) · [LeetCode #2766](https://leetcode.com/problems/relocate-marbles/description/)。
