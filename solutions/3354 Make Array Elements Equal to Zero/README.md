# [3354. 使数组元素等于零 (Make Array Elements Equal to Zero)](https://leetcode.cn/problems/make-array-elements-equal-to-zero/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-elements-equal-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-elements-equal-to-zero/description/) | 源码：[JavaScript](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.js) · [Go](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.go) · [Rust](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code> 。</p>

<p>开始时，选择一个满足 <code>nums[curr] == 0</code> 的起始位置&nbsp;<code>curr</code>&nbsp;，并选择一个移动 <strong>方向</strong>&nbsp;：向左或者向右。</p>

<p>此后，你需要重复下面的过程：</p>

<ul>
	<li>如果&nbsp;<code>curr</code>&nbsp;超过范围&nbsp;<code>[0, n - 1]</code> ，过程结束。</li>
	<li>如果&nbsp;<code>nums[curr] == 0</code> ，沿当前方向继续移动：如果向右移，则 <strong>递增</strong>&nbsp;<code>curr</code>&nbsp;；如果向左移，则 <strong>递减</strong>&nbsp;<code>curr</code>&nbsp;。</li>
	<li>如果&nbsp;<code>nums[curr] &gt; 0</code>:
	<ul>
		<li>将&nbsp;<code>nums[curr]</code>&nbsp;减&nbsp;1 。</li>
		<li><strong>反转</strong>&nbsp;移动方向（向左变向右，反之亦然）。</li>
		<li>沿新方向移动一步。</li>
	</ul>
	</li>
</ul>

<p>如果在结束整个过程后，<code>nums</code>&nbsp;中的所有元素都变为 0 ，则认为选出的初始位置和移动方向 <strong>有效</strong>&nbsp;。</p>

<p>返回可能的有效选择方案数目。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,0,2,0,3]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>可能的有效选择方案如下：</p>

<ul>
	<li>选择&nbsp;<code>curr = 3</code>&nbsp;并向左移动。
    <ul>
    	<li><code>[1,0,2,<strong><u>0</u></strong>,3] -&gt; [1,0,<strong><u>2</u></strong>,0,3] -&gt; [1,0,1,<strong><u>0</u></strong>,3] -&gt; [1,0,1,0,<strong><u>3</u></strong>] -&gt; [1,0,1,<strong><u>0</u></strong>,2] -&gt; [1,0,<strong><u>1</u></strong>,0,2] -&gt; [1,0,0,<strong><u>0</u></strong>,2] -&gt; [1,0,0,0,<strong><u>2</u></strong>] -&gt; [1,0,0,<strong><u>0</u></strong>,1] -&gt; [1,0,<strong><u>0</u></strong>,0,1] -&gt; [1,<strong><u>0</u></strong>,0,0,1] -&gt; [<strong><u>1</u></strong>,0,0,0,1] -&gt; [0,<strong><u>0</u></strong>,0,0,1] -&gt; [0,0,<strong><u>0</u></strong>,0,1] -&gt; [0,0,0,<strong><u>0</u></strong>,1] -&gt; [0,0,0,0,<strong><u>1</u></strong>] -&gt; [0,0,0,0,0]</code>.</li>
    </ul>
    </li>
    <li>选择&nbsp;<code>curr = 3</code>&nbsp;并向右移动。
    <ul>
    	<li><code>[1,0,2,<strong><u>0</u></strong>,3] -&gt; [1,0,2,0,<strong><u>3</u></strong>] -&gt; [1,0,2,<strong><u>0</u></strong>,2] -&gt; [1,0,<strong><u>2</u></strong>,0,2] -&gt; [1,0,1,<strong><u>0</u></strong>,2] -&gt; [1,0,1,0,<strong><u>2</u></strong>] -&gt; [1,0,1,<strong><u>0</u></strong>,1] -&gt; [1,0,<strong><u>1</u></strong>,0,1] -&gt; [1,0,0,<strong><u>0</u></strong>,1] -&gt; [1,0,0,0,<strong><u>1</u></strong>] -&gt; [1,0,0,<strong><u>0</u></strong>,0] -&gt; [1,0,<strong><u>0</u></strong>,0,0] -&gt; [1,<strong><u>0</u></strong>,0,0,0] -&gt; [<strong><u>1</u></strong>,0,0,0,0] -&gt; [0,0,0,0,0].</code></li>
    </ul>
    </li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,4,0,4,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><b>解释：</b></p>

