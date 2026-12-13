# [1169. 查询无效交易 (Invalid Transactions)](https://leetcode.cn/problems/invalid-transactions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/invalid-transactions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/invalid-transactions/description/) | 源码：[JavaScript](./1169%20Invalid%20Transactions.js) · [Go](./1169%20Invalid%20Transactions.go) · [Rust](./1169%20Invalid%20Transactions.rs)

## 题目描述

<p>如果出现下述两种情况，交易 <strong>可能无效</strong>：</p>

<ul>
	<li>交易金额超过<meta charset="UTF-8" />&nbsp;<code>$1000</code></li>
	<li>或者，它和&nbsp;<strong>另一个城市</strong>&nbsp;中 <strong>同名</strong> 的另一笔交易相隔不超过 <code>60</code> 分钟（包含 60 分钟整）</li>
</ul>

<p>给定字符串数组交易清单<meta charset="UTF-8" />&nbsp;<code>transaction</code>&nbsp;。每个交易字符串&nbsp;<code>transactions[i]</code>&nbsp;由一些用逗号分隔的值组成，这些值分别表示交易的名称，时间（以分钟计），金额以及城市。</p>

<p>返回&nbsp;<code>transactions</code>，返回可能无效的交易列表。你可以按 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>transactions = ["alice,20,800,mtv","alice,50,100,beijing"]
<strong>输出：</strong>["alice,20,800,mtv","alice,50,100,beijing"]
<strong>解释：</strong>第一笔交易是无效的，因为第二笔交易和它间隔不超过 60 分钟、名称相同且发生在不同的城市。同样，第二笔交易也是无效的。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>transactions = ["alice,20,800,mtv","alice,50,1200,mtv"]
<strong>输出：</strong>["alice,50,1200,mtv"]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>transactions = ["alice,20,800,mtv","bob,50,1200,mtv"]
<strong>输出：</strong>["bob,50,1200,mtv"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>transactions.length &lt;= 1000</code></li>
	<li>每笔交易&nbsp;<code>transactions[i]</code>&nbsp;按&nbsp;<code>"{name},{time},{amount},{city}"</code>&nbsp;的格式进行记录</li>
	<li>每个交易名称&nbsp;<code>{name}</code>&nbsp;和城市&nbsp;<code>{city}</code>&nbsp;都由小写英文字母组成，长度在&nbsp;<code>1</code>&nbsp;到&nbsp;<code>10</code>&nbsp;之间</li>
	<li>每个交易时间&nbsp;<code>{time}</code>&nbsp;由一些数字组成，表示一个&nbsp;<code>0</code>&nbsp;到&nbsp;<code>1000</code>&nbsp;之间的整数</li>
	<li>每笔交易金额&nbsp;<code>{amount}</code>&nbsp;由一些数字组成，表示一个&nbsp;<code>0</code> 到&nbsp;<code>2000</code>&nbsp;之间的整数</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 一笔交易无效当且仅当金额超过 $1000$，或同名不同城且时间差不超过 $60$。按姓名分组记录 $(\textit{time},\textit{city},\textit{index})$，新交易与同组已有记录比较即可标出双方。金额条件单独判定。 $n$ 不大，组内两两检查可接受。

遍历交易列表，对于每笔交易，如果金额大于 1000，或者同名且城市不同且时间间隔不超过 60 分钟，则将其加入答案。

具体地，我们使用哈希表 `d` 记录每个交易，其中键为交易名称，值为一个列表，列表中的每个元素为一个三元组 `(time, city, index)`，表示在 $\textit{time}$ 时刻在 $\textit{city}$ 城市进行了编号为 $\textit{index}$ 的交易。同时，我们使用哈希表 `idx` 记录答案中的交易编号。

遍历交易列表，对于每笔交易，我们首先将其加入哈希表 `d` 中，然后判断其金额是否大于 1000，如果是，则将其编号加入答案中。然后我们遍历哈希表 `d` 中的交易，如果交易名称相同且城市不同且时间间隔不超过 60 分钟，则将其编号加入答案中。

最后，我们遍历答案中的交易编号，将其对应的交易加入答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为交易列表的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Simulation

> **Thinking**
>
> A transaction is invalid iff the amount exceeds $1000$, or the same name appears in another city within $60$ minutes. Group $(\textit{time},\textit{city},\textit{index})$ by name and compare a new row with the group to mark both sides. The amount rule is separate. $n$ is small enough for pairwise checks inside a name.

We traverse the transaction list. For each transaction, if the amount is greater than 1000, or if the transaction has the same name but different cities and the time interval does not exceed 60 minutes, then add it to the answer.

Specifically, we use a hash table `d` to record each transaction, where the key is the transaction name, and the value is a list. Each element in the list is a tuple `(time, city, index)`, indicating that a transaction with the number $\textit{index}$ was conducted in the city $\textit{city}$ at the moment $\textit{time}$. At the same time, we use a hash table `idx` to record the transaction number in the answer.

We traverse the transaction list. For each transaction, we first add it to the hash table `d`, and then judge whether its amount is greater than 1000. If so, add its number to the answer. Then we traverse the transactions in the hash table `d`. If the transaction names are the same but the cities are different and the time interval does not exceed 60 minutes, add its number to the answer.

Finally, we traverse the transaction numbers in the answer and add the corresponding transactions to the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the transaction list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易字符串数组 transactions"]) --> A["解析每笔交易的 name, time, amount, city"]
    A --> B["按交易姓名分组或枚举比较每对交易"]
    B --> C{"金额大于 1000 或同名异城且时间差 ≤ 60?"}
    C -->|"是"| D["将该交易下标加入无效集合 invalid"]
    C -->|"否"| E["跳过当前交易"]
    D --> F{"检查完所有交易?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["收集无效集合对应原交易串返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1169 Invalid Transactions.js](./1169%20Invalid%20Transactions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/invalid-transactions/description/
 */

/**
 * @param {string[]} transactions
 * @return {string[]}
 */
var invalidTransactions = function(transactions) {
  const parsed = transactions.map(t => {
    const [name, time, amount, city] = t.split(',');
    return { name, time: Number(time), amount: Number(amount), city };
  });

  const invalid = new Set();

  for (let i = 0; i < parsed.length; i++) {
    const current = parsed[i];
    if (current.amount > 1000) {
      invalid.add(i);
    }

    for (let j = 0; j < parsed.length; j++) {
      const other = parsed[j];
      if (i !== j && current.name === other.name
          && Math.abs(current.time - other.time) <= 60 && current.city !== other.city) {
        invalid.add(i);
        invalid.add(j);
      }
    }
  }

  return [...invalid].map(index => transactions[index]);
};
```

### Go

> 源码：[1169 Invalid Transactions.go](./1169%20Invalid%20Transactions.go)

```go
// @desc see:https://leetcode.com/problems/invalid-transactions/description/

func invalidTransactions(transactions []string) (ans []string) {
	d := map[string][]tuple{}
	idx := map[int]bool{}
	for i, x := range transactions {
		e := strings.Split(x, ",")
		name := e[0]
		time, _ := strconv.Atoi(e[1])
		amount, _ := strconv.Atoi(e[2])
		city := e[3]
		d[name] = append(d[name], tuple{time, city, i})
		if amount > 1000 {
			idx[i] = true
		}
		for _, item := range d[name] {
			if city != item.city && abs(time-item.t) <= 60 {
				idx[i], idx[item.i] = true, true
			}
		}
	}
	for i := range idx {
		ans = append(ans, transactions[i])
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}

type tuple struct {
	t    int
	city string
	i    int
}
```

### Rust

> 源码：[1169 Invalid Transactions.rs](./1169%20Invalid%20Transactions.rs)

```rust
// @desc see:https://leetcode.com/problems/invalid-transactions/description/

use std::collections::{HashMap, VecDeque};

impl Solution {
    fn parse_transaction(transaction: &str) -> (&str, u16, u16, &str) {
        let mut iter = transaction.split(',');
        let name = iter.next().unwrap();
        let time = iter.next().unwrap().parse().unwrap();
        let amount = iter.next().unwrap().parse().unwrap();
        let city = iter.next().unwrap();

        (name, time, amount, city)
    }

    pub fn invalid_transactions(transactions: Vec<String>) -> Vec<String> {
        let mut accounts = HashMap::new();

        for transaction in transactions.iter().map(String::as_str) {
            let (name, time, amount, city) = Self::parse_transaction(transaction);

            accounts
                .entry(name)
                .and_modify(|transactions| Vec::push(transactions, (time, amount, city, transaction)))
                .or_insert_with(|| vec![(time, amount, city, transaction)]);
        }

        let mut result = Vec::new();
        let mut window = VecDeque::<(u16, &str, Option<&str>)>::new();

        for transactions in accounts.values_mut().map(Vec::as_mut_slice) {
            transactions.sort_unstable_by_key(|&(time, _, _, _)| time);

            for &(time, amount, city, transaction) in &*transactions {
                while let Some(&(front_time, _, _)) = window.front() {
                    if front_time + 60 < time {
                        window.pop_front();
                    } else {
                        break;
                    }
                }

                let mut different_city = false;

                for (_, prev_city, prev_transaction) in &mut window {
                    if *prev_city != city {
                        if let Some(prev_transaction) = prev_transaction.take() {
                            result.push(prev_transaction.to_string());
                        }

                        different_city = true;
                    }
                }

                window.push_back((
                    time,
                    city,
                    if amount > 1000 || different_city {
                        result.push(transaction.to_string());

                        None
                    } else {
                        Some(transaction)
                    },
                ));
            }

            window.clear();
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1169](https://leetcode.cn/problems/invalid-transactions/description/) · [LeetCode #1169](https://leetcode.com/problems/invalid-transactions/description/)。
