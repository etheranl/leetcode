# [1921. 消灭怪物的最大数量 (Eliminate Maximum Number of Monsters)](https://leetcode.cn/problems/eliminate-maximum-number-of-monsters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/eliminate-maximum-number-of-monsters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/description/) | 源码：[JavaScript](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.js) · [Go](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.go) · [Rust](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.rs)

## 题目描述

<p>你正在玩一款电子游戏，在游戏中你需要保护城市免受怪物侵袭。给定一个 <strong>下标从 0 开始</strong> 且大小为 <code>n</code> 的整数数组 <code>dist</code> ，其中 <code>dist[i]</code> 是第 <code>i</code> 个怪物与城市的 <strong>初始距离</strong>（单位：千米）。</p>

<p>怪物以 <strong>恒定</strong> 的速度走向城市。每个怪物的速度都以一个长度为 <code>n</code> 的整数数组 <code>speed</code> 表示，其中 <code>speed[i]</code> 是第 <code>i</code> 个怪物的速度（单位：千米/分）。</p>

<p>你有一种武器，一旦充满电，就可以消灭 <strong>一个</strong> 怪物。但是，武器需要 <strong>一分钟</strong> 才能充电。武器在游戏开始时是充满电的状态，怪物从 <strong>第 0 分钟</strong> 时开始移动。</p>

<p>一旦任一怪物到达城市，你就输掉了这场游戏。如果某个怪物 <strong>恰好</strong>&nbsp;在某一分钟开始时到达城市（距离表示为0），这也会被视为<strong> 输掉</strong>&nbsp;游戏，在你可以使用武器之前，游戏就会结束。</p>

