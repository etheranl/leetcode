# [2753. 计算一个环形街道上的房屋数量 II (Count Houses in a Circular Street II) 🔒](https://leetcode.cn/problems/count-houses-in-a-circular-street-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/count-houses-in-a-circular-street-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/) | 源码：[JavaScript](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.js) · [Go](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.go) · [Rust](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.rs)

## 题目描述

<p>给定一个代表&nbsp;<strong>环形&nbsp;</strong>街道的类&nbsp;<code>Street</code>&nbsp;的对象&nbsp;<code>street</code> 和一个正整数&nbsp;<code>k</code>，表示街道上房屋的最大数量（也就是说房屋数量不超过&nbsp;<code>k</code>）。每个房屋的门初始时可以是开着的也可以是关着的（至少有一个房屋的门是开着的）。</p>

<p>刚开始，你站在一座房子的门前。你的任务是计算街道上的房屋数量。</p>

<p><code>Street</code>&nbsp;类包含以下函数：</p>

<ul>
	<li><code>void closeDoor()</code>：关闭当前房屋的门。</li>
	<li><code>boolean isDoorOpen()</code>：如果当前房屋的门是开着的返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code>。</li>
	<li><code>void moveRight()</code>：向右移动到下一座房屋。</li>
</ul>

<p><strong>注意：</strong>在<strong>&nbsp;环形&nbsp;</strong>街道内，如果将房屋从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;编号，则当&nbsp;<code>i &lt; n</code>&nbsp;时&nbsp;<code>house<sub>i</sub></code>&nbsp;右边的房子是&nbsp;<code>house<sub>i+1</sub></code>，<code>house<sub>n</sub></code>&nbsp;右边的房子是&nbsp;<code>house<sub>1</sub></code>。</p>

<p>返回&nbsp;<code>ans</code>，它表示街道上的房屋数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>street = [1,1,1,1], k = 10
<b>输出：</b>4
<b>解释：</b>街道上有 4 座房屋，它们的门都是开着的。
房屋数量小于 k，即 10。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>street = [1,0,1,1,0], k = 5
<b>输出：</b>5
<strong>解释：</strong>街道上有 5 座房屋，向右移动时第 1、3 和 4 座房屋的门是开着的，其余的门都是关着的。
房屋数量等于 k，即 5。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n</code>&nbsp;是房屋数量</li>
	<li><code>1 &lt;= n &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li><code>street</code>&nbsp;是环形的</li>
	<li>输入数据中至少有一扇门是开着的</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 环形街道至多 $k$ 座房屋，保证至少一扇门开着，且只能向右移动与关门。若像上一题那样先打开所有门，本题没有开门操作。
>
> 先走到一扇开着的门作为标记，再向右走至多 $k$ 步：每遇到开着的门就关上，并记下走了多少步。最后一次仍开着的门与起点的距离即为房屋数，因为整圈走完后只会再次碰到已关闭的起点。

我们注意到，题目中至少有一扇门是开着的，我们可以先找到其中一扇开着的门。

然后，我们跳过这扇开着的门，往右移动，每次移动时，计数器加一，如果遇到开着的门，就把门关上。那么答案就是最后一次遇到的开着的门时的计数器的值。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。

相似题目：

- [2728. 计算一个环形街道上的房屋数量](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2728.Count%20Houses%20in%20a%20Circular%20Street/README.md)

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> There are at most $k$ houses on a circle, at least one door is open, and we may only move right or close a door. Opening every door as in the previous problem is not available.
>
> Walk to an open door as a mark, then step right at most $k$ times. Close every open door and remember the step count. The last still-open door is one full lap from the start, so that count is the number of houses.

We notice that there is at least one door open in the problem. We can first find one of the open doors.

Then, we skip this open door and move to the right. Each time we move, we increment a counter by one. If we encounter an open door, we close it. The answer is the value of the counter the last time we encounter an open door.

The time complexity is $O(k)$, and the space complexity is $O(1)$.

Related problem:

- [2728. Count Houses in a Circular Street](https://github.com/doocs/leetcode/blob/main/solution/2700-2799/2728.Count%20Houses%20in%20a%20Circular%20Street/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形街道 street 与上限 k"]) --> A["不断右移直到遇到一扇开着的门作为起点"]
    A --> B["跳过起点开始循环 i = 1..k"]
    B --> C["向右移动一步"]
    C --> D{"当前门是开着的?"}
    D -->|"是"| E["记录 ans = i 并关闭该门"]
    D -->|"否"| F{"是否走完 k 步?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最后记录的步数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2753 Count Houses in a Circular Street II.js](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/
 */

function houseCount(street, k) {
    while(!street.isDoorOpen()){
        street.moveRight();
    }
    let ans = 0;
    for(let i = 1; i <= k; ++i){
        street.moveRight();
        if (street.isDoorOpen()) {
            ans = i;
            street.closeDoor();
        }
    }
    return ans;
}
```

### Go

> 源码：[2753 Count Houses in a Circular Street II.go](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/

/**
 * Definition for a street.
 * type Street interface {
 *     CloseDoor()
 *     IsDoorOpen() bool
 *     MoveRight()
 * }
 */
func houseCount(street Street, k int) (ans int) {
	for !street.IsDoorOpen() {
		street.MoveRight()
	}
	for i := 1; i <= k; i++ {
		street.MoveRight()
		if street.IsDoorOpen() {
			ans = i
			street.CloseDoor()
		}
	}
	return
}
```

### Rust

> 源码：[2753 Count Houses in a Circular Street II.rs](./2753%20Count%20Houses%20in%20a%20Circular%20Street%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/

pub struct Street;

impl Street {
    pub fn close_door(&mut self) {}
    pub fn is_door_open(&self) -> bool {
        false
    }
    pub fn move_right(&mut self) {}
}

impl Solution {
    pub fn house_count(street: &mut Street, k: i32) -> i32 {
        while !street.is_door_open() {
            street.move_right();
        }
        let mut ans = 0;
        for i in 1..=k {
            street.move_right();
            if street.is_door_open() {
                ans = i;
                street.close_door();
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2753](https://leetcode.cn/problems/count-houses-in-a-circular-street-ii/description/) · [LeetCode #2753](https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/)。
