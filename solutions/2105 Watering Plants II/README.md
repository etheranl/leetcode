# [2105. 给植物浇水 II (Watering Plants II)](https://leetcode.cn/problems/watering-plants-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/watering-plants-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/watering-plants-ii/description/) | 源码：[JavaScript](./2105%20Watering%20Plants%20II.js) · [Go](./2105%20Watering%20Plants%20II.go) · [Rust](./2105%20Watering%20Plants%20II.rs)

## 题目描述

<p>Alice 和 Bob 打算给花园里的 <code>n</code> 株植物浇水。植物排成一行，从左到右进行标记，编号从 <code>0</code> 到 <code>n - 1</code> 。其中，第 <code>i</code> 株植物的位置是 <code>x = i</code> 。</p>

<p>每一株植物都需要浇特定量的水。Alice 和 Bob 每人有一个水罐，<strong>最初是满的 </strong>。他们按下面描述的方式完成浇水：</p>

<ul>
	<li>&nbsp;Alice 按 <strong>从左到右</strong> 的顺序给植物浇水，从植物 <code>0</code> 开始。Bob 按 <strong>从右到左</strong> 的顺序给植物浇水，从植物 <code>n - 1</code> 开始。他们 <strong>同时</strong> 给植物浇水。</li>
	<li>无论需要多少水，为每株植物浇水所需的时间都是相同的。</li>
	<li>如果 Alice/Bob 水罐中的水足以 <strong>完全</strong> 灌溉植物，他们 <strong>必须</strong> 给植物浇水。否则，他们 <strong>首先</strong>（立即）重新装满罐子，然后给植物浇水。</li>
	<li>如果 Alice 和 Bob 到达同一株植物，那么当前水罐中水 <strong>更多</strong> 的人会给这株植物浇水。如果他俩水量相同，那么 Alice 会给这株植物浇水。</li>
