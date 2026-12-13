# [3730. 跳跃燃烧的最大卡路里 (Maximum Calories Burnt from Jumps) 🔒](https://leetcode.cn/problems/maximum-calories-burnt-from-jumps/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-calories-burnt-from-jumps/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/) | 源码：[JavaScript](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.js) · [Go](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.go) · [Rust](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的整数数组&nbsp;<code>heights</code>，其中&nbsp;<code>heights[i]</code>&nbsp;表示训练计划中第&nbsp;<code>i</code>&nbsp;个块的高度。</p>

<p>你从地面（高度0）开始，<strong>必须</strong> 按照任意顺序跳到每个方块上，且只能跳 <strong>一次</strong>。</p>

<ul>
	<li>从一个高度为&nbsp;<code>a</code> 的块起跳到另一个高度为&nbsp;<code>b</code>&nbsp;的块所消耗的卡路里是&nbsp;<code>(a - b)<sup>2</sup></code>。</li>
	<li>从地面跳到所选的第一个方块高度 <code>heights[i]</code> 所 <strong>消耗的卡路里</strong> 是 <code>(0 - heights[i])<sup>2</sup></code>。</li>
</ul>

<p>返回通过选择最优跳跃序列所能燃烧的 <strong>最大</strong> 总卡路里。</p>

<p><strong>注意：</strong>一旦你跳到第一个方块上，就无法返回地面。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">heights = [1,7,9]</span></p>

<p><span class="example-io"><b>输出：</b>181</span></p>

<p><b>解释：</b></p>

<p>最优序列是&nbsp;<code>[9, 1, 7]</code>。</p>

<ul>
	<li>从地面到 <code>heights[2] = 9</code>&nbsp;的初始跳跃：<code>(0 - 9)<sup>2</sup> = 81</code>。</li>
	<li>下一次跳跃到&nbsp;<code>heights[0] = 1</code>：<code>(9 - 1)<sup>2</sup> = 64</code>。</li>
	<li>最后一次跳跃到&nbsp;<code>heights[1] = 7</code>：<code>(1 - 7)<sup>2</sup> = 36</code>。</li>
</ul>

<p>消耗的总卡路里&nbsp;= <code>81 + 64 + 36 = 181</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>heights = [5,2,4]</span></p>

<p><strong>输出：</strong><span class="example-io">38</span></p>

<p><strong>示例：</strong></p>

<p>最优序列是&nbsp;<code>[5, 2, 4]</code>。</p>

<ul>
	<li>从地面到 <code>heights[0] = 5</code>&nbsp;的初始跳跃：<code>(0 - 5)<sup>2</sup> = 25</code>。</li>
	<li>下一次跳跃到&nbsp;<code>heights[1] = 2</code>：<code>(5 - 2)<sup>2</sup> = 9</code>。</li>
	<li>最后一次跳跃到&nbsp;<code>heights[2] = 4</code>：<code>(2 - 4)<sup>2</sup> = 4</code>。</li>
</ul>

<p>消耗的总卡路里 = <code>25 + 9 + 4 = 38</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>heights = [3,3]</span></p>

<p><span class="example-io"><b>输出：</b>9</span></p>

<p><b>示例：</b></p>

<p>最优序列是&nbsp;<code>[3, 3]</code>。</p>

<ul>
	<li>从地面到 <code>heights[0] = 3</code>&nbsp;的初始跳跃：<code>(0 - 3)<sup>2</sup> = 9</code>。</li>
	<li>下一次跳跃到&nbsp;<code>heights[1] = 3</code>：<code>(3 - 3)<sup>2</sup> = 0</code>。</li>
</ul>

