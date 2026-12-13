# [2833. 距离原点最远的点 (Furthest Point From Origin)](https://leetcode.cn/problems/furthest-point-from-origin/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/furthest-point-from-origin/description/) · [LeetCode 英文题面](https://leetcode.com/problems/furthest-point-from-origin/description/) | 源码：[JavaScript](./2833%20Furthest%20Point%20From%20Origin.js) · [Go](./2833%20Furthest%20Point%20From%20Origin.go) · [Rust](./2833%20Furthest%20Point%20From%20Origin.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>moves</code> ，该字符串仅由字符 <code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成。字符串表示你在一条原点为 <code>0</code> 的数轴上的若干次移动。</p>

<p>你的初始位置就在原点（<code>0</code>），第 <code>i</code> 次移动过程中，你可以根据对应字符选择移动方向：</p>

<ul>
	<li>如果 <code>moves[i] = 'L'</code> 或 <code>moves[i] = '_'</code> ，可以选择向左移动一个单位距离</li>
	<li>如果 <code>moves[i] = 'R'</code> 或 <code>moves[i] = '_'</code> ，可以选择向右移动一个单位距离</li>
</ul>

<p>返回在移动 <code>n</code> 次之后，可以到达的距离原点 <strong>最远</strong> 的点 <strong>到原点的距离</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>moves = "L_RL__R"
<strong>输出：</strong>3
<strong>解释：</strong>可以到达的距离原点 0 最远的点是 -3 ，移动的序列为 "LLRLLLR" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>moves = "_R__LL_"
<strong>输出：</strong>5
<strong>解释：</strong>可以到达的距离原点 0 最远的点是 -5 ，移动的序列为 "LRLLLLL" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>moves = "_______"
<strong>输出：</strong>7
<strong>解释：</strong>可以到达的距离原点 0 最远的点是 7 ，移动的序列为 "RRRRRRR" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= moves.length == n &lt;= 50</code></li>
	<li><code>moves</code> 仅由字符 <code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 下划线可任意走向，最远距离在把全部空位加到较多的那一侧时取到。因而答案是 $|\#L-\#R|$ 加上下划线个数，不必分别模拟两种定向。

遇到字符 `'_'` 时，我们可以选择向左或向右移动，而题目需要我们求出离原点最远的点，因此，我们可以先进行一次遍历，贪心地把所有的 `'_'` 都移到左边，求出此时离原点最远的点，再进行一次遍历，贪心地把所有的 `'_'` 都移到右边，求出此时离原点最远的点，最后取两次遍历中的最大值即可。

进一步地，我们只需要统计出字符串中 `'L'`、`'R'` 的个数之差，再加上 `'_'` 的个数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each underscore may go either way, and the furthest point puts every blank on the already larger side. The distance is therefore $|\#L-\#R|$ plus the number of underscores.

When encountering the character '_', we can choose to move left or right. The problem requires us to find the farthest point from the origin. Therefore, we can first traverse once, greedily move all '_' to the left, and find the farthest point from the origin at this time. Then traverse again, greedily move all '\_' to the right, and find the farthest point from the origin at this time. Finally, take the maximum of the two traversals.

Further, we only need to calculate the difference between the number of 'L' and 'R' in the string, and then add the number of '\_'.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入移动串 moves"]) --> A["统计 L、R 与下划线字符的个数"]
    A --> B["所有下划线统一朝数量较多一侧移动"]
    B --> C["计算绝对差 abs(#L - #R) + #下划线"]
    C --> Z(["返回最远距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2833 Furthest Point From Origin.js](./2833%20Furthest%20Point%20From%20Origin.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/furthest-point-from-origin/description/
 */

/**
 * @param {string} moves
 * @return {number}
 */
function furthestDistanceFromOrigin(moves) {
    const count = (c)=>moves.split('').filter((x)=>x === c).length;
    return Math.abs(count('L') - count('R')) + count('_');
}
```

### Go

> 源码：[2833 Furthest Point From Origin.go](./2833%20Furthest%20Point%20From%20Origin.go)

```go
// @desc see:https://leetcode.com/problems/furthest-point-from-origin/description/

func furthestDistanceFromOrigin(moves string) int {
	count := func(c string) int { return strings.Count(moves, c) }
	return abs(count("L")-count("R")) + count("_")
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2833 Furthest Point From Origin.rs](./2833%20Furthest%20Point%20From%20Origin.rs)

```rust
// @desc see:https://leetcode.com/problems/furthest-point-from-origin/description/

impl Solution {
    pub fn furthest_distance_from_origin(moves: String) -> i32 {
        let l = moves.chars().filter(|&c| c == 'L').count() as i32;
        let r = moves.chars().filter(|&c| c == 'R').count() as i32;
        let blank = moves.chars().filter(|&c| c == '_').count() as i32;
        (l - r).abs() + blank
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2833](https://leetcode.cn/problems/furthest-point-from-origin/description/) · [LeetCode #2833](https://leetcode.com/problems/furthest-point-from-origin/description/)。
