# [849. 到最近的人的最大距离 (Maximize Distance to Closest Person)](https://leetcode.cn/problems/maximize-distance-to-closest-person/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-distance-to-closest-person/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-distance-to-closest-person/description/) | 源码：[JavaScript](./849%20Maximize%20Distance%20to%20Closest%20Person.js) · [Go](./849%20Maximize%20Distance%20to%20Closest%20Person.go) · [Rust](./849%20Maximize%20Distance%20to%20Closest%20Person.rs)

## 题目描述

<p>给你一个数组 <code>seats</code> 表示一排座位，其中 <code>seats[i] = 1</code> 代表有人坐在第 <code>i</code> 个座位上，<code>seats[i] = 0</code> 代表座位 <code>i</code> 上是空的（<strong>下标从 0 开始</strong>）。</p>

<p>至少有一个空座位，且至少有一人已经坐在座位上。</p>

<p>亚历克斯希望坐在一个能够使他与离他最近的人之间的距离达到最大化的座位上。</p>

<p>返回他到离他最近的人的最大距离。</p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/distance.jpg" style="width: 650px; height: 257px;" />
<pre>
<strong>输入：</strong>seats = [1,0,0,0,1,0,1]
<strong>输出：</strong>2
<strong>解释：
</strong>如果亚历克斯坐在第二个空位（seats[2]）上，他到离他最近的人的距离为 2 。
如果亚历克斯坐在其它任何一个空位上，他到离他最近的人的距离为 1 。
因此，他到离他最近的人的最大距离是 2 。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>seats = [1,0,0,0]
<strong>输出：</strong>3
<strong>解释：</strong>
如果亚历克斯坐在最后一个座位上，他离最近的人有 3 个座位远。
这是可能的最大距离，所以答案是 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>seats = [0,1]
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= seats.length <= 2 * 10<sup>4</sup></code></li>
	<li><code>seats[i]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li>至少有一个 <strong>空座位</strong></li>
	<li>至少有一个 <strong>座位上有人</strong></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 在空座位中选一个，最大化到最近有人座位的距离。端点空位的距离是到第一个/最后一个有人座位的距离，中间空段的最佳位置在段中点。
>
> 一次遍历记录首尾有人下标及相邻有人座位的最大间隔。答案取「最左空段、最右空段、中间间隔的一半」三者最大。

我们定义两个变量 $\textit{first}$ 和 $\textit{last}$ 分别表示第一个人和最后一个人的位置，用变量 $d$ 表示两个人之间的最大距离。

然后遍历数组 $\textit{seats}$，如果当前位置有人，如果此前 $\textit{last}$ 更新过，说明此前有人，此时更新 $d = \max(d, i - \textit{last})$；如果此前 $\textit{first}$ 没有更新过，说明此前没有人，此时更新 $\textit{first} = i$。接下来更新 $\textit{last} = i$。

最后返回 $\max(\textit{first}, n - \textit{last} - 1, d / 2)$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{seats}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> We sit in an empty seat to maximize distance to the nearest person. End gaps are the distance to the first or last occupied seat; an interior gap is best at its midpoint.
>
> One pass records the first and last occupied indices and the widest gap between people. The answer is the max of the left gap, the right gap, and half the interior gap.

We define two variables $\textit{first}$ and $\textit{last}$ to represent the positions of the first and last person, respectively. We use the variable $d$ to represent the maximum distance between two people.

Then, we traverse the array $\textit{seats}$. If the current position is occupied, and if $\textit{last}$ has been updated before, it means there was someone before, so we update $d = \max(d, i - \textit{last})$. If $\textit{first}$ has not been updated before, it means there was no one before, so we update $\textit{first} = i$. Next, we update $\textit{last} = i$.

Finally, we return $\max(\textit{first}, n - \textit{last} - 1, d / 2)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{seats}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入座位数组 seats，设 first = -1, last = -1, d = 0"]) --> A["遍历 seats[i]"]
    A --> B{"seats[i] == 1?"}
    B -->|"是"| C["更新间隔 d = max(d, i - last) 与 first, last"]
    B -->|"否"| A
    C --> D{"遍历结束?"}
    D -->|"否"| A
    D -->|"是"| Z(["返回 max(first, n - 1 - last, d / 2 取整)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[849 Maximize Distance to Closest Person.js](./849%20Maximize%20Distance%20to%20Closest%20Person.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-distance-to-closest-person/description/
 */

/**
 * @param {number[]} seats
 * @return {number}
 */
function maxDistToClosest(seats) {
    let first = -1, last = -1;
    let d = 0, n = seats.length;
    for(let i = 0; i < n; ++i){
        if (seats[i] === 1) {
            if (last !== -1) {
                d = Math.max(d, i - last);
            }
            if (first === -1) {
                first = i;
            }
            last = i;
        }
    }
    return Math.max(first, n - last - 1, d >> 1);
}
```

### Go

> 源码：[849 Maximize Distance to Closest Person.go](./849%20Maximize%20Distance%20to%20Closest%20Person.go)

```go
// @desc see:https://leetcode.com/problems/maximize-distance-to-closest-person/description/

func maxDistToClosest(seats []int) int {
	first, last := -1, -1
	d := 0
	for i, c := range seats {
		if c == 1 {
			if last != -1 {
				d = max(d, i-last)
			}
			if first == -1 {
				first = i
			}
			last = i
		}
	}
	return max(d/2, max(first, len(seats)-last-1))
}
```

### Rust

> 源码：[849 Maximize Distance to Closest Person.rs](./849%20Maximize%20Distance%20to%20Closest%20Person.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-distance-to-closest-person/description/

impl Solution {
    pub fn max_dist_to_closest(seats: Vec<i32>) -> i32 {
        let i = seats.iter().position(|&x| x != 0).unwrap();
        let mut iter = seats[i + 1..].iter().map(|&x| x != 0);
        let mut result = i as i32;

        loop {
            loop {
                if let Some(value) = iter.next() {
                    if !value {
                        break;
                    }
                } else {
                    return result;
                }
            }

            let mut length = 1;

            loop {
                if let Some(value) = iter.next() {
                    if value {
                        result = result.max((length + 1) / 2);

                        break;
                    }

                    length += 1;
                } else {
                    return result.max(length);
                }
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #849](https://leetcode.cn/problems/maximize-distance-to-closest-person/description/) · [LeetCode #849](https://leetcode.com/problems/maximize-distance-to-closest-person/description/)。