</ul>

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>plants</code> ，数组由 <code>n</code> 个整数组成。其中，<code>plants[i]</code> 为第 <code>i</code> 株植物需要的水量。另有两个整数 <code>capacityA</code> 和&nbsp;<code>capacityB</code> 分别表示 Alice 和 Bob 水罐的容量。返回两人浇灌所有植物过程中重新灌满水罐的 <strong>次数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>plants = [2,2,3,3], capacityA = 5, capacityB = 5
<strong>输出：</strong>1
<strong>解释：</strong>
- 最初，Alice 和 Bob 的水罐中各有 5 单元水。
- Alice 给植物 0 浇水，Bob 给植物 3 浇水。
- Alice 和 Bob 现在分别剩下 3 单元和 2 单元水。
- Alice 有足够的水给植物 1 ，所以她直接浇水。Bob 的水不够给植物 2 ，所以他先重新装满水，再浇水。
所以，两人浇灌所有植物过程中重新灌满水罐的次数 = 0 + 0 + 1 + 0 = 1 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>plants = [2,2,3,3], capacityA = 3, capacityB = 4
<strong>输出：</strong>2
<strong>解释：</strong>
- 最初，Alice 的水罐中有 3 单元水，Bob 的水罐中有 4 单元水。
- Alice 给植物 0 浇水，Bob 给植物 3 浇水。
- Alice 和 Bob 现在都只有 1 单元水，并分别需要给植物 1 和植物 2 浇水。
- 由于他们的水量均不足以浇水，所以他们重新灌满水罐再进行浇水。
所以，两人浇灌所有植物过程中重新灌满水罐的次数 = 0 + 1 + 1 + 0 = 2 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>plants = [5], capacityA = 10, capacityB = 8
<strong>输出：</strong>0
<strong>解释：</strong>
- 只有一株植物
- Alice 的水罐有 10 单元水，Bob 的水罐有 8 单元水。因此 Alice 的水罐中水更多，她会给这株植物浇水。
所以，两人浇灌所有植物过程中重新灌满水罐的次数 = 0 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == plants.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= plants[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>max(plants[i]) &lt;= capacityA, capacityB &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 模拟

> **思考**
>
> Alice 与 Bob 分别从两端走向中间，每人浇到一株植物前必须保证罐中水量足够，否则先灌满再浇。过程由位置唯一确定，没有分枝决策，直接模拟即可。
>
> $n\le 10^5$，每人至多经过 $O(n)$ 株植物，用双指针相向移动并维护当前水量 $a$、 $b$，即可在线性时间内统计灌满次数。
>
> 当两指针相遇时，剩余的一株由当前水量较多者浇；若二者都不足则再灌满一次。相遇之前各自独立判断并扣减水量。

我们用两个变量 $a$ 和 $b$ 分别表示 Alice 和 Bob 的水量，初始时 $a = \textit{capacityA}$, $b = \textit{capacityB}$。然后用两个指针 $i$ 和 $j$ 分别指向植物数组的头尾，然后模拟 Alice 和 Bob 从两端向中间浇水的过程。

当 $i < j$ 时，我们分别判断 Alice 和 Bob 的水量是否足够浇水，如果不够，我们就重新灌满水罐。然后更新 $a$ 和 $b$ 的水量，同时移动指针 $i$ 和 $j$。最后我们还需要判断 $i$ 和 $j$ 是否相等，如果相等，我们还需要判断 $\max(a, b)$ 是否小于植物的水量，如果小于，我们需要再次重新灌满水罐。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是植物数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers + Simulation

> **Thinking**
>
> Alice and Bob walk from opposite ends. Before watering a plant each must have enough water, otherwise they refill first. The walk is uniquely determined, so simulation is enough.
>
> With $n\le 10^5$ each person visits $O(n)$ plants. Two pointers and current volumes $a$, $b$ count refills in linear time.
>
> When the pointers meet, the last plant is watered by whoever currently holds more; if both fall short, one extra refill is needed. Before they meet, each side refills and subtracts independently.

We use two variables $a$ and $b$ to represent the amount of water Alice and Bob have, initially $a = \textit{capacityA}$, $b = \textit{capacityB}$. Then we use two pointers $i$ and $j$ to point to the head and tail of the plant array, and simulate the process of Alice and Bob watering from both ends to the middle.

When $i < j$, we judge whether Alice and Bob have enough water to water the plants. If not, we refill the watering cans. Then we update the amount of water $a$ and $b$, and move the pointers $i$ and $j$. Finally, we need to judge whether $i$ and $j$ are equal. If they are equal, we need to judge whether $\max(a, b)$ is less than the amount of water the plant needs. If it is less, we need to refill the watering cans again.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the plant array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化双指针 i=0、j=n-1, 水量 a、b 与 ans=0"]) --> A{"比较指针 i 与 j?"}
    A -->|"i 小于 j"| B["若水量不足各自灌满并 ans++, 扣减对应植物耗水"]
    B --> C["指针相向移动 i++, j--"]
    C --> A
    A -->|"i 等于 j"| D{"max(a, b) 小于 plants[i]?"}
    D -->|"是"| E["灌水一次 ans++"]
    D -->|"否"| Z(["返回总灌满次数 ans"])
    E --> Z
    A -->|"i 大于 j"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2105 Watering Plants II.js](./2105%20Watering%20Plants%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/watering-plants-ii/description/
 */

/**
 * @param {number[]} plants
 * @param {number} capacityA
 * @param {number} capacityB
 * @return {number}
 */
function minimumRefill(plants, capacityA, capacityB) {
    let [a, b] = [
        capacityA,
        capacityB
    ];
    let ans = 0;
    let [i, j] = [
        0,
        plants.length - 1
    ];
    for(; i < j; ++i, --j){
        if (a < plants[i]) {
            ++ans;
            a = capacityA;
        }
        a -= plants[i];
        if (b < plants[j]) {
            ++ans;
            b = capacityB;
        }
        b -= plants[j];
    }
    ans += i === j && Math.max(a, b) < plants[i] ? 1 : 0;
    return ans;
}
```

### Go

> 源码：[2105 Watering Plants II.go](./2105%20Watering%20Plants%20II.go)

```go
// @desc see:https://leetcode.com/problems/watering-plants-ii/description/

func minimumRefill(plants []int, capacityA int, capacityB int) (ans int) {
	a, b := capacityA, capacityB
	i, j := 0, len(plants)-1
	for ; i < j; i, j = i+1, j-1 {
		if a < plants[i] {
			ans++
			a = capacityA
		}
		a -= plants[i]
		if b < plants[j] {
			ans++
			b = capacityB
		}
		b -= plants[j]
	}
	if i == j && max(a, b) < plants[i] {
		ans++
	}
	return
}
```

### Rust

> 源码：[2105 Watering Plants II.rs](./2105%20Watering%20Plants%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/watering-plants-ii/description/

impl Solution {
    pub fn minimum_refill(plants: Vec<i32>, capacity_a: i32, capacity_b: i32) -> i32 {
        let mut a = capacity_a;
        let mut b = capacity_b;
        let mut ans = 0;
        let mut i = 0;
        let mut j = plants.len() - 1;

        while i < j {
            if a < plants[i] {
                ans += 1;
                a = capacity_a;
            }
            a -= plants[i];

            if b < plants[j] {
                ans += 1;
                b = capacity_b;
            }
            b -= plants[j];

            i += 1;
            j -= 1;
        }

        if i == j && a.max(b) < plants[i] {
            ans += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2105](https://leetcode.cn/problems/watering-plants-ii/description/) · [LeetCode #2105](https://leetcode.com/problems/watering-plants-ii/description/)。
