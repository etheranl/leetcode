# [1599. 经营摩天轮的最大利润 (Maximum Profit of Operating a Centennial Wheel)](https://leetcode.cn/problems/maximum-profit-of-operating-a-centennial-wheel/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profit-of-operating-a-centennial-wheel/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/) | 源码：[JavaScript](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.js) · [Go](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.go) · [Rust](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.rs)

## 题目描述

<p>你正在经营一座摩天轮，该摩天轮共有 <strong>4 个座舱</strong> ，每个座舱<strong> 最多可以容纳 4 位游客</strong> 。你可以 <strong>逆时针</strong>&nbsp;轮转座舱，但每次轮转都需要支付一定的运行成本 <code>runningCost</code> 。</p>

<p>给你一个长度为 <code>n</code> 的数组 <code>customers</code> ， <code>customers[i]</code> 是在第 <code>i</code> 次轮转（下标从 0 开始）之前到达的新游客的数量。这也意味着你必须在新游客到来前轮转 <code>i</code> 次。<strong>如果有座舱空闲就不能让游客等待。</strong>每位游客在登上离地面最近的座舱前都会支付登舱成本 <code>boardingCost</code> ，一旦该座舱再次抵达地面，他们就会离开座舱结束游玩。</p>

<p>你可以随时停下摩天轮，即便是 <strong>在服务所有游客之前</strong> 。如果你决定停止运营摩天轮，为了保证所有游客安全着陆，<strong>将免费进行</strong><strong>所有后续轮转</strong>&nbsp;。注意，如果有超过 4 位游客在等摩天轮，那么只有 4 位游客可以登上摩天轮，其余的需要等待 <strong>下一次轮转</strong> 。</p>

<p>返回最大化利润所需执行的 <strong>最小轮转次数</strong> 。 如果不存在利润为正的方案，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/wheeldiagram12.png" /></p>

<pre>
<strong>输入：</strong>customers = [8,3], boardingCost = 5, runningCost = 6
<strong>输出：</strong>3
<strong>解释：</strong>座舱上标注的数字是该座舱的当前游客数。
1. 8 位游客抵达，4 位登舱，4 位等待下一舱，摩天轮轮转。当前利润为 4 * $5 - 1 * $6 = $14 。
2. 3 位游客抵达，4 位在等待的游客登舱，其他 3 位等待，摩天轮轮转。当前利润为 8 * $5 - 2 * $6 = $28 。
3. 最后 3 位游客登舱，摩天轮轮转。当前利润为 11 * $5 - 3 * $6 = $37 。
轮转 3 次得到最大利润，最大利润为 $37 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>customers = [10,9,6], boardingCost = 6, runningCost = 4
<strong>输出：</strong>7
<strong>解释：</strong>
1. 10 位游客抵达，4 位登舱，6 位等待下一舱，摩天轮轮转。当前利润为 4 * $6 - 1 * $4 = $20 。
2. 9 位游客抵达，4 位登舱，11 位等待（2 位是先前就在等待的，9 位新加入等待的），摩天轮轮转。当前利润为 8 * $6 - 2 * $4 = $40 。
3. 最后 6 位游客抵达，4 位登舱，13 位等待，摩天轮轮转。当前利润为 12 * $6 - 3 * $4 = $60 。
4. 4 位登舱，9 位等待，摩天轮轮转。当前利润为 * $6 - 4 * $4 = $80 。
5. 4 位登舱，5 位等待，摩天轮轮转。当前利润为 20 * $6 - 5 * $4 = $100 。
6. 4 位登舱，1 位等待，摩天轮轮转。当前利润为 24 * $6 - 6 * $4 = $120 。
7. 1 位登舱，摩天轮轮转。当前利润为 25 * $6 - 7 * $4 = $122 。
轮转 7 次得到最大利润，最大利润为$122 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>customers = [3,4,0,5,1], boardingCost = 1, runningCost = 92
<strong>输出：</strong>-1
<strong>解释：</strong>
1. 3 位游客抵达，3 位登舱，0 位等待，摩天轮轮转。当前利润为 3 * $1 - 1 * $92 = -$89 。
2. 4 位游客抵达，4 位登舱，0 位等待，摩天轮轮转。当前利润为 7 * $1 - 2 * $92 = -$177 。
3. 0 位游客抵达，0 位登舱，0 位等待，摩天轮轮转。当前利润为 7 * $1 - 3 * $92 = -$269 。
4. 5 位游客抵达，4 位登舱，1 位等待，摩天轮轮转。当前利润为 11 * $1 - 4 * $92 = -$357 。
5. 1 位游客抵达，2 位登舱，0 位等待，摩天轮轮转。当前利润为 13 * $1 - 5 * $92 = -$447 。
利润永不为正，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == customers.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= customers[i] &lt;= 50</code></li>
	<li><code>1 &lt;= boardingCost, runningCost &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 摩天轮每转一圈最多上 $4$ 人并扣除运转成本，求利润首次达到最大时的圈数。顾客分批到达，人数达 $10^5$，必须按圈模拟，不能跳过等待队列。
