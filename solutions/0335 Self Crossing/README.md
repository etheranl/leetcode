# [335. 路径交叉 (Self Crossing)](https://leetcode.cn/problems/self-crossing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`几何`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/self-crossing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/self-crossing/description/) | 源码：[JavaScript](./335%20Self%20Crossing.js) · [Go](./335%20Self%20Crossing.go) · [Rust](./335%20Self%20Crossing.rs)

## 题目描述

<p>给你一个整数数组 <code>distance</code><em> </em>。</p>

<p>从 <strong>X-Y</strong> 平面上的点&nbsp;<code>(0,0)</code>&nbsp;开始，先向北移动 <code>distance[0]</code> 米，然后向西移动 <code>distance[1]</code> 米，向南移动 <code>distance[2]</code> 米，向东移动 <code>distance[3]</code> 米，持续移动。也就是说，每次移动后你的方位会发生逆时针变化。</p>

<p>判断你所经过的路径是否相交。如果相交，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/selfcross1-plane.jpg" style="width: 400px; height: 435px;" />
<pre>
<strong>输入：</strong>distance = [2,1,1,2]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/selfcross2-plane.jpg" style="width: 400px; height: 435px;" />
<pre>
<strong>输入：</strong>distance = [1,2,3,4]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/selfcross3-plane.jpg" style="width: 400px; height: 435px;" />
<pre>
<strong>输入：</strong>distance = [1,1,1,1]
<strong>输出：</strong>true</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;distance.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;=&nbsp;distance[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 从原点交替向上、左、下、右走给定距离，判断折线是否自交。模拟坐标再判交为 $O(n^2)$，且 $n$ 可达 $5\times 10^4$。
>
> 自交只可能发生在最近的三四段：第四段够到第一段、第五段补到第二段、第六段同时够到第三与第一段。对 $i\ge 3$ 检查这三种局部几何关系即可，无需存整条路径。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Walk north, west, south, east in turn and decide whether the polyline crosses itself. Storing coordinates and testing segments is $O(n^2)$ for $n\le 5\times 10^4$.
>
> A crossing involves only the last few sides: the fourth meets the first, the fifth meets the second, or the sixth meets the third and first. Check these three local patterns for $i\ge 3$; the full path is unnecessary.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入步长数组 d"]) --> A["从 i = 3 起遍历每步长度"]
    A --> B{"满足三类局部自交条件之一?"}
    B -->|"d[i]≥d[i-2] 且 d[i-1]≤d[i-3]"| Z(["第四步相交, 返回 true"])
    B -->|"i≥4 重合第 2 步跨过"| Z
    B -->|"i≥5 跨越第 1 与第 3 步"| Z
    B -->|"均不满足"| C["i++ 继续检查"]
    C --> A
    A -->|"遍历完"| D(["无自交, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[335 Self Crossing.js](./335%20Self%20Crossing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/self-crossing/description/
 */

/**
 * @param {number[]} distance
 * @return {boolean}
 */
var isSelfCrossing = function (distance) {
  const d = distance;
  for (let i = 3; i < d.length; i++) {
    if (d[i] >= d[i - 2] && d[i - 1] <= d[i - 3]) return true;
    if (i >= 4 && d[i - 1] === d[i - 3] && d[i] + d[i - 4] >= d[i - 2]) return true;
    if (i >= 5 && d[i - 2] >= d[i - 4] && d[i - 1] <= d[i - 3] && d[i] + d[i - 4] >= d[i - 2] && d[i - 1] + d[i - 5] >= d[i - 3]) return true;
  }
  return false;
};
```

### Go

> 源码：[335 Self Crossing.go](./335%20Self%20Crossing.go)

```go
// @desc see:https://leetcode.com/problems/self-crossing/description/

func isSelfCrossing(distance []int) bool {
	d := distance
	for i := 3; i < len(d); i++ {
		if d[i] >= d[i-2] && d[i-1] <= d[i-3] {
			return true
		}
		if i >= 4 && d[i-1] == d[i-3] && d[i]+d[i-4] >= d[i-2] {
			return true
		}
		if i >= 5 && d[i-2] >= d[i-4] && d[i-1] <= d[i-3] && d[i] >= d[i-2]-d[i-4] && d[i-1]+d[i-5] >= d[i-3] {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[335 Self Crossing.rs](./335%20Self%20Crossing.rs)

```rust
// @desc see:https://leetcode.com/problems/self-crossing/description/

impl Solution {
    pub fn is_self_crossing(x: Vec<i32>) -> bool {
        let mut iter = x.into_iter();
        let mut l1 = 0;
        let mut l2 = 0;
        let mut l3 = 0;
        let mut l4 = 0;

        while let Some(length) = iter.next() {
            if length <= l3 {
                let mut spiral_width = length;
                let mut spiral_height = if length < (l3 - l1) { l4 } else { l4 - l2 };

                for length in iter {
                    if length < spiral_height {
                        spiral_height = spiral_width;
                        spiral_width = length;
                    } else {
                        return true;
                    }
                }

                break;
            }

            l1 = l2;
            l2 = l3;
            l3 = l4;
            l4 = length;
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #335](https://leetcode.cn/problems/self-crossing/description/) · [LeetCode #335](https://leetcode.com/problems/self-crossing/description/)。
