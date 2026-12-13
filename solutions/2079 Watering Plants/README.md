# [2079. 给植物浇水 (Watering Plants)](https://leetcode.cn/problems/watering-plants/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/watering-plants/description/) · [LeetCode 英文题面](https://leetcode.com/problems/watering-plants/description/) | 源码：[JavaScript](./2079%20Watering%20Plants.js) · [Go](./2079%20Watering%20Plants.go) · [Rust](./2079%20Watering%20Plants.rs)

## 题目描述

<p>你打算用一个水罐给花园里的 <code>n</code> 株植物浇水。植物排成一行，从左到右进行标记，编号从 <code>0</code> 到 <code>n - 1</code> 。其中，第 <code>i</code> 株植物的位置是 <code>x = i</code> 。<code>x = -1</code>&nbsp;处有一条河，你可以在那里重新灌满你的水罐。</p>

<p>每一株植物都需要浇特定量的水。你将会按下面描述的方式完成浇水：</p>

<ul>
	<li>按从左到右的顺序给植物浇水。</li>
	<li>在给当前植物浇完水之后，如果你没有足够的水 <strong>完全</strong> 浇灌下一株植物，那么你就需要返回河边重新装满水罐。</li>
	<li>你 <strong>不能</strong> 提前重新灌满水罐。</li>
</ul>

<p>最初，你在河边（也就是，<code>x = -1</code>），在 x 轴上每移动 <strong>一个单位</strong>&nbsp;都需要 <strong>一步</strong> 。</p>

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>plants</code> ，数组由 <code>n</code> 个整数组成。其中，<code>plants[i]</code> 为第 <code>i</code> 株植物需要的水量。另有一个整数 <code>capacity</code> 表示水罐的容量，返回浇灌所有植物需要的 <strong>步数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>plants = [2,2,3,3], capacity = 5
<strong>输出：</strong>14
<strong>解释：</strong>从河边开始，此时水罐是装满的：
- 走到植物 0 (1 步) ，浇水。水罐中还有 3 单位的水。
- 走到植物 1 (1 步) ，浇水。水罐中还有 1 单位的水。
- 由于不能完全浇灌植物 2 ，回到河边取水 (2 步)。
- 走到植物 2 (3 步) ，浇水。水罐中还有 2 单位的水。
- 由于不能完全浇灌植物 3 ，回到河边取水 (3 步)。
- 走到植物 3 (4 步) ，浇水。
需要的步数是 = 1 + 1 + 2 + 3 + 3 + 4 = 14 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>plants = [1,1,1,4,2,3], capacity = 4
<strong>输出：</strong>30
<strong>解释：</strong>从河边开始，此时水罐是装满的：
- 走到植物 0，1，2 (3 步) ，浇水。回到河边取水 (3 步)。
- 走到植物 3 (4 步) ，浇水。回到河边取水 (4 步)。
- 走到植物 4 (5 步) ，浇水。回到河边取水 (5 步)。
- 走到植物 5 (6 步) ，浇水。
需要的步数是 = 3 + 3 + 4 + 4 + 5 + 5 + 6 = 30 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>plants = [7,7,7,7,7,7,7], capacity = 8
<strong>输出：</strong>49
<strong>解释：</strong>每次浇水都需要重新灌满水罐。
需要的步数是 = 1 + 1 + 2 + 2 + 3 + 3 + 4 + 4 + 5 + 5 + 6 + 6 + 7 = 49 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == plants.length</code></li>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= plants[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>max(plants[i]) &lt;= capacity &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 水罐容量不小于单株需求，从河出发顺序浇灌。水量不够时必须返回再装满，步数为 $2i+1$（来回至第 $i$ 株再前进一步）。
>
> 维护剩余水量，够则只走一步，不够则按上式加步并重置为 $\textit{capacity}-p$。

我们可以模拟给植物浇水的过程，用一个变量 $\textit{water}$ 表示当前水罐中的水量，初始时 $\textit{water} = \textit{capacity}$。

我们遍历植物，对于每一株植物：

- 如果当前水罐中的水量足够浇灌这株植物，我们就向前移动一步，浇灌这株植物，同时更新 $\textit{water} = \textit{water} - \textit{plants}[i]$。
- 否则我们就需要返回河边重新装满水罐，再次走到当前位置，然后向前移动一步，此时我们需要的步数为 $i \times 2 + 1$，然后我们浇灌这株植物，更新 $\textit{water} = \textit{capacity} - \textit{plants}[i]$。

最后返回总的步数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为植物的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Capacity is at least any single plant; we water in order from the river. When the can cannot cover plant $i$ we refill, costing $2i+1$ steps.
>
> Track remaining water: decrement and step if enough, otherwise add $2i+1$ and reset to $\textit{capacity}-p$.

We can simulate the process of watering the plants. We use a variable $\textit{water}$ to represent the current amount of water in the watering can, initially $\textit{water} = \textit{capacity}$.

We traverse the plants. For each plant:

- If the current amount of water in the watering can is enough to water this plant, we move forward one step, water this plant, and update $\textit{water} = \textit{water} - \textit{plants}[i]$.
- Otherwise, we need to return to the river to refill the watering can, walk back to the current position, and then move forward one step. The number of steps we need is $i \times 2 + 1$. Then we water this plant and update $\textit{water} = \textit{capacity} - \textit{plants}[i]$.

Finally, return the total number of steps.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of plants.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入植物需水 plants 与水罐容量 capacity"]) --> A["初始化步数 ans = 0, 当前水量 water = capacity"]
    A --> B["依次处理第 i 株植物"]
    B --> C{"water ≥ plants[i]?"}
    C -->|"是"| D["water 减去需水量, ans 加 1"]
    C -->|"否"| E["往返补水 ans 加 2*i + 1, 重置 water = capacity - plants[i]"]
    D --> B
    E --> B
    B -->|"全部浇完"| Z(["返回总步数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2079 Watering Plants.js](./2079%20Watering%20Plants.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/watering-plants/description/
 */

/**
 * @param {number[]} plants
 * @param {number} capacity
 * @return {number}
 */
function wateringPlants(plants, capacity) {
    let [ans, water] = [
        0,
        capacity
    ];
    for(let i = 0; i < plants.length; ++i){
        if (water >= plants[i]) {
            water -= plants[i];
            ++ans;
        } else {
            water = capacity - plants[i];
            ans += i * 2 + 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[2079 Watering Plants.go](./2079%20Watering%20Plants.go)

```go
// @desc see:https://leetcode.com/problems/watering-plants/description/

func wateringPlants(plants []int, capacity int) (ans int) {
	water := capacity
	for i, p := range plants {
		if water >= p {
			water -= p
			ans++
		} else {
			water = capacity - p
			ans += i*2 + 1
		}
	}
	return
}
```

### Rust

> 源码：[2079 Watering Plants.rs](./2079%20Watering%20Plants.rs)

```rust
// @desc see:https://leetcode.com/problems/watering-plants/description/

impl Solution {
    pub fn watering_plants(plants: Vec<i32>, capacity: i32) -> i32 {
        let mut ans = 0;
        let mut water = capacity;
        for (i, &p) in plants.iter().enumerate() {
            if water >= p {
                water -= p;
                ans += 1;
            } else {
                water = capacity - p;
                ans += (i as i32) * 2 + 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2079](https://leetcode.cn/problems/watering-plants/description/) · [LeetCode #2079](https://leetcode.com/problems/watering-plants/description/)。
