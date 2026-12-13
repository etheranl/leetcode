# [3279. 活塞占据的最大总区域 (Maximum Total Area Occupied by Pistons) 🔒](https://leetcode.cn/problems/maximum-total-area-occupied-by-pistons/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`、`前缀和`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-area-occupied-by-pistons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/) | 源码：[JavaScript](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.js) · [Go](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.go) · [Rust](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.rs)

## 题目描述

<p>一台旧车的引擎中有一些活塞，我们想要计算活塞 <strong>下方</strong> 的 <strong>最大</strong> 区域。</p>

<p>给定：</p>

<ul>
	<li>一个整数&nbsp;<code>height</code>，表示活塞 <strong>最大</strong> 可到达的高度。</li>
	<li>一个整数数组&nbsp;<code>positions</code>，其中&nbsp;<code>positions[i]</code>&nbsp;是活塞&nbsp;<code>i</code>&nbsp;的当前位置，等于其 <strong>下方</strong>&nbsp;的当前区域。</li>
	<li>一个字符串&nbsp;<code>directions</code>，其中&nbsp;<code>directions[i]</code>&nbsp;是活塞&nbsp;<code>i</code>&nbsp;的当前移动方向，<code>'U'</code> 表示向上，<code>'D'</code> 表示向下。</li>
</ul>

<p>每一秒：</p>

<ul>
	<li>每个活塞向它的当前方向移动 1 单位。即如果方向向上，<code>positions[i]</code> 增加 1。</li>
	<li>如果一个活塞到达了其中一个终点，即&nbsp;<code>positions[i] == 0</code> 或&nbsp;<code>positions[i] == height</code>，它的方向将会改变。</li>
</ul>

<p>返回所有活塞下方的最大可能区域。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">height = 5, positions = [2,5], directions = "UD"</span></p>

<p><span class="example-io"><b>输出：</b>7</span></p>

<p><strong>解释：</strong></p>

<p>当前活塞的位置下方区域最大。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">height = 6, positions = [0,0,6,3], directions = "UUDU"</span></p>

<p><span class="example-io"><b>输出：</b>15</span></p>

<p><strong>解释：</strong></p>

<p>三秒后，活塞将会位于&nbsp;<code>[3, 3, 3, 6]</code>，此时下方区域最大。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= height &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= positions.length == directions.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= positions[i] &lt;= height</code></li>
	<li><code>directions[i]</code>&nbsp;为&nbsp;<code>'U'</code>&nbsp;或&nbsp;<code>'D'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 活塞在 $[0,\textit{height}]$ 内匀速往返，面积是位置之和随时间的折线。 $n\le 10^5$、 $\textit{height}\le 10^6$，不能枚举每一秒。速度只在碰到端点时变号，事件点有限。
>
> 初始面积为位置和，净速度为向上个数减向下个数。在「撞顶/撞底」时刻把对应活塞的速度贡献 $\pm 2$ 写入差分数。按时间排序扫事件，段内面积按匀速更新并取最大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Pistons bounce in $[0,\textit{height}]$ at unit speed; the area is the sum of positions, a polyline in time. $n\le 10^5$ and $\textit{height}\le 10^6$ forbid looping every second. Velocity flips only at an endpoint, so there are few events.
>
> The start area is the sum of positions; net velocity is ups minus downs. At each bounce, add $\pm 2$ to a difference map. Sweep events in time, update the area on each constant-velocity segment, and keep the maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 height, positions, directions"]) --> A["计算初始总和 res 与净速度 diff，建事件差分表 delta"]
    A --> B["对每个活塞记录撞顶与撞底时刻的速度变化 ±2"]
    B --> C["按时间戳升序遍历事件点"]
    C --> D["按当前净速度 diff 匀速累加至下一事件前总位置和"]
    D --> E["应用当前时刻的速度增量 delta[t] 并更新最大面积 ans"]
    E --> Z(["返回活塞占据的最大总区域 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3279 Maximum Total Area Occupied by Pistons.js](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/
 */

function maxArea(height, positions, directions) {
    const delta = new Map();
    let diff = 0;
    let res = 0;
    for(let i = 0; i < positions.length; i++){
        const pos = positions[i];
        const dir = directions[i];
        res += pos;
        if (dir === 'U') {
            diff++;
            delta.set(height - pos, (delta.get(height - pos) ?? 0) - 2);
            delta.set(height * 2 - pos, (delta.get(height * 2 - pos) ?? 0) + 2);
        } else {
            diff--;
            delta.set(pos, (delta.get(pos) ?? 0) + 2);
            delta.set(height + pos, (delta.get(height + pos) ?? 0) - 2);
        }
    }
    let ans = res;
    let pre = 0;
    const keys = [
        ...delta.keys()
    ].sort((a, b)=>a - b);
    for (const cur of keys){
        res += (cur - pre) * diff;
        pre = cur;
        diff += delta.get(cur);
        ans = Math.max(ans, res);
    }
    return ans;
}
```

### Go

> 源码：[3279 Maximum Total Area Occupied by Pistons.go](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/

func maxArea(height int, positions []int, directions string) int64 {
	delta := make(map[int]int)
	diff := 0
	var res int64 = 0
	for i, pos := range positions {
		dir := directions[i]
		res += int64(pos)

		if dir == 'U' {
			diff++
			delta[height-pos] -= 2
			delta[height*2-pos] += 2
		} else {
			diff--
			delta[pos] += 2
			delta[height+pos] -= 2
		}
	}
	ans := res
	pre := 0
	keys := make([]int, 0, len(delta))
	for key := range delta {
		keys = append(keys, key)
	}
	sort.Ints(keys)
	for _, cur := range keys {
		d := delta[cur]
		res += int64(cur-pre) * int64(diff)
		pre = cur
		diff += d
		ans = max(ans, res)
	}
	return ans
}
```

### Rust

> 源码：[3279 Maximum Total Area Occupied by Pistons.rs](./3279%20Maximum%20Total%20Area%20Occupied%20by%20Pistons.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn max_area(height: i32, positions: Vec<i32>, directions: String) -> i64 {
        let h = height as i64;
        let dirs = directions.as_bytes();
        let mut delta: BTreeMap<i64, i64> = BTreeMap::new();
        let mut diff = 0i64;
        let mut res = 0i64;

        for (i, &pos) in positions.iter().enumerate() {
            let pos = pos as i64;
            res += pos;
            if dirs[i] == b'U' {
                diff += 1;
                *delta.entry(h - pos).or_insert(0) -= 2;
                *delta.entry(h * 2 - pos).or_insert(0) += 2;
            } else {
                diff -= 1;
                *delta.entry(pos).or_insert(0) += 2;
                *delta.entry(h + pos).or_insert(0) -= 2;
            }
        }

        let mut ans = res;
        let mut pre = 0i64;
        for (cur, d) in delta {
            res += (cur - pre) * diff;
            pre = cur;
            diff += d;
            ans = ans.max(res);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3279](https://leetcode.cn/problems/maximum-total-area-occupied-by-pistons/description/) · [LeetCode #3279](https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/)。
