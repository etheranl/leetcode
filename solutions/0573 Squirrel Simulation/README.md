# [573. 松鼠模拟 (Squirrel Simulation) 🔒](https://leetcode.cn/problems/squirrel-simulation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/squirrel-simulation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/squirrel-simulation/description/) | 源码：[JavaScript](./573%20Squirrel%20Simulation.js) · [Go](./573%20Squirrel%20Simulation.go) · [Rust](./573%20Squirrel%20Simulation.rs)

## 题目描述

<p>给你两个整数 <code>height</code> 和 <code>width</code> ，代表一个大小为 <code>height x width</code> 的花园。你还得到了以下信息：</p>

<ul>
	<li>一个数组 <code>tree</code> ，其中 <code>tree = [tree<sub>r</sub>, tree<sub>c</sub>]</code> 是花园中树的位置，</li>
	<li>一个数组 <code>squirrel</code> ，其中 <code>squirrel = [squirrel<sub>r</sub>, squirrel<sub>c</sub>]</code> 是花园中松鼠的位置，</li>
	<li>一个数组 <code>nuts</code> ，其中 <code>nuts[i] = [nut<sub>i<sub>r</sub></sub>, nut<sub>i<sub>c</sub></sub>]</code> 是花园中第 <code>i<sup>th</sup></code> 个坚果的位置。</li>
</ul>

<p>松鼠一次最多只能携带一个坚果，并且能够向上、下、左、右四个方向移动到相邻的单元格。</p>

<p>返回松鼠收集所有坚果并逐一放在树下的 <strong>最小距离</strong> 。</p>

<p><strong>距离</strong> 是指移动的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/squirrel1-grid.jpg" style="width: 573px; height: 413px;" />
<pre>
<strong>输入：</strong>height = 5, width = 7, tree = [2,2], squirrel = [4,4], nuts = [[3,0], [2,5]]
<strong>输出：</strong>12
<strong>解释：</strong>为实现最小的距离，松鼠应该先摘 [2, 5] 位置的坚果。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/squirrel2-grid.jpg" style="width: 253px; height: 93px;" />
<pre>
<strong>输入：</strong>height = 1, width = 3, tree = [0,1], squirrel = [0,0], nuts = [[0,2]]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= height, width &lt;= 100</code></li>
	<li><code>tree.length == 2</code></li>
	<li><code>squirrel.length == 2</code></li>
	<li><code>1 &lt;= nuts.length &lt;= 5000</code></li>
	<li><code>nuts[i].length == 2</code></li>
	<li><code>0 &lt;= tree<sub>r</sub>, squirrel<sub>r</sub>, nut<sub>i<sub>r</sub></sub> &lt;= height</code></li>
	<li><code>0 &lt;= tree<sub>c</sub>, squirrel<sub>c</sub>, nut<sub>i<sub>c</sub></sub> &lt;= width</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 松鼠先衔一颗坚果上树，之后每颗坚果都是树往返。若枚举第一颗坚果再模拟全部路径，只是在重复加同一组往返。
>
> 全部坚果到树的往返之和为 $s$。若第一颗是 $(r,c)$，则少走一次该坚果到树的距离 $a$，多走松鼠到该坚果的距离 $b$，总长 $s-a+b$。枚举第一颗取最小即可。

我们观察松鼠的移动路径，可以发现，松鼠会首先移动到某个坚果的位置，然后移动到树的位置。接下来，松鼠的移动路径之和等于“其余坚果到树的位置之和”再乘以 $2$。

因此，我们只需要选出一个坚果，作为松鼠的第一个目标，使得其到树的位置之和最小，即可得到最小路径。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为坚果的数量。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> The squirrel carries one nut to the tree first; every other nut is a tree round-trip. Simulating the full path for each first nut repeats the same trips.
>
> Let $s$ be twice the sum of nut-to-tree distances. Starting with nut $(r,c)$ replaces that nut's tree leg $a$ by the squirrel-to-nut leg $b$, for $s-a+b$. Minimize over the first nut.

Observing the squirrel's movement path, we can see that the squirrel will first move to the position of a nut, then move to the position of the tree. After that, the total movement path of the squirrel is equal to "the sum of the distances from the remaining nuts to the tree" multiplied by $2$.

Therefore, we only need to select a nut as the squirrel's first target, such that the sum of its distance to the tree is minimized, to obtain the shortest path.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of nuts.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 tree, 松鼠 squirrel, 坚果集 nuts"]) --> A["累加所有坚果到树的往返距离总和 s"]
    A --> B["初始化 ans = +∞, 遍历每颗坚果作首颗目标"]
    B --> C["算坚果到树距离 a 与松鼠到坚果距离 b"]
    C --> D["ans = min(ans, s - a + b)"]
    D --> B
    B --> Z(["返回最小移动步数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[573 Squirrel Simulation.js](./573%20Squirrel%20Simulation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/squirrel-simulation/description/
 */

function minDistance(height, width, tree, squirrel, nuts) {
    const [tr, tc] = tree;
    const [sr, sc] = squirrel;
    const s = nuts.reduce((acc, [r, c])=>acc + (Math.abs(tr - r) + Math.abs(tc - c)) * 2, 0);
    let ans = Infinity;
    for (const [r, c] of nuts){
        const a = Math.abs(tr - r) + Math.abs(tc - c);
        const b = Math.abs(sr - r) + Math.abs(sc - c);
        ans = Math.min(ans, s - a + b);
    }
    return ans;
}
```

### Go

> 源码：[573 Squirrel Simulation.go](./573%20Squirrel%20Simulation.go)

```go
// @desc see:https://leetcode.com/problems/squirrel-simulation/description/

func minDistance(height int, width int, tree []int, squirrel []int, nuts [][]int) int {
	tr, tc := tree[0], tree[1]
	sr, sc := squirrel[0], squirrel[1]
	s := 0
	for _, e := range nuts {
		s += abs(e[0]-tr) + abs(e[1]-tc)
	}
	s <<= 1
	ans := math.MaxInt32
	for _, e := range nuts {
		a := abs(e[0]-tr) + abs(e[1]-tc)
		b := abs(e[0]-sr) + abs(e[1]-sc)
		ans = min(ans, s-a+b)
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[573 Squirrel Simulation.rs](./573%20Squirrel%20Simulation.rs)

```rust
// @desc see:https://leetcode.com/problems/squirrel-simulation/description/

impl Solution {
    pub fn min_distance(
        height: i32,
        width: i32,
        tree: Vec<i32>,
        squirrel: Vec<i32>,
        nuts: Vec<Vec<i32>>,
    ) -> i32 {
        let (tr, tc) = (tree[0], tree[1]);
        let (sr, sc) = (squirrel[0], squirrel[1]);
        let s: i32 = nuts
            .iter()
            .map(|nut| (nut[0] - tr).abs() + (nut[1] - tc).abs())
            .sum::<i32>()
            * 2;

        let mut ans = i32::MAX;
        for nut in &nuts {
            let a = (nut[0] - tr).abs() + (nut[1] - tc).abs();
            let b = (nut[0] - sr).abs() + (nut[1] - sc).abs();
            ans = ans.min(s - a + b);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #573](https://leetcode.cn/problems/squirrel-simulation/description/) · [LeetCode #573](https://leetcode.com/problems/squirrel-simulation/description/)。