>
> 维护等待人数与累计利润：每圈并入新到达的人，上船 $\min(4,\textit{wait})$ 人，利润加上票价减去运转费。若当前利润严格更大则更新最佳圈数；队列与后续批次都空时停止。利润始终非正则返回 $-1$。

我们直接模拟摩天轮的轮转过程，每次轮转时，累加等待的游客以及新到达的游客，然后最多 $4$ 个人上船，更新等待的游客数和利润，记录最大利润与其对应的轮转次数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{customers}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each turn boards at most four people and pays a running cost; we want the first turn that attains the maximum profit. Customers arrive in batches of length up to $10^5$, so we must simulate every turn and cannot skip the waiting line.
>
> Keep the waiting count and the running profit: each turn adds new arrivals, boards $\min(4,\textit{wait})$ people, and updates profit. A strictly larger profit records the turn index. Stop when both the queue and the remaining batches are empty. If profit never goes positive, return $-1$.

We directly simulate the rotation process of the Ferris wheel. Each time it rotates, we add up the waiting customers and the newly arrived customers, then at most $4$ people get on the ride, update the number of waiting customers and profit, and record the maximum profit and its corresponding number of rotations.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{customers}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入客流 customers 与票价/运行成本"]) --> A["设 wait = 0，利润 t = 0，最大利润 mx = 0，ans = -1"]
    A --> B{"仍有等待游客 wait 大于 0 或新批次未到?"}
    B -->|"是"| C["并入当前批游客，每轮至多上船 4 人"]
    C --> D["更新 wait 与累计利润 t += 上船人数×票价 - 运行费"]
    D --> E{"当前利润 t 严格大于 mx?"}
    E -->|"是"| F["更新 mx = t，记录当前轮数 ans"]
    E -->|"否"| B
    F --> B
    B -->|"否"| Z(["返回 ans（未盈利则为 -1）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1599 Maximum Profit of Operating a Centennial Wheel.js](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/
 */

/**
 * @param {number[]} customers
 * @param {number} boardingCost
 * @param {number} runningCost
 * @return {number}
 */
function minOperationsMaxProfit(customers, boardingCost, runningCost) {
    let ans = -1;
    let [mx, t, wait, i] = [
        0,
        0,
        0,
        0
    ];
    while(wait > 0 || i < customers.length){
        wait += i < customers.length ? customers[i] : 0;
        let up = Math.min(4, wait);
        wait -= up;
        ++i;
        t += up * boardingCost - runningCost;
        if (t > mx) {
            mx = t;
            ans = i;
        }
    }
    return ans;
}
```

### Go

> 源码：[1599 Maximum Profit of Operating a Centennial Wheel.go](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/

func minOperationsMaxProfit(customers []int, boardingCost int, runningCost int) int {
	ans := -1
	t, mx := 0, 0
	wait, i := 0, 0
	for wait > 0 || i < len(customers) {
		if i < len(customers) {
			wait += customers[i]
		}
		up := min(4, wait)
		wait -= up
		t += up*boardingCost - runningCost
		i++
		if t > mx {
			mx = t
			ans = i
		}
	}
	return ans
}
```

### Rust

> 源码：[1599 Maximum Profit of Operating a Centennial Wheel.rs](./1599%20Maximum%20Profit%20of%20Operating%20a%20Centennial%20Wheel.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/

impl Solution {
    pub fn min_operations_max_profit(
        customers: Vec<i32>,
        boarding_cost: i32,
        running_cost: i32,
    ) -> i32 {
        let mut ans = -1;
        let mut mx = 0;
        let mut t = 0;
        let mut wait = 0;
        let mut i = 0;

        while wait > 0 || i < customers.len() {
            wait += if i < customers.len() { customers[i] } else { 0 };
            let up = std::cmp::min(4, wait);
            wait -= up;
            i += 1;
            t += up * boarding_cost - running_cost;

            if t > mx {
                mx = t;
                ans = i as i32;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1599](https://leetcode.cn/problems/maximum-profit-of-operating-a-centennial-wheel/description/) · [LeetCode #1599](https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/)。