<p>不存在有效的选择方案。</p>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 100</code></li>
	<li>至少存在一个元素&nbsp;<code>i</code>&nbsp;满足&nbsp;<code>nums[i] == 0</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 前缀和

> **思考**
>
> 从某个 $0$ 出发，遇到正数则减一并转向，问有多少起点与初始方向能使数组归零。 $n$ 允许线性枚举每个 $0$。
>
> 过程等价于左右两侧的总和需要匹配：左右相等则可朝任一方向；相差 $1$ 时只能先走向较大的一侧。
>
> 用前缀和 $l$ 与总和 $s$ 在一次遍历中判断每个 $0$，避免模拟每次移动。

假设我们初始向左移动，遇到了一个非零元素，那么我们就需要将这个元素减一，然后改变移动方向，继续移动。

因此，我们可以维护每个零值元素左侧的元素和 $l$，右侧元素的和 $s - l$。如果 $l = s - l$，即左侧元素和等于右侧元素和，那么我们可以选择当前零值元素，向左或向右移动，答案加 $2$；如果 $|l - (s - l)| = 1$，此时如果左侧元素和更大，那么我们可以选择当前零值元素，向左移动，答案加 $1$，如果右侧元素和更大，那么我们可以选择当前零值元素，向右移动，答案加 $1$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Prefix Sum

> **Thinking**
>
> Starting from a $0$, we decrement the next positive value and turn around. We count starts and directions that clear the array. A linear pass over every $0$ is enough.
>
> The process succeeds when the two sides match: equal sums allow either direction; a difference of $1$ allows only the larger side first.
>
> A prefix $l$ and the total $s$ test every $0$ without simulating the walk.

Suppose we initially move to the left and encounter a non-zero element. In that case, we need to decrement this element by one, then change the direction of movement and continue moving.

Therefore, we can maintain the sum of elements to the left of each zero-value element as $l$, and the sum of elements to the right as $s - l$. If $l = s - l$, meaning the sum of elements on the left equals the sum of elements on the right, we can choose the current zero-value element and move either left or right, adding $2$ to the answer. If $|l - (s - l)| = 1$, and the sum of elements on the left is greater, we can choose the current zero-value element and move left, adding $1$ to the answer. If the sum of elements on the right is greater, we can choose the current zero-value element and move right, adding $1$ to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["求数组总和 s，置前缀和 l = 0，ans = 0"]
    A --> B["遍历元素 x，若 x ≠ 0 则累加 l += x"]
    B --> C{"x = 0?"}
    C -->|"是"| D{"比较 2 * l 与 s"}
    D -->|"2 * l = s"| E["两方向皆可，ans += 2"]
    D -->|"差值为 1"| F["朝大侧可行，ans += 1"]
    D -->|"其他"| B
    E --> B
    F --> B
    C -->|"否"| B
    B --> Z(["返回有效方案总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3354 Make Array Elements Equal to Zero.js](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-elements-equal-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countValidSelections(nums) {
    const s = nums.reduce((acc, x)=>acc + x, 0);
    let [ans, l] = [
        0,
        0
    ];
    for (const x of nums){
        if (x) {
            l += x;
        } else if (l * 2 === s) {
            ans += 2;
        } else if (Math.abs(l * 2 - s) <= 1) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[3354 Make Array Elements Equal to Zero.go](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/make-array-elements-equal-to-zero/description/

func countValidSelections(nums []int) (ans int) {
	l, s := 0, 0
	for _, x := range nums {
		s += x
	}
	for _, x := range nums {
		if x != 0 {
			l += x
		} else if l*2 == s {
			ans += 2
		} else if abs(l*2-s) <= 1 {
			ans++
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3354 Make Array Elements Equal to Zero.rs](./3354%20Make%20Array%20Elements%20Equal%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-elements-equal-to-zero/description/

impl Solution {
    pub fn count_valid_selections(nums: Vec<i32>) -> i32 {
        let s: i32 = nums.iter().sum();
        let mut ans = 0;
        let mut l = 0;
        for &x in &nums {
            if x != 0 {
                l += x;
            } else if l * 2 == s {
                ans += 2;
            } else if (l * 2 - s).abs() <= 1 {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3354](https://leetcode.cn/problems/make-array-elements-equal-to-zero/description/) · [LeetCode #3354](https://leetcode.com/problems/make-array-elements-equal-to-zero/description/)。
