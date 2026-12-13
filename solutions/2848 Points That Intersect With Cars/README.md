# [2848. 与车相交的点 (Points That Intersect With Cars)](https://leetcode.cn/problems/points-that-intersect-with-cars/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/points-that-intersect-with-cars/description/) · [LeetCode 英文题面](https://leetcode.com/problems/points-that-intersect-with-cars/description/) | 源码：[JavaScript](./2848%20Points%20That%20Intersect%20With%20Cars.js) · [Go](./2848%20Points%20That%20Intersect%20With%20Cars.go) · [Rust](./2848%20Points%20That%20Intersect%20With%20Cars.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>nums</code> 表示汽车停放在数轴上的坐标。对于任意下标 <code>i</code>，<code>nums[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> ，其中 <code>start<sub>i</sub></code> 是第 <code>i</code> 辆车的起点，<code>end<sub>i</sub></code> 是第 <code>i</code> 辆车的终点。</p>

<p>返回数轴上被车 <strong>任意部分</strong> 覆盖的整数点的数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [[3,6],[1,5],[4,7]]
<strong>输出：</strong>7
<strong>解释：</strong>从 1 到 7 的所有点都至少与一辆车相交，因此答案为 7 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [[1,3],[5,8]]
<strong>输出：</strong>7
<strong>解释：</strong>1、2、3、5、6、7、8 共计 7 个点满足至少与一辆车相交，因此答案为 7 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>nums[i].length == 2</code></li>
	<li><code><font face="monospace">1 &lt;= start<sub>i</sub>&nbsp;&lt;= end<sub>i</sub>&nbsp;&lt;= 100</font></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 坐标范围不超过 $100$，覆盖点数可用差分数组统计：区间左端加一、右端后一位减一，前缀和为正的位置即被至少一辆车覆盖。

根据题目描述，我们需要给每个区间 $[\textit{start}_i, \textit{end}_i]$ 增加一个车辆，我们可以使用差分数组来实现。

我们定义一个长度为 $102$ 的数组 $d$，对于每个区间 $[\textit{start}_i, \textit{end}_i]$，我们将 $d[\textit{start}_i]$ 加 $1$，将 $d[\textit{end}_i + 1]$ 减 $1$。

最后，我们对 $d$ 进行前缀和运算，统计前缀和大于 $0$ 的个数即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(m)$。其中 $n$ 是给定数组的长度，而 $m$ 是数组中的最大值，本题中 $m \leq 102$。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Coordinates are at most $100$, so a difference array works: increment the start, decrement one past the end, and count positions whose prefix sum is positive.

According to the problem description, we need to add one vehicle to each interval $[\textit{start}_i, \textit{end}_i]$. We can use a difference array to achieve this.

We define an array $d$ of length 102. For each interval $[\textit{start}_i, \textit{end}_i]$, we increment $d[\textit{start}_i]$ by 1 and decrement $d[\textit{end}_i + 1]$ by 1.

Finally, we perform a prefix sum operation on $d$ and count the number of elements in the prefix sum that are greater than 0.

The time complexity is $O(n + m)$, and the space complexity is $O(m)$, where $n$ is the length of the given array, and $m$ is the maximum value in the array. In this problem, $m \leq 102$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间列表 nums"]) --> A["初始化长度为 102 的差分数组 d"]
    A --> B["遍历每个区间 [start, end]"]
    B --> C["执行 d[start] 加 1，d[end + 1] 减 1"]
    C --> B
    B -->|"遍历结束"| D["从左到右累加差分前缀和 s"]
    D --> E["统计满足 s 大于 0 的位置总数 ans"]
    E --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2848 Points That Intersect With Cars.js](./2848%20Points%20That%20Intersect%20With%20Cars.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/points-that-intersect-with-cars/description/
 */

/**
 * @param {number[][]} nums
 * @return {number}
 */
function numberOfPoints(nums) {
    const d = Array(102).fill(0);
    for (const [start, end] of nums){
        ++d[start];
        --d[end + 1];
    }
    let ans = 0;
    let s = 0;
    for (const x of d){
        s += x;
        ans += s > 0 ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[2848 Points That Intersect With Cars.go](./2848%20Points%20That%20Intersect%20With%20Cars.go)

```go
// @desc see:https://leetcode.com/problems/points-that-intersect-with-cars/description/

func numberOfPoints(nums [][]int) (ans int) {
	d := [102]int{}
	for _, e := range nums {
		start, end := e[0], e[1]
		d[start]++
		d[end+1]--
	}
	s := 0
	for _, x := range d {
		s += x
		if s > 0 {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2848 Points That Intersect With Cars.rs](./2848%20Points%20That%20Intersect%20With%20Cars.rs)

```rust
// @desc see:https://leetcode.com/problems/points-that-intersect-with-cars/description/

impl Solution {
    pub fn number_of_points(nums: Vec<Vec<i32>>) -> i32 {
        let mut events = Vec::with_capacity(nums.len());

        for num in nums {
            let [start, end] = num.try_into().ok().unwrap();

            events.extend([(start.cast_unsigned()) << 2, ((end.cast_unsigned() + 1) << 2) + 2]);
        }

        events.sort_unstable();

        let mut result = 0;
        let mut prev_position = 0;
        let mut count = 0;

        for event in events {
            let position = event >> 2;
            let state = event & 0b_11;

            result += u32::from(count != 0) * (position - prev_position);
            prev_position = position;
            count = count + 1 - state;
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2848](https://leetcode.cn/problems/points-that-intersect-with-cars/description/) · [LeetCode #2848](https://leetcode.com/problems/points-that-intersect-with-cars/description/)。
