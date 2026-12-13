# [2043. 简易银行系统 (Simple Bank System)](https://leetcode.cn/problems/simple-bank-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/simple-bank-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/simple-bank-system/description/) | 源码：[JavaScript](./2043%20Simple%20Bank%20System.js) · [Go](./2043%20Simple%20Bank%20System.go) · [Rust](./2043%20Simple%20Bank%20System.rs)

## 题目描述

<p>你的任务是为一个很受欢迎的银行设计一款程序，以自动化执行所有传入的交易（转账，存款和取款）。银行共有 <code>n</code> 个账户，编号从 <code>1</code> 到 <code>n</code> 。每个账号的初始余额存储在一个下标从 <strong>0</strong> 开始的整数数组 <code>balance</code>&nbsp;中，其中第 <code>(i + 1)</code> 个账户的初始余额是 <code>balance[i]</code> 。</p>

<p>请你执行所有 <strong>有效的</strong> 交易。如果满足下面全部条件，则交易 <strong>有效</strong> ：</p>

<ul>
	<li>指定的账户编号在 <code>1</code> 和 <code>n</code> 之间，且</li>
	<li>取款或者转账需要的钱的总数 <strong>小于或者等于</strong> 账户余额。</li>
</ul>

<p>实现 <code>Bank</code> 类：</p>

<ul>
	<li><code>Bank(long[] balance)</code> 使用下标从 <strong>0</strong> 开始的整数数组 <code>balance</code> 初始化该对象。</li>
	<li><code>boolean transfer(int account1, int account2, long money)</code> 从编号为&nbsp;<code>account1</code> 的账户向编号为 <code>account2</code> 的账户转帐 <code>money</code> 美元。如果交易成功，返回 <code>true</code> ，否则，返回 <code>false</code> 。</li>
	<li><code>boolean deposit(int account, long money)</code> 向编号为&nbsp;<code>account</code> 的账户存款 <code>money</code> 美元。如果交易成功，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>boolean withdraw(int account, long money)</code> 从编号为 <code>account</code> 的账户取款 <code>money</code> 美元。如果交易成功，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>：
["Bank", "withdraw", "transfer", "deposit", "transfer", "withdraw"]
[[[10, 100, 20, 50, 30]], [3, 10], [5, 1, 20], [5, 20], [3, 4, 15], [10, 50]]
<strong>输出：</strong>
[null, true, true, true, false, false]

<strong>解释：</strong>
Bank bank = new Bank([10, 100, 20, 50, 30]);
bank.withdraw(3, 10);    // 返回 true ，账户 3 的余额是 $20 ，所以可以取款 $10 。
                         // 账户 3 余额为 $20 - $10 = $10 。
bank.transfer(5, 1, 20); // 返回 true ，账户 5 的余额是 $30 ，所以可以转账 $20 。
                         // 账户 5 的余额为 $30 - $20 = $10 ，账户 1 的余额为 $10 + $20 = $30 。
bank.deposit(5, 20);     // 返回 true ，可以向账户 5 存款 $20 。
                         // 账户 5 的余额为 $10 + $20 = $30 。
bank.transfer(3, 4, 15); // 返回 false ，账户 3 的当前余额是 $10 。
                         // 所以无法转账 $15 。
bank.withdraw(10, 50);   // 返回 false ，交易无效，因为账户 10 并不存在。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == balance.length</code></li>
	<li><code>1 &lt;= n, account, account1, account2 &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= balance[i], money &lt;= 10<sup>12</sup></code></li>
	<li><code>transfer</code>, <code>deposit</code>, <code>withdraw</code> 三个函数，<strong>每个</strong> 最多调用 <code>10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 账户数与单次金额范围大，但每笔操作只改一两个余额。用数组按下标存余额，编号从 $1$ 起故访问 $\textit{account}-1$。
>
> 转账、取款先判编号合法且余额足够；存款只判编号。各操作 $O(1)$。

我们可以使用一个数组 $\textit{balance}$ 来存储每个账户的余额。对于每个操作，我们只需要根据题目要求进行相应的判断和更新即可。

对于 $\textit{transfer}$ 操作，我们需要检查账户编号是否合法以及账户余额是否足够，如果满足条件则进行转账操作。

对于 $\textit{deposit}$ 操作，我们只需要检查账户编号是否合法，然后进行存款操作。

对于 $\textit{withdraw}$ 操作，我们需要检查账户编号是否合法以及账户余额是否足够，如果满足条件则进行取款操作。

以上每个操作的时间复杂度均为 $O(1)$，因此整体时间复杂度为 $O(q)$，其中 $q$ 是操作次数。空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> There are many accounts, yet each call touches one or two balances. Store them in an array; account numbers are $1$-based so we index $\textit{account}-1$.
>
> Transfer and withdraw check bounds and funds; deposit only checks the id. Every operation is $O(1)$.

