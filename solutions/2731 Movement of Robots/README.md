# [2731. 移动机器人 (Movement of Robots)](https://leetcode.cn/problems/movement-of-robots/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`脑筋急转弯`、`数组`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/movement-of-robots/description/) · [LeetCode 英文题面](https://leetcode.com/problems/movement-of-robots/description/) | 源码：[JavaScript](./2731%20Movement%20of%20Robots.js) · [Go](./2731%20Movement%20of%20Robots.go) · [Rust](./2731%20Movement%20of%20Robots.rs)

## 题目描述

<p>有一些机器人分布在一条无限长的数轴上，他们初始坐标用一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;表示。当你给机器人下达命令时，它们以每秒钟一单位的速度开始移动。</p>

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，每个字符按顺序分别表示每个机器人移动的方向。<code>'L'</code>&nbsp;表示机器人往左或者数轴的负方向移动，<code>'R'</code>&nbsp;表示机器人往右或者数轴的正方向移动。</p>

<p>当两个机器人相撞时，它们开始沿着原本相反的方向移动。</p>

<p>请你返回指令重复执行 <code>d</code>&nbsp;秒后，所有机器人之间两两距离之和。由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后返回。</p>

<p><b>注意：</b></p>

<ul>
	<li>对于坐标在&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;的两个机器人，<code>(i,j)</code>&nbsp;和&nbsp;<code>(j,i)</code>&nbsp;视为相同的坐标对。也就是说，机器人视为无差别的。</li>
	<li>当机器人相撞时，它们 <strong>立即改变</strong>&nbsp;它们的前进方向，这个过程不消耗任何时间。</li>
	<li>
	<p>当两个机器人在同一时刻占据相同的位置时，就会相撞。</p>
    <ul>
    	<li>
    	<p>例如，如果一个机器人位于位置 0 并往右移动，另一个机器人位于位置 2 并往左移动，下一秒，它们都将占据位置 1，并改变方向。再下一秒钟后，第一个机器人位于位置 0 并往左移动，而另一个机器人位于位置 2 并往右移动。</p>
    	</li>
    	<li>
    	<p>例如，如果一个机器人位于位置 0 并往右移动，另一个机器人位于位置 1 并往左移动，下一秒，第一个机器人位于位置 0 并往左行驶，而另一个机器人位于位置 1 并往右移动。</p>
    	</li>
    </ul>
    </li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [-2,0,2], s = "RLL", d = 3
<b>输出：</b>8
<b>解释：</b>
1 秒后，机器人的位置为 [-1,-1,1] 。现在下标为 0 的机器人开始往左移动，下标为 1 的机器人开始往右移动。
2 秒后，机器人的位置为 [-2,0,0] 。现在下标为 1 的机器人开始往左移动，下标为 2 的机器人开始往右移动。
3 秒后，机器人的位置为 [-3,-1,1] 。
下标为 0 和 1 的机器人之间距离为 abs(-3 - (-1)) = 2 。
下标为 0 和 2 的机器人之间的距离为 abs(-3 - 1) = 4 。
下标为 1 和 2 的机器人之间的距离为 abs(-1 - 1) = 2 。
所有机器人对之间的总距离为 2 + 4 + 2 = 8 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,0], s = "RL", d = 2
<b>输出：</b>5
<b>解释：</b>
1 秒后，机器人的位置为 [2,-1] 。
2 秒后，机器人的位置为 [3,-2] 。
两个机器人的距离为 abs(-2 - 3) = 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-2 * 10<sup>9</sup>&nbsp;&lt;= nums[i] &lt;= 2 * 10<sup>9</sup></code></li>
	<li><code>0 &lt;= d &lt;= 10<sup>9</sup></code></li>
	<li><code>nums.length == s.length&nbsp;</code></li>
	<li><code>s</code>&nbsp;只包含&nbsp;<code>'L'</code> 和 <code>'R'</code>&nbsp;。</li>
	<li><code>nums[i]</code>&nbsp;互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯 + 排序

> **思考**
>
> 机器人沿直线移动，相撞后立刻换向，求 $d$ 秒后两两距离之和。模拟每秒碰撞在坐标范围很大时无法进行。
>
> 换向后的轨迹与对穿而不转向相同，故可各自沿原方向走出 $d$ 再排序。有序坐标上，第 $i$ 个点对答案的贡献是 $i\cdot x_i$ 减去其左侧坐标和，一次扫描累加后取模。

