# [1762. 能看到海景的建筑物 (Buildings With an Ocean View) 🔒](https://leetcode.cn/problems/buildings-with-an-ocean-view/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/buildings-with-an-ocean-view/description/) · [LeetCode 英文题面](https://leetcode.com/problems/buildings-with-an-ocean-view/description/) | 源码：[JavaScript](./1762%20Buildings%20With%20an%20Ocean%20View.js) · [Go](./1762%20Buildings%20With%20an%20Ocean%20View.go) · [Rust](./1762%20Buildings%20With%20an%20Ocean%20View.rs)

## 题目描述

<p>有 <code>n</code> 座建筑物。给你一个大小为 <code>n</code> 的整数数组 <code>heights</code> 表示每一个建筑物的高度。</p>

<p>建筑物的右边是海洋。如果建筑物可以无障碍地看到海洋，则建筑物能看到海景。确切地说，如果一座建筑物右边的所有建筑都比它 <strong>矮</strong> 时，就认为它能看到海景。</p>

<p>返回能看到海景建筑物的下标列表（下标 <strong>从 <code>0</code> 开始</strong> ），并按升序排列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>heights = [4,2,3,1]
<strong>输出：</strong>[0,2,3]
<strong>解释：</strong>1 号建筑物看不到海景，因为 2 号建筑物比它高
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>heights = [4,3,2,1]
<strong>输出：</strong>[0,1,2,3]
<strong>解释：</strong>所有的建筑物都能看到海景。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>heights = [1,3,2,4]
<strong>输出：</strong>[3]
<strong>解释：</strong>只有 3 号建筑物能看到海景。</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>heights = [2,2,2,2]
<strong>输出：</strong>[3]
<strong>解释：</strong>如果建筑物右边有相同高度的建筑物则无法看到海景。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= heights.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= heights[i] <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：逆序遍历求右侧最大值

> **思考**
>
> 能看到海的楼要求右侧（海侧）没有不低于它的楼。从右往左扫，维护右侧最大值即可。
>
> 若当前高度大于 $mx$，则该下标入答案并更新 $mx$。最后把收集到的下标反转为从左到右。

我们逆序遍历数组 $\textit{height}$ 每个元素 $v$，判断 $v$ 与右侧最大元素 $mx$ 的大小关系，若 $mx \lt v$，说明右侧所有元素都比当前元素小，当前位置能看到海景，加入结果数组 $\textit{ans}$。然后我们更新 $mx$ 为 $v$。

遍历结束后，逆序返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Reverse Traversal to Find the Maximum on the Right

> **Thinking**
>
> A building sees the ocean iff nothing to its right is at least as tall. A right-to-left scan keeping the right-hand maximum decides this.
>
> If the height exceeds $mx$, record the index and update $mx$. Reverse the collected indices to left-to-right order.

We traverse the array $\textit{height}$ in reverse order for each element $v$, comparing $v$ with the maximum element $mx$ on the right. If $mx \lt v$, it means all elements to the right are smaller than the current element, so the current position can see the ocean and is added to the result array $\textit{ans}$. Then we update $mx$ to $v$.

After the traversal, return $\textit{ans}$ in reverse order.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度数组 heights"]) --> A["初始化右侧最大值 mx = 0，结果数组 ans"]
    A --> B["从右向左逆序遍历下标 i"]
    B --> C{"heights[i] 大于 mx?"}
    C -->|"是"| D["下标 i 加入 ans，更新 mx = heights[i]"]
    C -->|"否"| E["被右侧遮挡，跳过"]
    D --> F{"遍历完成?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["反转 ans 为升序并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1762 Buildings With an Ocean View.js](./1762%20Buildings%20With%20an%20Ocean%20View.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/buildings-with-an-ocean-view/description/
 */

/**
 * @param {number[]} heights
 * @return {number[]}
 */
var findBuildings = function (heights) {
    const ans = [];
    let mx = 0;
    for (let i = heights.length - 1; ~i; --i) {
        if (heights[i] > mx) {
            ans.push(i);
            mx = heights[i];
        }
    }
    return ans.reverse();
};
```

### Go

> 源码：[1762 Buildings With an Ocean View.go](./1762%20Buildings%20With%20an%20Ocean%20View.go)

```go
// @desc see:https://leetcode.com/problems/buildings-with-an-ocean-view/description/

func findBuildings(heights []int) (ans []int) {
	mx := 0
	for i := len(heights) - 1; i >= 0; i-- {
		if v := heights[i]; v > mx {
			ans = append(ans, i)
			mx = v
		}
	}
	for i, j := 0, len(ans)-1; i < j; i, j = i+1, j-1 {
		ans[i], ans[j] = ans[j], ans[i]
	}
	return
}
```

### Rust

> 源码：[1762 Buildings With an Ocean View.rs](./1762%20Buildings%20With%20an%20Ocean%20View.rs)

```rust
// @desc see:https://leetcode.com/problems/buildings-with-an-ocean-view/description/

impl Solution {
    pub fn find_buildings(heights: Vec<i32>) -> Vec<i32> {
        let mut stack = vec![];
        let n = heights.len();
        for i in 0..n {
            while let Some(&j) = stack.last() {
                if heights[j] <= heights[i] {
                    stack.pop();
                } else {
                    break;
                }
            }
            stack.push(i);
        }
        stack.into_iter().map(|i| i as i32).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1762](https://leetcode.cn/problems/buildings-with-an-ocean-view/description/) · [LeetCode #1762](https://leetcode.com/problems/buildings-with-an-ocean-view/description/)。
