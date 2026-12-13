# [3028. 边界上的蚂蚁 (Ant on the Boundary)](https://leetcode.cn/problems/ant-on-the-boundary/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/ant-on-the-boundary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ant-on-the-boundary/description/) | 源码：[JavaScript](./3028%20Ant%20on%20the%20Boundary.js) · [Go](./3028%20Ant%20on%20the%20Boundary.go) · [Rust](./3028%20Ant%20on%20the%20Boundary.rs)

## 题目描述

<p>边界上有一只蚂蚁，它有时向 <strong>左 </strong>走，有时向 <strong>右 </strong>走。</p>

<p>给你一个 <strong>非零</strong> 整数数组 <code>nums</code> 。蚂蚁会按顺序读取 <code>nums</code> 中的元素，从第一个元素开始直到结束。每一步，蚂蚁会根据当前元素的值移动：</p>

<ul>
	<li>如果 <code>nums[i] &lt; 0</code> ，向 <strong>左</strong> 移动<!-- notionvc: 55fee232-4fc9-445f-952a-f1b979415864 --> <code>-nums[i]</code>单位。</li>
	<li>如果 <code>nums[i] &gt; 0</code> ，向 <strong>右</strong> 移动 <code>nums[i]</code>单位。</li>
</ul>

<p>返回蚂蚁 <strong>返回 </strong>到边界上的次数。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>边界两侧有无限的空间。</li>
	<li>只有在蚂蚁移动了 <code>|nums[i]|</code> 单位后才检查它是否位于边界上。换句话说，如果蚂蚁只是在移动过程中穿过了边界，则不会计算在内。<!-- notionvc: 5ff95338-8634-4d02-a085-1e83c0be6fcd --></li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,-5]
<strong>输出：</strong>1
<strong>解释：</strong>第 1 步后，蚂蚁距边界右侧 2 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
第 2 步后，蚂蚁距边界右侧 5 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
第 3 步后，蚂蚁位于边界上。
所以答案是 1 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,-3,-4]
<strong>输出：</strong>0
<strong>解释：</strong>第 1 步后，蚂蚁距边界右侧 3 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
第 2 步后，蚂蚁距边界右侧 5 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
第 3 步后，蚂蚁距边界右侧 2 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
第 4 步后，蚂蚁距边界左侧 2 单位远<!-- notionvc: 61ace51c-559f-4bc6-800f-0a0db2540433 -->。
蚂蚁从未返回到边界上，所以答案是 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
	<li><code>nums[i] != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 蚂蚁从原点出发按数组走动， $n \le 100$。回到边界当且仅当某步之后位置为 $0$。
>
> 位置即前缀和，故统计前缀和为零的次数。
>
> 一遍累加即可，不必模拟坐标轴上的往返。

根据题目描述，我们只需要计算 $\textit{nums}$ 的所有前缀和中有多少个 $0$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The ant starts at the origin and $n \le 100$. It is on the boundary after a step iff the position is $0$.
>
> Position is the prefix sum, so we count how often that sum is zero.
>
> A single accumulation is enough; we do not simulate the line geometrically.

Based on the problem description, we only need to calculate how many zeros are in all prefix sums of `nums`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动数组 nums"]) --> A["初始化前缀和 s = 0, 计数 ans = 0"]
    A --> B["遍历一步位移 x, 更新 s = s + x"]
    B --> C{"s = 0?"}
    C -->|"是"| D["ans 加 1"]
    C -->|"否"| E["继续下一步"]
    D --> F{"还有移动步数?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3028 Ant on the Boundary.js](./3028%20Ant%20on%20the%20Boundary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/ant-on-the-boundary/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function returnToBoundaryCount(nums) {
    let [ans, s] = [
        0,
        0
    ];
    for (const x of nums){
        s += x;
        ans += s === 0 ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[3028 Ant on the Boundary.go](./3028%20Ant%20on%20the%20Boundary.go)

```go
// @desc see:https://leetcode.com/problems/ant-on-the-boundary/description/

func returnToBoundaryCount(nums []int) (ans int) {
	s := 0
	for _, x := range nums {
		s += x
		if s == 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[3028 Ant on the Boundary.rs](./3028%20Ant%20on%20the%20Boundary.rs)

```rust
// @desc see:https://leetcode.com/problems/ant-on-the-boundary/description/

impl Solution {
    pub fn return_to_boundary_count(nums: Vec<i32>) -> i32 {
        let mut position = 0;
        let mut result = 0;

        for num in nums {
            position += num;
            result += i32::from(position == 0);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3028](https://leetcode.cn/problems/ant-on-the-boundary/description/) · [LeetCode #3028](https://leetcode.com/problems/ant-on-the-boundary/description/)。
