# [945. 使数组唯一的最小增量 (Minimum Increment to Make Array Unique)](https://leetcode.cn/problems/minimum-increment-to-make-array-unique/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-increment-to-make-array-unique/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/) | 源码：[JavaScript](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.js) · [Go](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.go) · [Rust](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。每次 move 操作将会选择任意一个满足 <code>0 &lt;= i &lt; nums.length</code> 的下标 <code>i</code>，并将&nbsp;<code>nums[i]</code> 递增&nbsp;<code>1</code>。</p>

<p>返回使 <code>nums</code> 中的每个值都变成唯一的所需要的最少操作次数。</p>

<p>生成的测试用例保证答案在 32 位整数范围内。</p>

<div class="original__bRMd">
<div>
<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2]
<strong>输出：</strong>1
<strong>解释：</strong>经过一次 <em>move</em> 操作，数组将变为 [1, 2, 3]。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1,2,1,7]
<strong>输出：</strong>6
<strong>解释：</strong>经过 6 次 <em>move</em> 操作，数组将变为 [3, 4, 1, 2, 5, 7]。
可以看出 5 次或 5 次以下的 <em>move</em> 操作是不能让数组的每个值唯一的。</pre>
</div>
</div>

<p>&nbsp;</p>
<strong>提示：</strong>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 每次只能把某个数加一，使最终互不相同，求最少次数。排序后应让每个数不小于“当前已占用的下一个空位” $y$。令 $y\leftarrow\max(y+1,x)$，增量 $y-x$ 累加即为代价。

我们首先对数组 $\textit{nums}$ 进行排序，用一个变量 $y$ 记录当前的最大值，初始时 $y = -1$。

然后遍历数组 $\textit{nums}$，对于每个元素 $x$，我们将 $y$ 更新为 $\max(y + 1, x)$，并将操作次数 $y - x$ 累加到结果中。

遍历完成后，返回结果即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Each move increments one element; we want all values distinct at minimum cost. After sorting, each $x$ should occupy the next free slot $y$. Set $y\leftarrow\max(y+1,x)$ and add $y-x$.

First, we sort the array $\textit{nums}$, and use a variable $y$ to record the current maximum value, initially $y = -1$.

Then, we iterate through the array $\textit{nums}$. For each element $x$, we update $y$ to $\max(y + 1, x)$, and accumulate the operation count $y - x$ into the result.

After completing the iteration, we return the result.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["将 nums 升序排序, 设占用上界 y = -1"]
    A --> B["遍历元素 x"]
    B --> C["令目标值 y = max(y + 1, x)"]
    C --> D["累加增量 ans += y - x"]
    D --> Z(["遍历结束返回最小增量 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[945 Minimum Increment to Make Array Unique.js](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minIncrementForUnique(nums) {
    nums.sort((a, b)=>a - b);
    let [ans, y] = [
        0,
        -1
    ];
    for (const x of nums){
        y = Math.max(y + 1, x);
        ans += y - x;
    }
    return ans;
}
```

### Go

> 源码：[945 Minimum Increment to Make Array Unique.go](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.go)

```go
// @desc see:https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/

func minIncrementForUnique(nums []int) (ans int) {
	sort.Ints(nums)
	y := -1
	for _, x := range nums {
		y = max(y+1, x)
		ans += y - x
	}
	return
}
```

### Rust

> 源码：[945 Minimum Increment to Make Array Unique.rs](./945%20Minimum%20Increment%20to%20Make%20Array%20Unique.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/

impl Solution {
    pub fn min_increment_for_unique(nums: Vec<i32>) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let mut result = 0;
        let mut prev = -1;

        for num in nums {
            if num <= prev {
                prev += 1;
                result += prev - num;
            } else {
                prev = num;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #945](https://leetcode.cn/problems/minimum-increment-to-make-array-unique/description/) · [LeetCode #945](https://leetcode.com/problems/minimum-increment-to-make-array-unique/description/)。
