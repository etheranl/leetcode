# [2241. 设计一个 ATM 机器 (Design an ATM Machine)](https://leetcode.cn/problems/design-an-atm-machine/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`设计`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/design-an-atm-machine/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-an-atm-machine/description/) | 源码：[JavaScript](./2241%20Design%20an%20ATM%20Machine.js) · [Go](./2241%20Design%20an%20ATM%20Machine.go) · [Rust](./2241%20Design%20an%20ATM%20Machine.rs)

## 题目描述

<p>一个 ATM 机器，存有&nbsp;<code>5</code>&nbsp;种面值的钞票：<code>20</code>&nbsp;，<code>50</code>&nbsp;，<code>100</code>&nbsp;，<code>200</code>&nbsp;和&nbsp;<code>500</code>&nbsp;美元。初始时，ATM 机是空的。用户可以用它存或者取任意数目的钱。</p>

<p>取款时，机器会优先取 <b>较大</b>&nbsp;数额的钱。</p>

<ul>
	<li>比方说，你想取&nbsp;<code>$300</code>&nbsp;，并且机器里有&nbsp;<code>2</code>&nbsp;张 <code>$50</code>&nbsp;的钞票，<code>1</code>&nbsp;张&nbsp;<code>$100</code>&nbsp;的钞票和<code>1</code>&nbsp;张&nbsp;<code>$200</code>&nbsp;的钞票，那么机器会取出&nbsp;<code>$100</code> 和&nbsp;<code>$200</code>&nbsp;的钞票。</li>
	<li>但是，如果你想取&nbsp;<code>$600</code>&nbsp;，机器里有&nbsp;<code>3</code>&nbsp;张&nbsp;<code>$200</code>&nbsp;的钞票和<code>1</code>&nbsp;张&nbsp;<code>$500</code>&nbsp;的钞票，那么取款请求会被拒绝，因为机器会先取出&nbsp;<code>$500</code>&nbsp;的钞票，然后无法取出剩余的&nbsp;<code>$100</code>&nbsp;。注意，因为有&nbsp;<code>$500</code>&nbsp;钞票的存在，机器&nbsp;<strong>不能</strong>&nbsp;取&nbsp;<code>$200</code>&nbsp;的钞票。</li>
</ul>

<p>请你实现 ATM 类：</p>

<ul>
	<li><code>ATM()</code>&nbsp;初始化 ATM 对象。</li>
	<li><code>void deposit(int[] banknotesCount)</code>&nbsp;分别存入&nbsp;<code>$20</code>&nbsp;，<code>$50</code>，<code>$100</code>，<code>$200</code>&nbsp;和&nbsp;<code>$500</code>&nbsp;钞票的数目。</li>
	<li><code>int[] withdraw(int amount)</code>&nbsp;返回一个长度为&nbsp;<code>5</code>&nbsp;的数组，分别表示&nbsp;<code>$20</code>&nbsp;，<code>$50</code>，<code>$100</code>&nbsp;，<code>$200</code>&nbsp;和&nbsp;<code>$500</code>&nbsp;钞票的数目，并且更新 ATM 机里取款后钞票的剩余数量。如果无法取出指定数额的钱，请返回&nbsp;<code>[-1]</code>&nbsp;（这种情况下 <strong>不</strong>&nbsp;取出任何钞票）。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["ATM", "deposit", "withdraw", "deposit", "withdraw", "withdraw"]
[[], [[0,0,1,2,1]], [600], [[0,1,0,1,1]], [600], [550]]
<strong>输出：</strong>
[null, null, [0,0,1,0,1], null, [-1], [0,1,0,0,1]]

<strong>解释：</strong>
ATM atm = new ATM();
atm.deposit([0,0,1,2,1]); // 存入 1 张 $100 ，2 张 $200 和 1 张 $500 的钞票。
atm.withdraw(600);        // 返回 [0,0,1,0,1] 。机器返回 1 张 $100 和 1 张 $500 的钞票。机器里剩余钞票的数量为 [0,0,0,2,0] 。
atm.deposit([0,1,0,1,1]); // 存入 1 张 $50 ，1 张 $200 和 1 张 $500 的钞票。
                          // 机器中剩余钞票数量为 [0,1,0,3,1] 。
