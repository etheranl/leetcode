# [2211. 统计道路上的碰撞次数 (Count Collisions on a Road)](https://leetcode.cn/problems/count-collisions-on-a-road/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-collisions-on-a-road/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-collisions-on-a-road/description/) | 源码：[JavaScript](./2211%20Count%20Collisions%20on%20a%20Road.js) · [Go](./2211%20Count%20Collisions%20on%20a%20Road.go) · [Rust](./2211%20Count%20Collisions%20on%20a%20Road.rs)

## 题目描述

<p>在一条无限长的公路上有 <code>n</code> 辆汽车正在行驶。汽车按从左到右的顺序按从 <code>0</code> 到 <code>n - 1</code> 编号，每辆车都在一个 <strong>独特的</strong> 位置。</p>

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>directions</code> ，长度为 <code>n</code> 。<code>directions[i]</code> 可以是 <code>'L'</code>、<code>'R'</code> 或 <code>'S'</code> 分别表示第 <code>i</code> 辆车是向 <strong>左</strong> 、向 <strong>右</strong> 或者 <strong>停留</strong> 在当前位置。每辆车移动时 <strong>速度相同</strong> 。</p>

<p>碰撞次数可以按下述方式计算：</p>

<ul>
	<li>当两辆移动方向&nbsp;<strong>相反</strong>&nbsp;的车相撞时，碰撞次数加 <code>2</code> 。</li>
	<li>当一辆移动的车和一辆静止的车相撞时，碰撞次数加 <code>1</code> 。</li>
</ul>

<p>碰撞发生后，涉及的车辆将无法继续移动并停留在碰撞位置。除此之外，汽车不能改变它们的状态或移动方向。</p>

<p>返回在这条道路上发生的 <strong>碰撞总次数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>directions = "RLRSLL"
<strong>输出：</strong>5
<strong>解释：</strong>
将会在道路上发生的碰撞列出如下：
- 车 0 和车 1 会互相碰撞。由于它们按相反方向移动，碰撞数量变为 0 + 2 = 2 。
- 车 2 和车 3 会互相碰撞。由于 3 是静止的，碰撞数量变为 2 + 1 = 3 。
- 车 3 和车 4 会互相碰撞。由于 3 是静止的，碰撞数量变为 3 + 1 = 4 。
- 车 4 和车 5 会互相碰撞。在车 4 和车 3 碰撞之后，车 4 会待在碰撞位置，接着和车 5 碰撞。碰撞数量变为 4 + 1 = 5 。
因此，将会在道路上发生的碰撞总次数是 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>directions = "LLRR"
<strong>输出：</strong>0
<strong>解释：</strong>
不存在会发生碰撞的车辆。因此，将会在道路上发生的碰撞总次数是 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= directions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>directions[i]</code> 的值为 <code>'L'</code>、<code>'R'</code> 或 <code>'S'</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 相向而行记 $2$ 次碰撞，与静止车相撞记 $1$ 次，最终所有会相遇的车都停下。 $n \le 10^5$，不宜逐步模拟每对碰撞。
>
> 前缀中一直向左开的车左边没有障碍，后缀中一直向右开的车右边没有障碍，这两段永远不会撞上。去掉它们之后，中间剩下的每个非静止车最终都会停下来，各贡献 $1$。
>
> 因此先剥去前缀 $\texttt{L}$ 与后缀 $\texttt{R}$，再统计剩余串中非 $\texttt{S}$ 的个数。

根据题意，当两辆移动方向相反的车相撞时，碰撞次数加 $2$，即两辆车被撞停，答案加 $2$；当一辆移动的车和一辆静止的车相撞时，碰撞次数加 $1$，即一辆车被撞停，答案加 $1$。

而显然前缀的 $L$ 和后缀的 $R$ 是不会发生碰撞的，所以我们只需要统计中间不等于 $S$ 的字符个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$ 或 $O(1)$。其中 $n$ 是字符串 $\textit{directions}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Opposite-direction meetings add $2$, a moving car hitting a stopped car adds $1$, and every car that ever meets another ends up still. $n \le 10^5$ makes pairwise simulation unattractive.
>
> A prefix of cars that only go left never hits anything; a suffix of cars that only go right never hits anything. After those two segments are removed, every remaining non-stationary car will stop and contribute $1$.
>
> Strip leading $\texttt{L}$ and trailing $\texttt{R}$, then count characters that are not $\texttt{S}$.

According to the problem description, when two cars moving in opposite directions collide, the collision count increases by $2$, meaning both cars stop, and the answer increases by $2$. When a moving car collides with a stationary car, the collision count increases by $1$, meaning one car stops, and the answer increases by $1$.

Obviously, the prefix $L$ and the suffix $R$ will not collide, so we only need to count the number of characters in the middle that are not $S$.

The time complexity is $O(n)$, and the space complexity is $O(n)$ or $O(1)$, where $n$ is the length of the string $\textit{directions}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方向字符串 directions"]) --> A["设左右指针 l = 0，r = n - 1"]
    A --> B["左指针向右跳过所有连续 'L'"]
    B --> C["右指针向左跳过所有连续 'R'"]
    C --> D["统计区间 [l, r] 内非 'S' 字符数量"]
    D --> Z(["返回总碰撞次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2211 Count Collisions on a Road.js](./2211%20Count%20Collisions%20on%20a%20Road.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-collisions-on-a-road/description/
 */

/**
 * @param {string} directions
 * @return {number}
 */
var countCollisions = function (directions) {
    const n = directions.length;
    let [l, r] = [0, n - 1];
    while (l < n && directions[l] == 'L') {
        ++l;
    }
    while (r >= 0 && directions[r] == 'R') {
        --r;
    }
    let ans = r - l + 1;
    for (let i = l; i <= r; ++i) {
        if (directions[i] === 'S') {
            --ans;
        }
    }
    return ans;
};
```

### Go

> 源码：[2211 Count Collisions on a Road.go](./2211%20Count%20Collisions%20on%20a%20Road.go)

```go
// @desc see:https://leetcode.com/problems/count-collisions-on-a-road/description/

func countCollisions(directions string) int {
	s := strings.TrimRight(strings.TrimLeft(directions, "L"), "R")
	return len(s) - strings.Count(s, "S")
}
```

### Rust

> 源码：[2211 Count Collisions on a Road.rs](./2211%20Count%20Collisions%20on%20a%20Road.rs)

```rust
// @desc see:https://leetcode.com/problems/count-collisions-on-a-road/description/

impl Solution {
    pub fn count_collisions(directions: String) -> i32 {
        let s = directions.trim_start_matches('L').trim_end_matches('R');
        (s.len() as i32) - (s.matches('S').count() as i32)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2211](https://leetcode.cn/problems/count-collisions-on-a-road/description/) · [LeetCode #2211](https://leetcode.com/problems/count-collisions-on-a-road/description/)。