<p>消耗的总卡路里 = <code>9 + 0 = 9</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == heights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= heights[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 消耗是相邻高度差的平方，从 $0$ 起跳且不能返回地面。差的平方对两端极值更敏感，排序后在最高与最低之间交替跳跃，可使每一步的落差尽量大。

根据题意，跳跃的顺序会影响总消耗的卡路里数。为了最大化卡路里消耗，我们可以采用贪心策略，优先跳跃高度差较大的块。

因此，我们可以先将块的高度进行排序，然后从最高的块开始跳跃，然后跳到最低的块，依此类推，直到所有块都被跳跃过。

具体步骤如下：

1. 对数组 $\textit{heights}$ 进行排序。
1. 初始化变量 $\textit{pre} = 0$，表示上一个块的高度，变量 $\textit{ans} = 0$，表示总消耗的卡路里数。
1. 使用双指针，左指针 $l$ 指向数组的开头，右指针 $r$ 指向数组的结尾。
1. 当 $l < r$ 时，执行以下操作：
    1. 计算从上一个块跳到右指针指向的块的卡路里消耗，并将其加入 $\textit{ans}$。
    1. 计算从右指针指向的块跳到左指针指向的块的卡路里消耗，并将其加入 $\textit{ans}$。
    1. 更新 $\textit{pre}$ 为左指针指向的块的高度。
    1. 将左指针向右移动一位，右指针向左移动一位。
1. 最后，计算从上一个块跳到中间块的卡路里消耗，并将其加入 $\textit{ans}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Cost is the squared height difference, starting from $0$ and never returning to the ground. Squared gaps favor extremes, so after sorting we jump back and forth between the current tallest and shortest unused blocks to keep each drop large.

According to the problem statement, the order of jumps affects the total calories burned. To maximize calorie consumption, we can use a greedy strategy by prioritizing jumps with the largest height differences.

Therefore, we can first sort the block heights, then start jumping from the highest block, then to the lowest block, and so on, until all blocks have been jumped on.

The specific steps are as follows:

1. Sort the array $\textit{heights}$.
1. Initialize the variable $\textit{pre} = 0$ to represent the height of the previous block, and $\textit{ans} = 0$ to represent the total calories burned.
1. Use two pointers: the left pointer $l$ points to the beginning of the array, and the right pointer $r$ points to the end of the array.
1. While $l < r$, do the following:
    1. Calculate the calories burned from the previous block to the block pointed to by the right pointer and add it to $\textit{ans}$.
    1. Calculate the calories burned from the block pointed to by the right pointer to the block pointed to by the left pointer and add it to $\textit{ans}$.
    1. Update $\textit{pre}$ to the height of the block pointed to by the left pointer.
    1. Move the left pointer one step to the right and the right pointer one step to the left.
1. Finally, calculate the calories burned from the previous block to the middle block and add it to $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入高度数组 heights"]) --> A["对 heights 升序排序"]
    A --> B["初始化 pre=0, l=0, r=n-1, ans=0"]
    B --> C{"l 小于 r?"}
    C -->|"是"| D["先跳最高 r 再跳最低 l，累加高度差平方"]
    D --> E["更新 pre = heights[l]，l++, r--"]
    E --> C
    C -->|"否"| F["若 l == r 再跳末块累加 (heights[r] - pre)^2"]
    F --> Z(["返回最大卡路里 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3730 Maximum Calories Burnt from Jumps.js](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/
 */

function maxCaloriesBurnt(heights) {
    heights.sort((a, b)=>a - b);
    let ans = 0;
    let pre = 0;
    let [l, r] = [
        0,
        heights.length - 1
    ];
    while(l < r){
        ans += (heights[r] - pre) ** 2;
        ans += (heights[l] - heights[r]) ** 2;
        pre = heights[l];
        l++;
        r--;
    }
    ans += (heights[r] - pre) ** 2;
    return ans;
}
```

### Go

> 源码：[3730 Maximum Calories Burnt from Jumps.go](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.go)

```go
// @desc see:https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/

func maxCaloriesBurnt(heights []int) (ans int64) {
	sort.Ints(heights)
	pre := 0
	l, r := 0, len(heights)-1
	for l < r {
		ans += int64(heights[r]-pre) * int64(heights[r]-pre)
		ans += int64(heights[l]-heights[r]) * int64(heights[l]-heights[r])
		pre = heights[l]
		l++
		r--
	}
	ans += int64(heights[r]-pre) * int64(heights[r]-pre)
	return
}
```

### Rust

> 源码：[3730 Maximum Calories Burnt from Jumps.rs](./3730%20Maximum%20Calories%20Burnt%20from%20Jumps.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/

impl Solution {
    pub fn max_calories_burnt(mut heights: Vec<i32>) -> i64 {
        if heights.is_empty() {
            return 0;
        }
        heights.sort_unstable();
        let mut ans = 0i64;
        let mut pre = 0i64;
        let mut l = 0usize;
        let mut r = heights.len() - 1;
        while l < r {
            let hr = heights[r] as i64;
            let hl = heights[l] as i64;
            ans += (hr - pre) * (hr - pre);
            ans += (hl - hr) * (hl - hr);
            pre = hl;
            l += 1;
            r -= 1;
        }
        let hr = heights[r] as i64;
        ans += (hr - pre) * (hr - pre);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3730](https://leetcode.cn/problems/maximum-calories-burnt-from-jumps/description/) · [LeetCode #3730](https://leetcode.com/problems/maximum-calories-burnt-from-jumps/description/)。
