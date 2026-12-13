# [2125. 银行中的激光束数量 (Number of Laser Beams in a Bank)](https://leetcode.cn/problems/number-of-laser-beams-in-a-bank/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-laser-beams-in-a-bank/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/) | 源码：[JavaScript](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.js) · [Go](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.go) · [Rust](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.rs)

## 题目描述

<p>银行内部的防盗安全装置已经激活。给你一个下标从 <strong>0</strong> 开始的二进制字符串数组 <code>bank</code> ，表示银行的平面图，这是一个大小为 <code>m x n</code> 的二维矩阵。 <code>bank[i]</code> 表示第 <code>i</code> 行的设备分布，由若干 <code>'0'</code> 和若干 <code>'1'</code> 组成。<code>'0'</code> 表示单元格是空的，而 <code>'1'</code> 表示单元格有一个安全设备。</p>

<p>对任意两个安全设备而言，<strong>如果</strong><strong>同时</strong> 满足下面两个条件，则二者之间存在 <strong>一个</strong> 激光束：</p>

<ul>
	<li>两个设备位于两个 <strong>不同行</strong> ：<code>r<sub>1</sub></code> 和 <code>r<sub>2</sub></code> ，其中 <code>r<sub>1</sub> &lt; r<sub>2</sub></code> 。</li>
	<li>满足&nbsp;<code>r<sub>1</sub> &lt; i &lt; r<sub>2</sub></code>&nbsp;的 <strong>所有&nbsp;</strong>行&nbsp;<code>i</code>&nbsp;，都&nbsp;<strong>没有安全设备</strong> 。</li>
</ul>

<p>激光束是独立的，也就是说，一个激光束既不会干扰另一个激光束，也不会与另一个激光束合并成一束。</p>

<p>返回银行中激光束的总数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/laser1.jpg" style="width: 400px; height: 368px;" /></p>

<pre>
<strong>输入：</strong>bank = ["011001","000000","010100","001000"]
<strong>输出：</strong>8
<strong>解释：</strong>在下面每组设备对之间，存在一条激光束。总共是 8 条激光束：
 * bank[0][1] -- bank[2][1]
 * bank[0][1] -- bank[2][3]
 * bank[0][2] -- bank[2][1]
 * bank[0][2] -- bank[2][3]
 * bank[0][5] -- bank[2][1]
 * bank[0][5] -- bank[2][3]
 * bank[2][1] -- bank[3][2]
 * bank[2][3] -- bank[3][2]
注意，第 0 行和第 3 行上的设备之间不存在激光束。
这是因为第 2 行存在安全设备，这不满足第 2 个条件。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/laser2.jpg" style="width: 244px; height: 325px;" /></p>

<pre>
<strong>输入：</strong>bank = ["000","111","000"]
<strong>输出：</strong>0
<strong>解释：</strong>不存在两个位于不同行的设备
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == bank.length</code></li>
	<li><code>n == bank[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 500</code></li>
	<li><code>bank[i][j]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：逐行统计

> **思考**
>
> 激光只存在于两行安全设备之间，且中间行不能再有设备。若枚举行对再检查中间是否全空，行数为 $m$ 时可达 $O(m^2)$ 的行对，再乘上扫行的代价。
>
> 相邻两个「非空行」之间的光束数恰为两行设备数之积，中间的空行可以跳过。因此只需按行统计 `1` 的个数，记住上一非空行的计数。
>
> 扫过每一行，若当前计数 $\textit{cur}>0$，则累加 $\textit{pre}\times\textit{cur}$ 并更新 $\textit{pre}$。

我们可以逐行统计每行的安全设备数量，如果当前行没有安全设备，直接跳过，否则我们将当前行的安全设备数量乘以前一行的安全设备数量，累加到答案中。然后更新前一行的安全设备数量为当前行的安全设备数量。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为行数和列数。

## Solution Explanation (English)

### Solution 1: Row by Row Counting

> **Thinking**
>
> A beam exists between two device-rows only when every row between them is empty. Enumerating row pairs and scanning the middle is quadratic in the number of rows.
>
> The beams between two consecutive nonempty rows are exactly the product of their device counts; empty rows can be skipped. We therefore count `'1'` per row and remember the previous nonempty count.
>
> For each row with $\textit{cur}>0$, add $\textit{pre}\times\textit{cur}$ and replace $\textit{pre}$.

We can count the number of safety devices row by row. If the current row does not have any safety devices, we skip it. Otherwise, we multiply the number of safety devices in the current row by the number of safety devices in the previous row, and add it to the answer. Then we update the number of safety devices in the previous row to be the number of safety devices in the current row.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入银行布局 bank, 置 ans = 0, pre = 0"]) --> A["按行遍历 bank 中的每一行 row"]
    A --> B["统计该行安全设备 1 的数量 cur"]
    B --> C{"cur 大于 0?"}
    C -->|"是"| D["累加激光束 ans += pre × cur 并更新 pre = cur"]
    C -->|"否"| E["跳过空行, 检查下一行"]
    D --> E
    E --> A
    E -->|"遍历完成"| Z(["返回激光束总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2125 Number of Laser Beams in a Bank.js](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/
 */

/**
 * @param {string[]} bank
 * @return {number}
 */
function numberOfBeams(bank) {
    let [ans, pre] = [
        0,
        0
    ];
    for (const row of bank){
        const cur = row.split('1').length - 1;
        if (cur) {
            ans += pre * cur;
            pre = cur;
        }
    }
    return ans;
}
```

### Go

> 源码：[2125 Number of Laser Beams in a Bank.go](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.go)

```go
// @desc see:https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/

func numberOfBeams(bank []string) (ans int) {
	pre := 0
	for _, row := range bank {
		if cur := strings.Count(row, "1"); cur > 0 {
			ans += pre * cur
			pre = cur
		}
	}
	return
}
```

### Rust

> 源码：[2125 Number of Laser Beams in a Bank.rs](./2125%20Number%20of%20Laser%20Beams%20in%20a%20Bank.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/

impl Solution {
    pub fn number_of_beams(bank: Vec<String>) -> i32 {
        let mut ans = 0;
        let mut pre = 0;
        for row in bank {
            let cur = row.chars().filter(|&c| c == '1').count() as i32;
            if cur > 0 {
                ans += pre * cur;
                pre = cur;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2125](https://leetcode.cn/problems/number-of-laser-beams-in-a-bank/description/) · [LeetCode #2125](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/)。