atm.withdraw(600);        // 返回 [-1] 。机器会尝试取出 $500 的钞票，然后无法得到剩余的 $100 ，所以取款请求会被拒绝。
                          // 由于请求被拒绝，机器中钞票的数量不会发生改变。
atm.withdraw(550);        // 返回 [0,1,0,0,1] ，机器会返回 1 张 $50 的钞票和 1 张 $500 的钞票。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>banknotesCount.length == 5</code></li>
	<li><code>0 &lt;= banknotesCount[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= amount &lt;= 10<sup>9</sup></code></li>
	<li><strong>总共</strong>&nbsp;最多有&nbsp;<code>5000</code>&nbsp;次&nbsp;<code>withdraw</code> 和&nbsp;<code>deposit</code>&nbsp;的调用。</li>
	<li><span style="">函数 </span><code>withdraw</code> 和&nbsp;<code>deposit</code>&nbsp;至少各有 <strong>一次&nbsp;</strong>调用。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 面额只有五种，存取调用合计 $5000$ 次，金额可达 $10^9$。按张模拟每一种组合不可行，题目要求尽量用大面额，这正是贪心取整。
>
> 用长度为 $5$ 的数组记下库存。存款按位累加。取款从 $500$ 到 $20$ 依次取 $\min(\lfloor \textit{amount}/d_i \rfloor, \textit{cnt}[i])$ 张；若最后仍有余额则整笔失败且不改库存，否则再扣减。面额数是常数，单次 $O(1)$。

我们用一个数组 $d$ 记录钞票面额，用一个数组 $\textit{cnt}$ 记录每种面额的钞票数量。

对于 $\textit{deposit}$ 操作，我们只需要将对应面额的钞票数量加上即可。时间复杂度 $O(1)$。

对于 $\textit{withdraw}$ 操作，我们从大到小枚举每种面额的钞票，取出尽可能多且不超过 $\textit{amount}$ 的钞票，然后将 $\textit{amount}$ 减去取出的钞票面额之和，如果最后 $\textit{amount}$ 仍大于 $0$，说明无法取出 $\textit{amount}$ 的钞票，返回 $-1$ 即可。否则，返回取出的钞票数量即可。时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> There are five denominations, up to $5000$ operations, and amounts up to $10^9$. Searching combinations is impossible; the machine must prefer larger bills, which is greedy division.
>
> A length-$5$ array stores the stock. Deposits add in place. Withdrawals take $\min(\lfloor \textit{amount}/d_i \rfloor, \textit{cnt}[i])$ of each bill from $500$ down to $20$. If any amount remains the request fails and the stock is left untouched; otherwise the counts are subtracted.

We use an array $d$ to record the denominations of the bills and an array $\textit{cnt}$ to record the number of bills for each denomination.

For the $\textit{deposit}$ operation, we simply add the number of bills to the corresponding denomination. The time complexity is $O(1)$.

For the $\textit{withdraw}$ operation, we enumerate the bills from largest to smallest denomination, taking out as many bills as possible without exceeding $\textit{amount}$. We then subtract the total value of the withdrawn bills from $\textit{amount}$. If $\textit{amount}$ is still greater than $0$ at the end, it means we cannot withdraw the requested amount, and we return $-1$. Otherwise, we return the number of withdrawn bills. The time complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化面额 d 与库存 cnt[5]"]) --> A{"操作类型?"}
    A -->|"deposit"| B["按面额索引累加库存 cnt[i]"]
    B --> Z1(["完成存款"])
    A -->|"withdraw"| C["从 500 到 20 贪心取整张数"]
    C --> D{"剩余金额为 0?"}
    D -->|"是"| E["按所取张数扣减 cnt 并返回 ans"]
    D -->|"否"| F(["保留原库存并返回 [-1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2241 Design an ATM Machine.js](./2241%20Design%20an%20ATM%20Machine.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-an-atm-machine/description/
 */

const d = [
    20,
    50,
    100,
    200,
    500
];
const m = d.length;
class ATM {
    cnt;
    constructor(){
        this.cnt = Array(m).fill(0);
    }
    deposit(banknotesCount) {
        for(let i = 0; i < banknotesCount.length; ++i){
            this.cnt[i] += banknotesCount[i];
        }
    }
    withdraw(amount) {
        const ans = Array(m).fill(0);
        for(let i = m - 1; i >= 0; --i){
            ans[i] = Math.min(Math.floor(amount / d[i]), this.cnt[i]);
            amount -= ans[i] * d[i];
        }
        if (amount > 0) {
            return [
                -1
            ];
        }
        for(let i = 0; i < m; ++i){
            this.cnt[i] -= ans[i];
        }
        return ans;
    }
}
```

### Go

> 源码：[2241 Design an ATM Machine.go](./2241%20Design%20an%20ATM%20Machine.go)

```go
// @desc see:https://leetcode.com/problems/design-an-atm-machine/description/

var d = [...]int{20, 50, 100, 200, 500}

const m = len(d)

type ATM [m]int

func Constructor() ATM {
	return ATM{}
}

func (this *ATM) Deposit(banknotesCount []int) {
	for i, x := range banknotesCount {
		this[i] += x
	}
}

func (this *ATM) Withdraw(amount int) []int {
	ans := make([]int, m)
	for i := m - 1; i >= 0; i-- {
		ans[i] = min(amount/d[i], this[i])
		amount -= ans[i] * d[i]
	}
	if amount > 0 {
		return []int{-1}
	}
	for i, x := range ans {
		this[i] -= x
	}
	return ans
}

/**
 * Your ATM object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Deposit(banknotesCount);
 * param_2 := obj.Withdraw(amount);
 */
```

### Rust

> 源码：[2241 Design an ATM Machine.rs](./2241%20Design%20an%20ATM%20Machine.rs)

```rust
// @desc see:https://leetcode.com/problems/design-an-atm-machine/description/

#[expect(clippy::struct_field_names, clippy::upper_case_acronyms, reason = "optimal")]
pub struct ATM {
    count_20: u32,
    count_50: u32,
    count_100: u32,
    count_200: u32,
    count_500: u32,
}

impl ATM {
    fn new() -> Self {
        Self {
            count_20: 0,
            count_50: 0,
            count_100: 0,
            count_200: 0,
            count_500: 0,
        }
    }

    fn deposit(&mut self, banknotes_count: Vec<i32>) {
        let [count_20, count_50, count_100, count_200, count_500] = banknotes_count.try_into().ok().unwrap();

        self.count_20 += count_20.cast_unsigned();
        self.count_50 += count_50.cast_unsigned();
        self.count_100 += count_100.cast_unsigned();
        self.count_200 += count_200.cast_unsigned();
        self.count_500 += count_500.cast_unsigned();
    }

    fn withdraw(&mut self, amount: i32) -> Vec<i32> {
        let mut amount = amount.cast_unsigned();

        let count_500 = (amount / 500).min(self.count_500);

        amount -= 500 * count_500;

        let count_200 = (amount / 200).min(self.count_200);

        amount -= 200 * count_200;

        let count_100 = (amount / 100).min(self.count_100);

        amount -= 100 * count_100;

        let count_50 = (amount / 50).min(self.count_50);

        amount -= 50 * count_50;

        let count_20 = (amount / 20).min(self.count_20);

        amount -= 20 * count_20;

        if amount == 0 {
            self.count_20 -= count_20;
            self.count_50 -= count_50;
            self.count_100 -= count_100;
            self.count_200 -= count_200;
            self.count_500 -= count_500;

            vec![
                count_20 as _,
                count_50 as _,
                count_100 as _,
                count_200 as _,
                count_500 as _,
            ]
        } else {
            vec![-1]
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2241](https://leetcode.cn/problems/design-an-atm-machine/description/) · [LeetCode #2241](https://leetcode.com/problems/design-an-atm-machine/description/)。
