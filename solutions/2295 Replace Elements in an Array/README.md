# [2295. 替换数组中的元素 (Replace Elements in an Array)](https://leetcode.cn/problems/replace-elements-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-elements-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-elements-in-an-array/description/) | 源码：[JavaScript](./2295%20Replace%20Elements%20in%20an%20Array.js) · [Go](./2295%20Replace%20Elements%20in%20an%20Array.go) · [Rust](./2295%20Replace%20Elements%20in%20an%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，它包含 <code>n</code>&nbsp;个 <strong>互不相同</strong>&nbsp;的正整数。请你对这个数组执行 <code>m</code>&nbsp;个操作，在第 <code>i</code>&nbsp;个操作中，你需要将数字&nbsp;<code>operations[i][0]</code> 替换成&nbsp;<code>operations[i][1]</code>&nbsp;。</p>

<p>题目保证在第 <code>i</code>&nbsp;个操作中：</p>

<ul>
	<li><code>operations[i][0]</code>&nbsp;在&nbsp;<code>nums</code>&nbsp;中存在。</li>
	<li><code>operations[i][1]</code>&nbsp;在&nbsp;<code>nums</code>&nbsp;中不存在。</li>
</ul>

<p>请你返回执行完所有操作后的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]]
<b>输出：</b>[3,2,7,1]
<b>解释：</b>我们对 nums 执行以下操作：
- 将数字 1 替换为 3 。nums 变为 [<em><strong>3</strong></em>,2,4,6] 。
- 将数字 4 替换为 7 。nums 变为 [3,2,<em><strong>7</strong></em>,6] 。
- 将数字 6 替换为 1 。nums 变为 [3,2,7,<em><strong>1</strong></em>] 。
返回最终数组 [3,2,7,1] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2], operations = [[1,3],[2,1],[3,2]]
<b>输出：</b>[2,1]
<b>解释：</b>我们对 nums 执行以下操作：
- 将数字 1 替换为 3 。nums 变为 [<em><strong>3</strong></em>,2] 。
- 将数字 2 替换为 1 。nums 变为 [3,<em><strong>1</strong></em>] 。
- 将数字 3 替换为 2 。nums 变为 [<em><strong>2</strong></em>,1] 。
返回最终数组 [2,1] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == operations.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>nums</code>&nbsp;中所有数字 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>operations[i].length == 2</code></li>
	<li><code>1 &lt;= nums[i], operations[i][0], operations[i][1] &lt;= 10<sup>6</sup></code></li>
	<li>在执行第&nbsp;<code>i</code> 个操作时，<code>operations[i][0]</code>&nbsp;在&nbsp;<code>nums</code>&nbsp;中存在。</li>
	<li>在执行第&nbsp;<code>i</code>&nbsp;个操作时，<code>operations[i][1]</code>&nbsp;在&nbsp;<code>nums</code>&nbsp;中不存在。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每次把数组中的 $x$ 换成尚未出现的 $y$，操作达 $10^5$。线性查找 $x$ 的位置会超时。值互不相同，可用哈希表记下值到下标的映射。
>
> 执行 $[x,y]$ 时改 $\textit{nums}[d[x]]$，并把 $d[y]$ 设为同一位置。无需删除 $d[x]$，因为后续不会再操作旧值。

我们先用哈希表 $d$ 记录数组 $\textit{nums}$ 中每个数字的下标，然后遍历操作数组 $\textit{operations}$，对于每个操作 $[x, y]$，我们将 $x$ 在 $\textit{nums}$ 中的下标 $d[x]$ 对应的数字替换为 $y$，并更新 $d$ 中 $y$ 的下标为 $d[x]$。

最后返回 $\textit{nums}$ 即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 的长度和操作数组 $\textit{operations}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each operation replaces $x$ in the array by a fresh $y$; there are $10^5$ operations. Linear search for $x$ is too slow. Values are unique, so a hash map from value to index is enough.
>
> On $[x,y]$ write $y$ at $\textit{nums}[d[x]]$ and set $d[y]$ to that index. The old key $d[x]$ can stay; it will not be queried again.

First, we use a hash table $d$ to record the indices of each number in the array $\textit{nums}$. Then, we iterate through the operation array $\textit{operations}$. For each operation $[x, y]$, we replace the number at index $d[x]$ in $\textit{nums}$ with $y$, and update the index of $y$ in $d$ to $d[x]$.

Finally, we return $\textit{nums}$.

The time complexity is $O(n + m)$, and the space complexity is $O(n)$, where $n$ and $m$ are the lengths of the array $\textit{nums}$ and the operation array $\textit{operations}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与操作序列 operations"]) --> A["哈希表 d 记录初始值到下标的映射"]
    A --> B["遍历每个替换操作 [x, y]"]
    B --> C["查 idx = d[x] 并改写 nums[idx] = y"]
    C --> D["在哈希表中写入新映射 d[y] = idx"]
    D --> B
    B -->|"操作结束"| Z(["返回最终数组 nums"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2295 Replace Elements in an Array.js](./2295%20Replace%20Elements%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-elements-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
function arrayChange(nums, operations) {
    const d = new Map(nums.map((x, i)=>[
            x,
            i
        ]));
    for (const [x, y] of operations){
        nums[d.get(x)] = y;
        d.set(y, d.get(x));
    }
    return nums;
}
```

### Go

> 源码：[2295 Replace Elements in an Array.go](./2295%20Replace%20Elements%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/replace-elements-in-an-array/description/

func arrayChange(nums []int, operations [][]int) []int {
	d := map[int]int{}
	for i, x := range nums {
		d[x] = i
	}
	for _, op := range operations {
		x, y := op[0], op[1]
		nums[d[x]] = y
		d[y] = d[x]
	}
	return nums
}
```

### Rust

> 源码：[2295 Replace Elements in an Array.rs](./2295%20Replace%20Elements%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-elements-in-an-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn array_change(nums: Vec<i32>, operations: Vec<Vec<i32>>) -> Vec<i32> {
        let mut nums = nums;
        let mut operations = operations;
        let mut replacements = HashMap::new();

        while let Some(operation) = operations.pop() {
            let [from, to] = operation.try_into().ok().unwrap();
            let to = replacements.get(&to).copied().unwrap_or(to);

            replacements.insert(from, to);
        }

        drop(operations);

        for num in &mut nums {
            if let Some(replacement) = replacements.get(num) {
                *num = *replacement;
            }
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2295](https://leetcode.cn/problems/replace-elements-in-an-array/description/) · [LeetCode #2295](https://leetcode.com/problems/replace-elements-in-an-array/description/)。