两个机器人相撞后，它们会立即改变方向，实际上相当于两个机器人继续往原来的方向移动。因此，我们遍历数组 $\textit{nums}$，按照字符串 $s$ 的指令，将每个机器人的位置加上或减去 $d$，然后对数组 $\textit{nums}$ 进行排序。

接下来，我们从小到大枚举每个机器人的位置，计算出当前机器人与前面所有机器人的距离之和，即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是机器人的数目。

## Solution Explanation (English)

### Solution 1: Quick thinking + Sorting

> **Thinking**
>
> Robots move on a line and reverse on collision; we want the sum of pairwise distances after $d$ seconds. Simulating collisions second by second is impossible on a large coordinate range.
>
> Reversing is equivalent to passing through, so each robot walks $d$ in its original direction. After sorting, the $i$-th position contributes $i\cdot x_i$ minus the prefix sum of earlier positions. One scan accumulates the sum modulo the given modulus.

After two robots collide, they will immediately change direction, which is equivalent to the two robots continuing to move in their original direction. Therefore, we traverse the array $\textit{nums}$, and according to the instructions in the string $s$, we add or subtract $d$ from the position of each robot, and then sort the array $\textit{nums}$.

Next, we enumerate the position of each robot from small to large, and calculate the sum of the distances between the current robot and all robots in front, which is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of robots.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, s 与 d"]) --> A["按指令将各位置加减 d（碰撞等价对穿）"]
    A --> B["对更新后的坐标升序排序"]
    B --> C["初始化 ans = 0, 前缀和 sum = 0"]
    C --> D["遍历 x = nums[i]：累加 i × x - sum 并取模"]
    D --> E["更新 sum += x"]
    E --> F{"是否遍历完所有机器人?"}
    F -->|"否"| D
    F -->|"是"| Z(["返回总距离和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2731 Movement of Robots.js](./2731%20Movement%20of%20Robots.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/movement-of-robots/description/
 */

/**
 * @param {number[]} nums
 * @param {string} s
 * @param {number} d
 * @return {number}
 */
function sumDistance(nums, s, d) {
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        nums[i] += s[i] === 'L' ? -d : d;
    }
    nums.sort((a, b)=>a - b);
    let ans = 0;
    let sum = 0;
    const mod = 1e9 + 7;
    for(let i = 0; i < n; ++i){
        ans = (ans + i * nums[i] - sum) % mod;
        sum += nums[i];
    }
    return ans;
}
```

### Go

> 源码：[2731 Movement of Robots.go](./2731%20Movement%20of%20Robots.go)

```go
// @desc see:https://leetcode.com/problems/movement-of-robots/description/

func sumDistance(nums []int, s string, d int) (ans int) {
	for i, c := range s {
		if c == 'R' {
			nums[i] += d
		} else {
			nums[i] -= d
		}
	}
	sort.Ints(nums)
	sum := 0
	const mod int = 1e9 + 7
	for i, x := range nums {
		ans = (ans + i*x - sum) % mod
		sum += x
	}
	return
}
```

### Rust

> 源码：[2731 Movement of Robots.rs](./2731%20Movement%20of%20Robots.rs)

```rust
// @desc see:https://leetcode.com/problems/movement-of-robots/description/

impl Solution {
    pub fn sum_distance(nums: Vec<i32>, s: String, d: i32) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let mut nums = nums.into_iter().map(i64::from).collect::<Box<_>>();

        nums.iter_mut()
            .zip(s.into_bytes())
            .for_each(|(num, distance)| *num += if distance == b'L' { -i64::from(d) } else { i64::from(d) });

        nums.sort_unstable();

        let mut prev = 0;
        let mut result = 0_u64;
        let mut prev_sum = 0;

        (0..).zip(&nums).for_each(|(count, &num)| {
            prev_sum = (prev_sum + (num - prev).cast_unsigned() * count) % MODULUS;
            prev = num;
            result += prev_sum;
            result = result.checked_sub(MODULUS).unwrap_or(result);
        });

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2731](https://leetcode.cn/problems/movement-of-robots/description/) · [LeetCode #2731](https://leetcode.com/problems/movement-of-robots/description/)。
