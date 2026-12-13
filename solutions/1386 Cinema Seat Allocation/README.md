# [1386. 安排电影院座位 (Cinema Seat Allocation)](https://leetcode.cn/problems/cinema-seat-allocation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/cinema-seat-allocation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cinema-seat-allocation/description/) | 源码：[JavaScript](./1386%20Cinema%20Seat%20Allocation.js) · [Go](./1386%20Cinema%20Seat%20Allocation.go) · [Rust](./1386%20Cinema%20Seat%20Allocation.rs)

## 题目描述

<p><img alt="" src="./images/cinema_seats_1.png" style="height: 149px; width: 400px;" /></p>

<p>如上图所示，电影院的观影厅中有 <code>n</code>&nbsp;行座位，行编号从 1&nbsp;到 <code>n</code>&nbsp;，且每一行内总共有 10 个座位，列编号从 1 到 10 。</p>

<p>给定一个二维数组&nbsp;<code>reservedSeats</code>&nbsp;，其中&nbsp;<code>reservedSeats[i] = [row<sub>i</sub>, seat<sub>i</sub>]</code> 表示第&nbsp;<code>row<sub>i</sub></code> 行的座位&nbsp;<code>seat<sub>i</sub></code> 已经被预定。</p>

<p>四人小组必须被安排在同一排的四个座位上。该小组可以坐在以下座位块之一：</p>

<ul>
	<li>座位 <code>2, 3, 4, 5</code></li>
	<li>座位 <code>4, 5, 6, 7</code></li>
	<li>座位 <code>6, 7, 8, 9</code></li>
</ul>

<p>只有当该块中的所有座位都 <strong>没有</strong> 被预订时，才能使用该块。每个座位 <strong>最多</strong> 只能分配给一个小组。</p>

