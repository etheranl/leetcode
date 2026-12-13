# [3285. 找到稳定山的下标 (Find Indices of Stable Mountains)](https://leetcode.cn/problems/find-indices-of-stable-mountains/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-indices-of-stable-mountains/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-indices-of-stable-mountains/description/) | 源码：[JavaScript](./3285%20Find%20Indices%20of%20Stable%20Mountains.js) · [Go](./3285%20Find%20Indices%20of%20Stable%20Mountains.go) · [Rust](./3285%20Find%20Indices%20of%20Stable%20Mountains.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;座山排成一列，每座山都有一个高度。给你一个整数数组&nbsp;<code>height</code>&nbsp;，其中&nbsp;<code>height[i]</code>&nbsp;表示第 <code>i</code>&nbsp;座山的高度，再给你一个整数&nbsp;<code>threshold</code>&nbsp;。</p>

<p>对于下标不为 <code>0</code>&nbsp;的一座山，如果它左侧相邻的山的高度 <strong>严格</strong><strong>大于</strong>&nbsp;<code>threshold</code>&nbsp;，那么我们称它是 <strong>稳定</strong>&nbsp;的。我们定义下标为 <code>0</code>&nbsp;的山 <strong>不是</strong>&nbsp;稳定的。</p>

<p>请你返回一个数组，包含所有 <strong>稳定</strong>&nbsp;山的下标，你可以以 <strong>任意</strong>&nbsp;顺序返回下标数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>height = [1,2,3,4,5], threshold = 2</span></p>

<p><span class="example-io"><b>输出：</b>[3,4]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>下标为 3 的山是稳定的，因为&nbsp;<code>height[2] == 3</code>&nbsp;大于&nbsp;<code>threshold == 2</code>&nbsp;。</li>
	<li>下标为 4 的山是稳定的，因为&nbsp;<code>height[3] == 4</code> 大于 <code>threshold == 2</code>.</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>height = [10,1,10,1,10], threshold = 3</span></p>

<p><span class="example-io"><b>输出：</b>[1,3]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>height = [10,1,10,1,10], threshold = 10</span></p>

<p><span class="example-io"><b>输出：</b>[]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == height.length &lt;= 100</code></li>
	<li><code>1 &lt;= height[i] &lt;= 100</code></li>
	<li><code>1 &lt;= threshold &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 下标 $i\ge 1$ 当且仅当左侧山高大于阈值时稳定。 $n\le 100$，按定义过滤即可。
>
> 从 $1$ 扫到末尾，收集 $\textit{height}[i-1]>\textit{threshold}$ 的 $i$。无需前缀结构。

我们直接从下标为 $1$ 的山开始遍历，如果它左侧相邻的山的高度大于 $\textit{threshold}$，那么我们就将它的下标加入到结果数组中。

遍历结束后，返回结果数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{height}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Index $i\ge 1$ is stable iff the mountain to its left exceeds the threshold. $n\le 100$, so filter by the definition.
>
> Collect every $i$ with $\textit{height}[i-1]>\textit{threshold}$. No prefix structure is required.

We directly traverse the mountains starting from index $1$. If the height of the mountain to its left is greater than $\textit{threshold}$, we add its index to the result array.

After the traversal, we return the result array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{height}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度数组 height 与阈值 threshold"]) --> A["初始化结果列表 ans，从下标 i = 1 遍历"]
    A --> B{"左侧山高 height[i-1] 大于 threshold?"}
    B -->|"是"| C["将下标 i 加入 ans"]
    B -->|"否"| D{"是否遍历至数组末尾?"}
    C --> D
    D -->|"否"| A
    D -->|"是"| Z(["返回稳定山下标列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3285 Find Indices of Stable Mountains.js](./3285%20Find%20Indices%20of%20Stable%20Mountains.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-indices-of-stable-mountains/description/
 */

/**
 * @param {number[]} height
 * @param {number} threshold
 * @return {number[]}
 */
function stableMountains(height, threshold) {
    const ans = [];
    for(let i = 1; i < height.length; ++i){
        if (height[i - 1] > threshold) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3285 Find Indices of Stable Mountains.go](./3285%20Find%20Indices%20of%20Stable%20Mountains.go)

```go
// @desc see:https://leetcode.com/problems/find-indices-of-stable-mountains/description/

func stableMountains(height []int, threshold int) (ans []int) {
	for i := 1; i < len(height); i++ {
		if height[i-1] > threshold {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[3285 Find Indices of Stable Mountains.rs](./3285%20Find%20Indices%20of%20Stable%20Mountains.rs)

```rust
// @desc see:https://leetcode.com/problems/find-indices-of-stable-mountains/description/

impl Solution {
    pub fn stable_mountains(height: Vec<i32>, threshold: i32) -> Vec<i32> {
        let mut height = height;
        let mut prev = 0;
        let mut i = -1;

        height.retain_mut(|slot| {
            i += 1;

            let keep = prev > threshold;

            prev = *slot;

            if keep {
                *slot = i;
            }

            keep
        });

        height
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3285](https://leetcode.cn/problems/find-indices-of-stable-mountains/description/) · [LeetCode #3285](https://leetcode.com/problems/find-indices-of-stable-mountains/description/)。