We can use an array $\textit{balance}$ to store the balance of each account. For each operation, we simply perform the required checks and updates according to the problem statement.

For the $\textit{transfer}$ operation, we need to check whether the account numbers are valid and whether the balance is sufficient. If the conditions are met, we perform the transfer.

For the $\textit{deposit}$ operation, we only need to check whether the account number is valid, and then perform the deposit.

For the $\textit{withdraw}$ operation, we need to check whether the account number is valid and whether the balance is sufficient. If the conditions are met, we perform the withdrawal.

Each operation has a time complexity of $O(1)$, so the overall time complexity is $O(q)$, where $q$ is the number of operations. The space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化账户余额数组 balance"]) --> A{"判断交易指令"}
    A -->|"transfer"| B{"两账户有效且转出余额足够?"}
    A -->|"deposit"| C{"账户有效?"}
    A -->|"withdraw"| D{"账户有效且余额足够?"}
    B -->|"是"| E["扣减转出账户并增加转入账户, 返回 true"]
    C -->|"是"| F["对应账户增加金额, 返回 true"]
    D -->|"是"| G["对应账户扣减金额, 返回 true"]
    B -->|"否"| Z(["返回 false"])
    C -->|"否"| Z
    D -->|"否"| Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2043 Simple Bank System.js](./2043%20Simple%20Bank%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/simple-bank-system/description/
 */

/**
 * @param {number[]} balance
 */
class Bank {
    balance;
    constructor(balance){
        this.balance = balance;
    }
    transfer(account1, account2, money) {
        if (account1 > this.balance.length || account2 > this.balance.length || money > this.balance[account1 - 1]) return false;
        this.balance[account1 - 1] -= money;
        this.balance[account2 - 1] += money;
        return true;
    }
    deposit(account, money) {
        if (account > this.balance.length) return false;
        this.balance[account - 1] += money;
        return true;
    }
    withdraw(account, money) {
        if (account > this.balance.length || money > this.balance[account - 1]) {
            return false;
        }
        this.balance[account - 1] -= money;
        return true;
    }
}
```

### Go

> 源码：[2043 Simple Bank System.go](./2043%20Simple%20Bank%20System.go)

```go
// @desc see:https://leetcode.com/problems/simple-bank-system/description/

type Bank struct {
	balance []int64
	n       int
}

func Constructor(balance []int64) Bank {
	return Bank{balance, len(balance)}
}

func (this *Bank) Transfer(account1 int, account2 int, money int64) bool {
	if account1 > this.n || account2 > this.n || this.balance[account1-1] < money {
		return false
	}
	this.balance[account1-1] -= money
	this.balance[account2-1] += money
	return true
}

func (this *Bank) Deposit(account int, money int64) bool {
	if account > this.n {
		return false
	}
	this.balance[account-1] += money
	return true
}

func (this *Bank) Withdraw(account int, money int64) bool {
	if account > this.n || this.balance[account-1] < money {
		return false
	}
	this.balance[account-1] -= money
	return true
}

/**
 * Your Bank object will be instantiated and called as such:
 * obj := Constructor(balance);
 * param_1 := obj.Transfer(account1,account2,money);
 * param_2 := obj.Deposit(account,money);
 * param_3 := obj.Withdraw(account,money);
 */
```

### Rust

> 源码：[2043 Simple Bank System.rs](./2043%20Simple%20Bank%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/simple-bank-system/description/

struct Bank {
    balance: Vec<i64>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl Bank {
    fn new(balance: Vec<i64>) -> Self {
        Bank { balance }
    }

    fn transfer(&mut self, account1: i32, account2: i32, money: i64) -> bool {
        let (account1, account2, n) = (account1 as usize, account2 as usize, self.balance.len());
        if n < account1 || n < account2 {
            return false;
        }
        if self.balance[account1 - 1] < money {
            return false;
        }
        self.balance[account1 - 1] -= money;
        self.balance[account2 - 1] += money;
        true
    }

    fn deposit(&mut self, account: i32, money: i64) -> bool {
        let (account, n) = (account as usize, self.balance.len());
        if n < account {
            return false;
        }
        self.balance[account - 1] += money;
        true
    }

    fn withdraw(&mut self, account: i32, money: i64) -> bool {
        let (account, n) = (account as usize, self.balance.len());
        if n < account {
            return false;
        }
        if self.balance[account - 1] < money {
            return false;
        }
        self.balance[account - 1] -= money;
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2043](https://leetcode.cn/problems/simple-bank-system/description/) · [LeetCode #2043](https://leetcode.com/problems/simple-bank-system/description/)。
