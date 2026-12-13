# [2237. 计算街道上满足所需亮度的位置数量 (Count Positions on Street With Required Brightness) 🔒](https://leetcode.cn/problems/count-positions-on-street-with-required-brightness/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-positions-on-street-with-required-brightness/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/) | 源码：[JavaScript](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.js) · [Go](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.go) · [Rust](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。一条完全笔直的街道用一条从 <code>0</code> 到 <code>n - 1</code> 的数轴表示。给你一个二维整数数组 <code>lights</code>，表示街道上的路灯。每个 <code>lights[i] = [position<sub>i</sub>, range<sub>i</sub>]</code>&nbsp;表示在位置 <code>position<sub>i</sub></code> 有一盏路灯，从 <code>[max(0, position<sub>i</sub> - range<sub>i</sub>), min(n - 1, position<sub>i</sub> + range<sub>i</sub>)]</code>&nbsp;(<strong>包含边界</strong>) 开始照亮该区域。</p>

<p>位置 <code>p</code> 的&nbsp;<strong>亮度&nbsp;</strong>定义为点亮位置 <code>p</code> 的路灯的数量。给定一个大小为 <code>n</code> 的整数数组 <code>requirement</code>，数组的&nbsp;<strong>下标从 0 开始</strong>，其中 <code>requirement[i]</code> 是街道上第 <code>i</code> 个位置的最小&nbsp;<strong>亮度</strong>。</p>

<p>返回<em>街道上 <code>0</code> 到 <code>n - 1</code> 之间&nbsp;<strong>亮度至少满足</strong>&nbsp;</em><code>requirement[i]</code><em> 的位置 <code>i</code> 的数量。</em></p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/screenshot-2022-04-11-at-22-24-43-diagramdrawio-diagramsnet.png" style="height: 150px; width: 579px;" />
<pre>
<strong>输入:</strong> n = 5, lights = [[0,1],[2,1],[3,2]], requirement = [0,2,1,4,1]
<strong>输出:</strong> 4
<strong>解释:</strong>
- 第一盏路灯照亮区域范围为 [max(0,0 - 1)， min(n - 1,0 + 1)] =[0,1](含边界)。
- 第二盏路灯的点亮范围为 [max(0,2 - 1)， min(n - 1,2 + 1)] =[1,3](含边界)。
- 第三盏路灯照亮区域范围为 [max(0,3 - 2)， min(n - 1,3 + 2)] =[1,4](含边界)。

- 位置 0 被第一盏路灯覆盖。它被 1 个路灯覆盖，大于 requirement[0]。
- 位置 1 被第一、第二和第三个路灯覆盖。被 3 个路灯覆盖，大于 requirement[1]。
- 位置 2 由第二和第三路灯覆盖。被 2 个路灯覆盖，大于 requirement[2]。
- 位置 3 由第二和第三路灯覆盖。它被 2 个路灯覆盖，比 requirement[3] 少。
- 位置 4 被第三个路灯覆盖。它被 1 盏路灯覆盖，等于 requirement[4]。

位置 0、1、2、4 满足要求，因此返回4。
</pre>

<p><strong class="example">示例&nbsp;2:</strong></p>