<p>返回一个整数，表示可以分配的 <strong>最大</strong> 四人小组数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/cinema_seats_3.png" style="height: 96px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>n = 3, reservedSeats = [[1,2],[1,3],[1,8],[2,6],[3,1],[3,10]]
<strong>输出：</strong>4
<strong>解释：</strong>上图所示是最优的安排方案，总共可以安排 4 个家庭。蓝色的叉表示被预约的座位，橙色的连续座位表示一个 4 人家庭。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, reservedSeats = [[2,1],[1,8],[2,6]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4, reservedSeats = [[4,3],[1,4],[4,6],[1,7]]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;=&nbsp;reservedSeats.length &lt;= min(10 * n, 10<sup>4</sup>)</code></li>
	<li><code>reservedSeats[i]&nbsp;== [row<sub>i</sub>, seat<sub>i</sub>]</code></li>
	<li><code>1&nbsp;&lt;=&nbsp;row<sub>i</sub> &lt;= n</code></li>
	<li><code>1 &lt;=&nbsp;seat<sub>i</sub> &lt;= 10</code></li>
	<li>所有&nbsp;<code>reservedSeats[i]</code> 都是互不相同的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 状态压缩

> **思考**
>
> 每行 $10$ 座，家庭占连续 $4$ 座（ $2$– $5$、 $4$– $7$、 $6$– $9$）， $n$ 可达 $10^9$ 但不能扫空行。无预约的行可坐两家，先计入 $2(n-|d|)$。有预约的行把座位压成十位掩码，依次尝试三个四座窗口，能放下就占上并加一，避免同一座位分给两家。

我们用哈希表 $d$ 来存储所有已经被预约的座位，其中键为行号，值为该行上已经被预约的座位的状态，即一个二进制数，第 $j$ 位为 $1$ 表示第 $j$ 个座位已经被预约，为 $0$ 表示第 $j$ 个座位尚未被预约。

我们遍历 $\textit{reservedSeats}$，对于每个座位 $(i, j)$，将第 $j$ 个座位（对应低位的第 $10-j$ 位）的状态加入到 $d[i]$ 中即可。

对于没有出现在哈希表 $d$ 中的行，我们可以任意安排 $2$ 个家庭，因此，初始答案为 $(n - \textit{len}(d)) \times 2$。

接下来，我们遍历哈希表中每一行的状态，对于每一行，我们依次尝试安排 $1234, 5678, 3456$ 这几种情况，如果某种情况可以安排，我们就将答案加 $1$。

遍历结束后，我们就得到了最终的答案。

时间复杂度 $O(m)$，空间复杂度 $O(m)$。其中 $m$ 是 $\textit{reservedSeats}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Bit Manipulation

> **Thinking**
>
> A family occupies four consecutive seats ($2$– $5$, $4$– $7$, or $6$– $9$). $n$ reaches $10^9$, so empty rows cannot be scanned. An unreserved row fits two families and contributes $2(n-|d|)$. A reserved row is a $10$-bit mask; we try the three windows in order, claiming a mask when it is free so two families do not share a seat.

We use a hash table $d$ to store all the reserved seats, where the key is the row number, and the value is the state of the reserved seats in that row, i.e., a binary number. The $j$-th bit being $1$ means the $j$-th seat is reserved, and $0$ means the $j$-th seat is not reserved.

We traverse $\textit{reservedSeats}$, for each seat $(i, j)$, we add the state of the $j$-th seat (corresponding to the $10-j$ bit in the lower bits) to $d[i]$.

For rows that do not appear in the hash table $d$, we can arrange $2$ families arbitrarily, so the initial answer is $(n - \textit{len}(d)) \times 2$.

Next, we traverse the state of each row in the hash table. For each row, we try to arrange the situations $1234, 5678, 3456$ in turn. If a situation can be arranged, we add $1$ to the answer.

After the traversal, we get the final answer.

The time complexity is $O(m)$, and the space complexity is $O(m)$, where $m$ is the length of $\textit{reservedSeats}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入行数 n 与已预约座位 reservedSeats"]) --> A["哈希表按行记录预约掩码, 无预约行每行可坐 2 家"]
    A --> B["ans 初始化为 2 * (n - 已预约行数)"]
    B --> C["遍历有预约的每一行掩码 mask"]
    C --> D["依次检测左(2-5)、右(6-9)、中(4-7)三个 4 连座窗口"]
    D --> E{"窗口与预约掩码无重叠?"}
    E -->|"是"| F["ans 加 1 并将该窗口并入已占掩码"]
    E -->|"否"| G["尝试下一窗口"]
    F --> Z(["返回最多可安排家庭数 ans"])
    G --> D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1386 Cinema Seat Allocation.js](./1386%20Cinema%20Seat%20Allocation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cinema-seat-allocation/description/
 */

/**
 * @param {number} n
 * @param {number[][]} reservedSeats
 * @return {number}
 */
function maxNumberOfFamilies(n, reservedSeats) {
    const d = new Map();
    for (const [i, j] of reservedSeats){
        d.set(i, (d.get(i) ?? 0) | 1 << 10 - j);
    }
    let ans = n - d.size << 1;
    const masks = [
        0b0111100000,
        0b0000011110,
        0b0001111000
    ];
    for (let [_, x] of d){
        for (const mask of masks){
            if ((x & mask) === 0) {
                x |= mask;
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1386 Cinema Seat Allocation.go](./1386%20Cinema%20Seat%20Allocation.go)

```go
// @desc see:https://leetcode.com/problems/cinema-seat-allocation/description/

func maxNumberOfFamilies(n int, reservedSeats [][]int) int {
	d := map[int]int{}
	for _, e := range reservedSeats {
		i, j := e[0], e[1]
		d[i] |= 1 << (10 - j)
	}
	ans := (n - len(d)) * 2
	masks := [3]int{0b0111100000, 0b0000011110, 0b0001111000}
	for _, x := range d {
		for _, mask := range masks {
			if x&mask == 0 {
				x |= mask
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1386 Cinema Seat Allocation.rs](./1386%20Cinema%20Seat%20Allocation.rs)

```rust
// @desc see:https://leetcode.com/problems/cinema-seat-allocation/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_number_of_families(n: i32, reserved_seats: Vec<Vec<i32>>) -> i32 {
        let mut d: HashMap<i32, i32> = HashMap::new();

        for e in reserved_seats {
            let row = e[0];
            let col = e[1];
            let mask = 1 << (10 - col);

            d.entry(row).and_modify(|x| *x |= mask).or_insert(mask);
        }

        let masks = [0b0111100000, 0b0000011110, 0b0001111000];

        let mut ans = (n - d.len() as i32) * 2;

        for mut x in d.values().copied() {
            for &mask in &masks {
                if (x & mask) == 0 {
                    x |= mask;
                    ans += 1;
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1386](https://leetcode.cn/problems/cinema-seat-allocation/description/) · [LeetCode #1386](https://leetcode.com/problems/cinema-seat-allocation/description/)。
