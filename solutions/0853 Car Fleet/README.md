# [853. 车队 (Car Fleet)](https://leetcode.cn/problems/car-fleet/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/car-fleet/description/) · [LeetCode 英文题面](https://leetcode.com/problems/car-fleet/description/) | 源码：[JavaScript](./853%20Car%20Fleet.js) · [Go](./853%20Car%20Fleet.go) · [Rust](./853%20Car%20Fleet.rs)

## 题目描述

<p>在一条单行道上，有 <code>n</code> 辆车开往同一目的地。目的地是几英里以外的&nbsp;<code>target</code>&nbsp;。</p>

<p>给定两个整数数组&nbsp;<code>position</code>&nbsp;和&nbsp;<code>speed</code>&nbsp;，长度都是 <code>n</code> ，其中&nbsp;<code>position[i]</code>&nbsp;是第 <code>i</code> 辆车的位置，&nbsp;<code>speed[i]</code>&nbsp;是第 <code>i</code> 辆车的速度(单位是英里/小时)。</p>

<p>一辆车永远不会超过前面的另一辆车，但它可以追上去，并以较慢车的速度在另一辆车旁边行驶。</p>

<p><strong>车队 </strong>是指并排行驶的一辆或几辆汽车。车队的速度是车队中 <strong>最慢</strong> 的车的速度。</p>

<p>即便一辆车在&nbsp;<code>target</code> 才赶上了一个车队，它们仍然会被视作是同一个车队。</p>

<p>返回到达目的地的车队数量 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 10（速度为 2）和 8（速度为 4）开始的车会组成一个车队，它们在 12 相遇。车队在&nbsp;<code>target</code>&nbsp;形成。</li>
	<li>从 0（速度为 1）开始的车不会追上其它任何车，所以它自己是一个车队。</li>
	<li>从 5（速度为 1） 和 3（速度为 3）开始的车组成一个车队，在 6 相遇。车队以速度 1 移动直到它到达&nbsp;<code>target</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">target = 10, position = [3], speed = [3]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>
只有一辆车，因此只有一个车队。</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b></span><span class="example-io">target = 100, position = [0,2,4], speed = [4,2,1]</span></p>

<p><span class="example-io"><b>输出：</b></span><span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 0（速度为 4） 和 2（速度为 2）开始的车组成一个车队，在 4&nbsp;相遇。从 4 开始的车（速度为 1）移动到了 5。</li>
	<li>然后，在 4（速度为 2）的车队和在 5（速度为 1）的车成为一个车队，在 6 相遇。车队以速度 1 移动直到它到达&nbsp;<code>target</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == position.length == speed.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt; target &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= position[i] &lt; target</code></li>
	<li><code>position</code>&nbsp;中每个值都 <strong>不同</strong></li>
	<li><code>0 &lt; speed[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 靠近终点的车不能被后方超越，后方若更早到达则会追上并成同一车队。 $n\le 10^5$，模拟超车过程过慢。
>
> 按位置从近到远看到达时间：若当前车用时大于前方车队用时，则自成一队并更新车队时间；否则并入前方。车队数即答案。

我们将车辆按照位置降序排序，这样我们只需要比较相邻两辆车的到达时间即可。

我们初始化一个变量 $\textit{pre}$ 表示上一辆车到达终点的时间，如果当前车辆到达终点的时间大于 $\textit{pre}$，说明当前车辆无法追上前面的车辆，因此需要另外开一个车队，否则当前车辆会与前面的车辆组成一个车队。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是车辆的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A car closer to the target cannot be passed; a faster car behind catches up and joins the same fleet. $n\le 10^5$, so simulating overtakes is slow.
>
> Sort by position from the target backward and look at arrival times. A car slower than the fleet ahead starts a new fleet; otherwise it merges. The number of such leaders is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 target, position, speed"]) --> A["按起始位置从大到小排序车辆下标"]
    A --> B["依次计算当前车到达时间 t = (target - pos) / speed"]
    B --> C{"t 大于前车队时间 pre?"}
    C -->|"是"| D["无法追上，车队数 ans++, 更新 pre = t"]
    C -->|"否"| E["追上并入前方车队"]
    D --> F{"还有下一辆车?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回车队总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[853 Car Fleet.js](./853%20Car%20Fleet.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/car-fleet/description/
 */

/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
function carFleet(target, position, speed) {
    const n = position.length;
    const idx = Array(n).fill(0).map((_, i)=>i).sort((i, j)=>position[j] - position[i]);
    let ans = 0;
    let pre = 0;
    for (const i of idx){
        const t = (target - position[i]) / speed[i];
        if (t > pre) {
            ++ans;
            pre = t;
        }
    }
    return ans;
}
```

### Go

> 源码：[853 Car Fleet.go](./853%20Car%20Fleet.go)

```go
// @desc see:https://leetcode.com/problems/car-fleet/description/

func carFleet(target int, position []int, speed []int) (ans int) {
	n := len(position)
	idx := make([]int, n)
	for i := range idx {
		idx[i] = i
	}
	sort.Slice(idx, func(i, j int) bool { return position[idx[j]] < position[idx[i]] })
	var pre float64
	for _, i := range idx {
		t := float64(target-position[i]) / float64(speed[i])
		if t > pre {
			ans++
			pre = t
		}
	}
	return
}
```

### Rust

> 源码：[853 Car Fleet.rs](./853%20Car%20Fleet.rs)

```rust
// @desc see:https://leetcode.com/problems/car-fleet/description/

use std::cmp::Reverse;

impl Solution {
    pub fn car_fleet(target: i32, position: Vec<i32>, speed: Vec<i32>) -> i32 {
        let target = target.cast_unsigned();

        let mut cars = position
            .into_iter()
            .zip(speed)
            .map(|(p, s)| (p.cast_unsigned(), s.cast_unsigned()))
            .collect::<Vec<_>>();

        cars.sort_unstable_by_key(|&(p, _)| Reverse(p));

        let mut result = 0;
        let mut prev_reach_time = (0, 1);

        for (p, s) in cars {
            let reach_time = (target - p, s);

            if u64::from(reach_time.0) * u64::from(prev_reach_time.1)
                > u64::from(prev_reach_time.0) * u64::from(reach_time.1)
            {
                result += 1;
                prev_reach_time = reach_time;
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
- 题目来源：[力扣中文 #853](https://leetcode.cn/problems/car-fleet/description/) · [LeetCode #853](https://leetcode.com/problems/car-fleet/description/)。