<pre>
<strong>输入:</strong> n = 1, lights = [[0,1]], requirement = [2]
<strong>输出:</strong> 0
<strong>解释:</strong>
- 第一盏路灯照亮区域范围为 [max(0,0 - 1)， min(n - 1,0 + 1)] =[0,0](含边界)。
- 位置 0 被第一盏路灯覆盖。它被 1 个路灯覆盖，比 requirement[0] 少。
- 返回0，因为没有位置满足亮度要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= lights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= position<sub>i</sub> &lt; n</code></li>
	<li><code>0 &lt;= range<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>requirement.length == n</code></li>
	<li><code>0 &lt;= requirement[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 每盏灯照亮一段区间，要统计亮度不低于要求的位置数。若对每盏灯遍历其覆盖范围， $n$ 与灯数同阶时可达平方。区间加一是差分数组的典型操作。
>
> 对每盏灯在 $d[\max(0,p-r)]$ 加一、在右端下一格减一，再对 $d$ 做前缀和即得每个位置的亮度，与 $\textit{requirement}$ 逐格比较即可。

对一段连续的区间 $[i, j]$ 同时加上一个值 $v$，可以通过差分数组来实现。

我们定义一个长度为 $n + 1$ 的数组 $d$，接下来对于每个路灯，我们计算出它的左边界 $i = \max(0, p - r)$ 和右边界 $j = \min(n - 1, p + r)$，然后将 $d[i]$ 加上 $1$，将 $d[j + 1]$ 减去 $1$。

然后，我们对 $d$ 进行前缀和运算，对于每个位置 $i$，如果 $d[i]$ 的前缀和大于等于 $\textit{requirement}[i]$，则说明该位置满足要求，将答案加一。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为路灯数量。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Each lamp lights a contiguous range; we count positions whose brightness meets the requirement. Painting every cell of every lamp can be quadratic. Range increment is the difference-array primitive.
>
> Add one at $d[\max(0,p-r)]$ and subtract one just past the right end, prefix-sum $d$, and compare each cell with $\textit{requirement}$.

To add a value $v$ to a continuous interval $[i, j]$ simultaneously, we can use a difference array.

We define an array $d$ of length $n + 1$. For each streetlight, we calculate its left boundary $i = \max(0, p - r)$ and right boundary $j = \min(n - 1, p + r)$, then add $1$ to $d[i]$ and subtract $1$ from $d[j + 1]$.

Next, we perform a prefix sum operation on $d$. For each position $i$, if the prefix sum of $d[i]$ is greater than or equal to $\textit{requirement}[i]$, it means that the position meets the requirement, and we increment the answer by one.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of streetlights.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n、lights 与 requirement"]) --> A["初始化差分数组 d[n+1]"]
    A --> B["遍历路灯 [p, r]，置边界 i = max(0, p-r)、j = min(n-1, p+r)"]
    B --> C["更新差分标记 d[i] 加 1，d[j+1] 减 1"]
    C --> D["从左到右求差分前缀和 s 得各点亮度"]
    D --> E["统计满足 s ≥ requirement[i] 的位置数 ans"]
    E --> Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2237 Count Positions on Street With Required Brightness.js](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/
 */

function meetRequirement(n, lights, requirement) {
    const d = Array(n + 1).fill(0);
    for (const [p, r] of lights){
        const [i, j] = [
            Math.max(0, p - r),
            Math.min(n - 1, p + r)
        ];
        ++d[i];
        --d[j + 1];
    }
    let [ans, s] = [
        0,
        0
    ];
    for(let i = 0; i < n; ++i){
        s += d[i];
        if (s >= requirement[i]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2237 Count Positions on Street With Required Brightness.go](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.go)

```go
// @desc see:https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/

func meetRequirement(n int, lights [][]int, requirement []int) (ans int) {
	d := make([]int, n+1)
	for _, e := range lights {
		i, j := max(0, e[0]-e[1]), min(n-1, e[0]+e[1])
		d[i]++
		d[j+1]--
	}
	s := 0
	for i, r := range requirement {
		s += d[i]
		if s >= r {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2237 Count Positions on Street With Required Brightness.rs](./2237%20Count%20Positions%20on%20Street%20With%20Required%20Brightness.rs)

```rust
// @desc see:https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/

impl Solution {
    pub fn meet_requirement(n: i32, lights: Vec<Vec<i32>>, requirement: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut d = vec![0i32; n + 1];
        for e in &lights {
            let i = (e[0] - e[1]).max(0) as usize;
            let j = (e[0] + e[1]).min(n as i32 - 1) as usize;
            d[i] += 1;
            d[j + 1] -= 1;
        }
        let mut s = 0;
        let mut ans = 0;
        for (i, r) in requirement.into_iter().enumerate() {
            s += d[i];
            if s >= r {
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
- 题目来源：[力扣中文 #2237](https://leetcode.cn/problems/count-positions-on-street-with-required-brightness/description/) · [LeetCode #2237](https://leetcode.com/problems/count-positions-on-street-with-required-brightness/description/)。