<p>返回在你输掉游戏前可以消灭的怪物的 <strong>最大</strong> 数量。如果你可以在所有怪物到达城市前将它们全部消灭，返回&nbsp; <code>n</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dist = [1,3,4], speed = [1,1,1]
<strong>输出：</strong>3
<strong>解释：</strong>
第 0 分钟开始时，怪物的距离是 [1,3,4]，你消灭了第一个怪物。
第 1 分钟开始时，怪物的距离是 [X,2,3]，你消灭了第二个怪物。
第 3 分钟开始时，怪物的距离是 [X,X,2]，你消灭了第三个怪物。
所有 3 个怪物都可以被消灭。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>dist = [1,1,2,3], speed = [1,1,1,1]
<strong>输出：</strong>1
<strong>解释：</strong>
第 0 分钟开始时，怪物的距离是 [1,1,2,3]，你消灭了第一个怪物。
第 1 分钟开始时，怪物的距离是 [X,0,1,2]，所以你输掉了游戏。
你只能消灭 1 个怪物。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>dist = [3,2,4], speed = [5,3,2]
<strong>输出：</strong>1
<strong>解释：</strong>
第 0 分钟开始时，怪物的距离是 [3,2,4]，你消灭了第一个怪物。
第 1 分钟开始时，怪物的距离是 [X,0,2]，你输掉了游戏。 
你只能消灭 1 个怪物。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == dist.length == speed.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= dist[i], speed[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 武器每分钟只能消灭一只，若按到达时间任意穿插，需要比较的顺序很多。每只怪物的最晚击杀时刻由距离与速度唯一确定。
>
> 第 $i$ 分钟开始时已用掉 $i$ 次射击，因此应按最晚可击杀时间升序消灭：若排序后第 $i$ 只的时限小于 $i$，则无法再多杀。
>
> $\lfloor(d-1)/s\rfloor$ 给出「到达前最后一分钟」，排序后扫描即可。

我们用 $\textit{times}$ 数组记录每个怪物最晚可被消灭的时间。对于第 $i$ 个怪物，最晚可被消灭的时间满足：

$$\textit{times}[i] = \left\lfloor \frac{\textit{dist}[i]-1}{\textit{speed}[i]} \right\rfloor$$

接下来，我们对 $\textit{times}$ 数组升序排列。

然后遍历 $\textit{times}$ 数组，对于第 $i$ 个怪物，如果 $\textit{times}[i] \geq i$，说明第 $i$ 个怪物可以被消灭，否则说明第 $i$ 个怪物无法被消灭，直接返回 $i$ 即可。

若所有怪物都可以被消灭，则返回 $n$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> One shot per minute means the order of kills matters. Each monster has a latest feasible kill time determined by distance and speed.
>
> After sorting those deadlines, the $i$-th shot occurs at minute $i$. If the $i$-th deadline is strictly smaller than $i$, that monster (and every later one) cannot be killed.
>
> $\lfloor(d-1)/s\rfloor$ is the last minute before arrival; a linear scan after sorting yields the count.

We use the $\textit{times}$ array to record the latest time each monster can be eliminated. For the $i$-th monster, the latest time it can be eliminated is:

$$\textit{times}[i] = \left\lfloor \frac{\textit{dist}[i]-1}{\textit{speed}[i]} \right\rfloor$$

Next, we sort the $\textit{times}$ array in ascending order.

Then, we traverse the $\textit{times}$ array. For the $i$-th monster, if $\textit{times}[i] \geq i$, it means the $i$-th monster can be eliminated. Otherwise, it means the $i$-th monster cannot be eliminated, and we return $i$ immediately.

If all monsters can be eliminated, we return $n$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入距离 dist 与速度 speed"]) --> A["计算每只怪物最晚击杀分钟 times[i] = ⌊(dist[i]-1)/speed[i]⌋"]
    A --> B["将 times 数组按升序排列"]
    B --> C["从第 i=0 分钟起依次遍历 sorted times"]
    C --> D{"times[i] 小于 i (已到达城市)?"}
    D -->|"是"| E(["返回已消灭数量 i"])
    D -->|"否"| F{"是否遍历完所有怪物?"}
    F -->|"否"| C
    F -->|"是"| Z(["全部消灭，返回 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1921 Eliminate Maximum Number of Monsters.js](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/eliminate-maximum-number-of-monsters/description/
 */

/**
 * @param {number[]} dist
 * @param {number[]} speed
 * @return {number}
 */
var eliminateMaximum = function (dist, speed) {
    const n = dist.length;
    const times = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        times[i] = Math.floor((dist[i] - 1) / speed[i]);
    }
    times.sort((a, b) => a - b);
    for (let i = 0; i < n; ++i) {
        if (times[i] < i) {
            return i;
        }
    }
    return n;
};
```

### Go

> 源码：[1921 Eliminate Maximum Number of Monsters.go](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.go)

```go
// @desc see:https://leetcode.com/problems/eliminate-maximum-number-of-monsters/description/

func eliminateMaximum(dist []int, speed []int) int {
	n := len(dist)
	times := make([]int, n)
	for i, d := range dist {
		times[i] = (d - 1) / speed[i]
	}
	sort.Ints(times)
	for i, t := range times {
		if t < i {
			return i
		}
	}
	return n
}
```

### Rust

> 源码：[1921 Eliminate Maximum Number of Monsters.rs](./1921%20Eliminate%20Maximum%20Number%20of%20Monsters.rs)

```rust
// @desc see:https://leetcode.com/problems/eliminate-maximum-number-of-monsters/description/

impl Solution {
    pub fn eliminate_maximum(dist: Vec<i32>, speed: Vec<i32>) -> i32 {
        let mut buckets = vec![0_u32; dist.len()].into_boxed_slice();

        for (distance, speed) in dist.into_iter().zip(speed) {
            if let Some(count) = buckets.get_mut(((distance.cast_unsigned() - 1) / speed.cast_unsigned()) as usize) {
                *count += 1;
            }
        }

        let mut need_to_kill = 0;

        for (can_kill, &count) in (1..).zip(&*buckets) {
            need_to_kill += count;

            if need_to_kill > can_kill {
                return can_kill as _;
            }
        }

        buckets.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1921](https://leetcode.cn/problems/eliminate-maximum-number-of-monsters/description/) · [LeetCode #1921](https://leetcode.com/problems/eliminate-maximum-number-of-monsters/description/)。
