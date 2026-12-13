# [789. 逃脱阻碍者 (Escape The Ghosts)](https://leetcode.cn/problems/escape-the-ghosts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/escape-the-ghosts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/escape-the-ghosts/description/) | 源码：[JavaScript](./789%20Escape%20The%20Ghosts.js) · [Go](./789%20Escape%20The%20Ghosts.go) · [Rust](./789%20Escape%20The%20Ghosts.rs)

## 题目描述

<p>你在进行一个简化版的吃豆人游戏。你从 <code>[0, 0]</code> 点开始出发，你的目的地是&nbsp;<code>target = [x<sub>target</sub>, y<sub>target</sub>]</code> 。地图上有一些阻碍者，以数组 <code>ghosts</code> 给出，第 <code>i</code> 个阻碍者从&nbsp;<code>ghosts[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;出发。所有输入均为 <strong>整数坐标</strong> 。</p>

<p>每一回合，你和阻碍者们可以同时向东，西，南，北四个方向移动，每次可以移动到距离原位置 <strong>1 个单位</strong> 的新位置。当然，也可以选择 <strong>不动</strong> 。所有动作 <strong>同时</strong> 发生。</p>

<p>如果你可以在任何阻碍者抓住你 <strong>之前</strong> 到达目的地（阻碍者可以采取任意行动方式），则被视为逃脱成功。如果你和阻碍者 <strong>同时</strong> 到达了一个位置（包括目的地）&nbsp;<strong>都不算</strong>&nbsp;是逃脱成功。</p>

<p>如果不管阻碍者怎么移动都可以成功逃脱时，输出 <code>true</code> ；否则，输出 <code>false</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>ghosts = [[1,0],[0,3]], target = [0,1]
<strong>输出：</strong>true
<strong>解释：</strong>你可以直接一步到达目的地 (0,1) ，在 (1, 0) 或者 (0, 3) 位置的阻碍者都不可能抓住你。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>ghosts = [[1,0]], target = [2,0]
<strong>输出：</strong>false
<strong>解释：</strong>你需要走到位于 (2, 0) 的目的地，但是在 (1, 0) 的阻碍者位于你和目的地之间。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>ghosts = [[2,0]], target = [1,0]
<strong>输出：</strong>false
<strong>解释：</strong>阻碍者可以和你同时达到目的地。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ghosts.length &lt;= 100</code></li>
	<li><code>ghosts[i].length == 2</code></li>
	<li><code>-10<sup>4</sup> &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>4</sup></code></li>
	<li>同一位置可能有 <strong>多个阻碍者</strong> 。</li>
	<li><code>target.length == 2</code></li>
	<li><code>-10<sup>4</sup> &lt;= x<sub>target</sub>, y<sub>target</sub> &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：曼哈顿距离

> **思考**
>
> 你与鬼魂同时移动，问能否先到终点且不被抓。若某鬼到终点的曼哈顿距离不大于你的，它可以在终点或途中拦截。
>
> 因此只需你到终点的距离严格小于每一个鬼到终点的距离。你从原点出发。

对于任意一个阻碍者，如果它到目的地的曼哈顿距离小于等于你到目的地的曼哈顿距离，那么它就可以在你到达目的地之前抓住你。因此，我们只需要判断所有阻碍者到目的地的曼哈顿距离是否都大于你到目的地的曼哈顿距离即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为阻碍者的数量。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> You and the ghosts move at once. A ghost whose Manhattan distance to the target is at most yours can intercept.
>
> You escape iff every ghost is strictly farther from the target than you are (from the origin).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 ghosts 与目标 target"]) --> A["计算起点 (0,0) 到 target 的曼哈顿距离 d0"]
    A --> B["遍历每个阻碍者坐标 (x, y)"]
    B --> C{"|tx - x| + |ty - y| ≤ d0?"}
    C -->|"是"| Z1(["可提前拦截，返回 false"])
    C -->|"否"| D{"所有阻碍者均检查完毕?"}
    D -->|"否"| B
    D -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[789 Escape The Ghosts.js](./789%20Escape%20The%20Ghosts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/escape-the-ghosts/description/
 */

/**
 * @param {number[][]} ghosts
 * @param {number[]} target
 * @return {boolean}
 */
function escapeGhosts(ghosts, target) {
    const [tx, ty] = target;
    for (const [x, y] of ghosts){
        if (Math.abs(tx - x) + Math.abs(ty - y) <= Math.abs(tx) + Math.abs(ty)) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[789 Escape The Ghosts.go](./789%20Escape%20The%20Ghosts.go)

```go
// @desc see:https://leetcode.com/problems/escape-the-ghosts/description/

func escapeGhosts(ghosts [][]int, target []int) bool {
	tx, ty := target[0], target[1]
	for _, g := range ghosts {
		x, y := g[0], g[1]
		if abs(tx-x)+abs(ty-y) <= abs(tx)+abs(ty) {
			return false
		}
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[789 Escape The Ghosts.rs](./789%20Escape%20The%20Ghosts.rs)

```rust
// @desc see:https://leetcode.com/problems/escape-the-ghosts/description/

impl Solution {
    pub fn escape_ghosts(ghosts: Vec<Vec<i32>>, target: Vec<i32>) -> bool {
        let [target_x, target_y] = target.as_slice().try_into().unwrap();
        let my_distance = target_x.abs() + target_y.abs();

        ghosts.iter().all(|ghost| {
            let [ghost_x, ghost_y] = ghost.as_slice().try_into().unwrap();
            let ghost_distance = (target_x - ghost_x).abs() + (target_y - ghost_y).abs();

            ghost_distance > my_distance
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #789](https://leetcode.cn/problems/escape-the-ghosts/description/) · [LeetCode #789](https://leetcode.com/problems/escape-the-ghosts/description/)。
