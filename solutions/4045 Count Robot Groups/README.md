# [4045. 统计机器人组数 (Count Robot Groups)](https://leetcode.cn/problems/count-robot-groups/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/count-robot-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-robot-groups/description/) | 源码：[JavaScript](./4045%20Count%20Robot%20Groups.js) · [Go](./4045%20Count%20Robot%20Groups.go) · [Rust](./4045%20Count%20Robot%20Groups.rs)

## 题目描述

<p>给你一个&nbsp;<strong>严格递增&nbsp;</strong>的整数数组 <code>position</code>，其中 <code>position[i]</code> 是第 <code>i</code> 个机器人（下标从 0 开始）在时间 <code>t = 0</code> 时的初始位置。</p>

<p>另给你一个整数数组 <code>speed</code>，其中 <code>speed[i]</code> 是第 <code>i</code> 个机器人的恒定速度（单位：单位/秒），以及一个整数 <code>distance</code>。</p>

<p>时间是连续的，以秒为单位。速度为 <code>v</code> 的机器人或机器人组在任意 <code>t</code> 秒的时间间隔内向右移动 <code>v * t</code> 个单位。</p>

<p>每当两个机器人或组之间的距离至多为 <code>distance</code> 时，它们就会合并成一个机器人组。</p>

<p>如果多个机器人或机器人组在同一时间满足合并条件，则所有合并&nbsp;<strong>同时&nbsp;</strong>发生。具体而言，任何相邻位置相差至多为 <code>distance</code> 的相连机器人或组都会合并为一个机器人组。</p>

<p>合并后，生成的机器人组将继承该组中&nbsp;<strong>最右侧机器人&nbsp;</strong>的当前位置和速度。一旦合并，机器人将永不分离。</p>

<p>返回在所有可能的合并发生后剩余的组数。</p>

<p>如果数组中的每个元素都严格大于其前一个元素（如果存在），则该数组是&nbsp;<strong>严格递增&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">position = [1,5,6,20], speed = [4,3,2,3], distance = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/c4drawio.png" style="width: 500px; height: 397px;" /></strong></p>

<ul>
	<li>最初，组为 {R<sub>1</sub>}、{R<sub>2</sub>}、{R<sub>3</sub>} 和 {R<sub>4</sub>}。</li>
	<li>在 <code>t = 0</code> 时，分别位于位置 5 和 6 的机器人 R<sub>2</sub> 和 R<sub>3</sub> 合并，因为它们相距 1 个单位。生成的组以最右侧机器人 R<sub>3</sub> 的位置和速度移动。现在的组为 {R<sub>1</sub>}、{R<sub>2</sub>, R<sub>3</sub>} 和 {R<sub>​4</sub>}。</li>
	<li>随后在 <code>t = 2</code> 时，机器人 R<sub>1</sub> 追上组 {R<sub>2</sub>, R<sub>3</sub>} 并与其合并。现在的组为 {R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub>} 和 {R<sub>​4</sub>}。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">position = [1,5,9], speed = [3,2,2], distance = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/c5.png" style="width: 500px; height: 310px;" /></strong></p>

<ul>
	<li>最初，组为 {R<sub>1</sub>}、{R<sub>2</sub>} 和 {R<sub>3</sub>}。</li>
	<li>在 <code>t = 2</code> 时，机器人 R<sub>1</sub> 追上机器人 R<sub>2</sub> 并与其合并。生成的组以最右侧机器人 R<sub>2</sub> 的位置和速度移动。现在的组为 {R<sub>1</sub>, R<sub>2</sub>} 和 {R<sub>3</sub>}。</li>
</ul>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">position = [9], speed = [8], distance = 5</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>最初只有一个组。因此，答案是 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= position.length == speed.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= position[i], speed[i], distance &lt;= 10<sup>9</sup></code></li>
	<li><code>position</code> 严格递增。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 机器人向右匀速，间距不超过 $\textit{distance}$ 就合并，合并后继承最右侧成员的位置与速度。 $n=10^5$，不能按连续时间模拟每一次相遇。
>
> 一组能否并入右侧组，取决于相对速度以及初始间距能否在有限时间内缩到 $\textit{distance}$ 以内。从右向左扫描，维护当前组代表（最右机器人的位置与速度）：左侧若能赶上则并入，否则形成新组。
>
> 这与车队问题同一结构，线性一遍即可得到最终组数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Robots move right at constant speed and merge when they are at most $\textit{distance}$ apart; the new group inherits the rightmost member's position and speed. For $n=10^5$ we cannot simulate every meeting in continuous time.
>
> Whether a group catches the one on its right depends on relative speed and on whether the gap can shrink to $\textit{distance}$. A right-to-left scan keeps the current group's representative (the rightmost robot): a left robot joins if it can catch up, otherwise it starts a new group.
>
> The structure is the same as the car-fleet problem, and one linear pass yields the final number of groups.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 position, speed 与 distance"]) --> A["从最右机器人开始逆序向左遍历, 维护组最小速度"]
    A --> B{"当前位置与右邻间距 ≤ distance?"}
    B -->|"是"| C{"当前速度能否在追及中并入右侧组?"}
    C -->|"是"| D["并入右侧机器人组, 组数不变"]
    C -->|"否"| E["无法追上则新开一组 result 加 1 并更新代表"]
    B -->|"否"| E
    D --> Z(["遍历结束返回总组数 result"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4045 Count Robot Groups.js](./4045%20Count%20Robot%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-robot-groups/description/
 */

/**
 * @param {number[]} position
 * @param {number[]} speed
 * @param {number} distance
 * @return {number}
 */
var countGroups = function(position, speed, distance) {
    const n = position.length;
    let result = 0;
    let minSpeed = Infinity;
    for (let i = n - 1; i >= 0; i--) {
        if ((i + 1 < n && position[i + 1] - position[i] <= distance) || speed[i] > minSpeed) {
            continue;
        }
        minSpeed = speed[i];
        result++;
    }
    return result;
};
```

### Go

> 源码：[4045 Count Robot Groups.go](./4045%20Count%20Robot%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/count-robot-groups/description/

func countGroups1(position, speed []int, distance int) int {
	st := speed[:0] // 原地栈
	for i, p := range position {
		// 找到这一组的最右侧机器人
		if i == len(position)-1 || position[i+1]-p > distance {
			v := speed[i]
			for len(st) > 0 && st[len(st)-1] > v {
				st = st[:len(st)-1] // 栈顶机器人速度更快，一段时间后与机器人 i 合并
			}
			st = append(st, v)
		}
	}
	return len(st)
}

func countGroups(position, speed []int, distance int) int {
	n := len(speed)
	mn := speed[n-1]
	ans := 1
	for i := n - 2; i >= 0; i-- {
		if speed[i] <= mn && position[i+1]-position[i] > distance {
			mn = speed[i]
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4045 Count Robot Groups.rs](./4045%20Count%20Robot%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/count-robot-groups/description/

impl Solution {
    pub fn count_groups(position: Vec<i32>, speed: Vec<i32>, distance: i32) -> i32 {
        let n = speed.len();
        let mut mn = speed[n - 1];
        let mut ans = 1;
        for i in (0..n - 1).rev() {
            if speed[i] <= mn && position[i + 1] - position[i] > distance {
                mn = speed[i];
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
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4045](https://leetcode.cn/problems/count-robot-groups/description/) · [LeetCode #4045](https://leetcode.com/problems/count-robot-groups/description/)。
