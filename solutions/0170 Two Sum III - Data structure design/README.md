# [170. 两数之和 III - 数据结构设计 (Two Sum III - Data structure design) 🔒](https://leetcode.cn/problems/two-sum-iii-data-structure-design/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`双指针`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/two-sum-iii-data-structure-design/description/) · [LeetCode 英文题面](https://leetcode.com/problems/two-sum-iii-data-structure-design/description/) | 源码：[JavaScript](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.js) · [Go](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.go) · [Rust](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.rs)

## 题目描述

<p>设计一个接收整数流的数据结构，该数据结构支持检查是否存在两数之和等于特定值。</p>

<p>实现 <code>TwoSum</code> 类：</p>

<ul>
	<li><code>TwoSum()</code> 使用空数组初始化 <code>TwoSum</code> 对象</li>
	<li><code>void add(int number)</code> 向数据结构添加一个数 <code>number</code></li>
	<li><code>boolean find(int value)</code> 寻找数据结构中是否存在一对整数，使得两数之和与给定的值相等。如果存在，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["TwoSum", "add", "add", "add", "find", "find"]
[[], [1], [3], [5], [4], [7]]
<strong>输出：</strong>
[null, null, null, null, true, false]

<strong>解释：</strong>
TwoSum twoSum = new TwoSum();
twoSum.add(1);   // [] --&gt; [1]
twoSum.add(3);   // [1] --&gt; [1,3]
twoSum.add(5);   // [1,3] --&gt; [1,3,5]
twoSum.find(4);  // 1 + 3 = 4，返回 true
twoSum.find(7);  // 没有两个整数加起来等于 7 ，返回 false</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>5</sup> &lt;= number &lt;= 10<sup>5</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= value &lt;= 2<sup>31</sup> - 1</code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>add</code> 和 <code>find</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 要支持随时加数，并查询是否存在和为给定值的两数。最多 $10^4$ 次调用。若每次 $\textit{find}$ 都排序再双指针，加数会打乱顺序。用哈希表记下每个数的出现次数： $\textit{add}$ 为 $O(1)$； $\textit{find}$ 枚举 $x$ 查 $\textit{value}-x$，注意 $x$ 与 $\textit{value}-x$ 相同时次数至少为 $2$。

我们用哈希表 `cnt` 存储数字出现的次数。

调用 $\textit{add}$ 方法时，将数字 `number` 的出现次数加一。

调用 $\textit{find}$ 方法时，遍历哈希表 `cnt`，对于每个键 `x`，判断 `value - x` 是否也是哈希表 `cnt` 的键，如果是，判断 `x` 是否等于 `value - x`，如果不等，说明找到了一对和为 $\textit{value}$ 的数字，返回 `true`；如果等，判断 `x` 的出现次数是否大于 `1`，如果大于 `1`，说明找到了一对和为 $\textit{value}$ 的数字，返回 `true`；如果小于等于 `1`，说明没有找到一对和为 $\textit{value}$ 的数字，继续遍历哈希表 `cnt`，如果遍历结束都没有找到，返回 `false`。

时间复杂度：

- $\textit{add}$ 方法的时间复杂度为 $O(1)$；
- $\textit{find}$ 方法的时间复杂度为 $O(n)$。

空间复杂度 $O(n)$。其中 $n$ 为哈希表 $\textit{cnt}$ 的大小。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Support adding numbers and querying whether two of them sum to a value. At most $10^4$ calls. Sorting on every $\textit{find}$ is undone by later adds. A frequency map makes $\textit{add}$ $O(1)$; $\textit{find}$ tries each $x$ and looks up $\textit{value}-x$, requiring count at least $2$ when $x$ equals $\textit{value}-x$.

We use a hash table `cnt` to store the count of each number.

When the $\textit{add}$ method is called, we increment the count of the number `number`.

When the $\textit{find}$ method is called, we iterate over the hash table `cnt`. For each key `x`, we check if `value - x` is also a key in the hash table `cnt`. If it is, we check if `x` is equal to `value - x`. If they are not equal, it means we have found a pair of numbers whose sum is $\textit{value}$, and we return `true`. If they are equal, we check if the count of `x` is greater than `1`. If it is, it means we have found a pair of numbers whose sum is $\textit{value}$, and we return `true`. If it is less than or equal to `1`, it means we have not found a pair of numbers whose sum is $\textit{value}$, and we continue to iterate over the hash table `cnt`. If we have not found a pair after the iteration, we return `false`.

Time complexity:

- The time complexity of the $\textit{add}$ method is $O(1)$.
- The time complexity of the $\textit{find}$ method is $O(n)$.

The space complexity is $O(n)$, where $n$ is the size of the hash table $\textit{cnt}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收 add 或 find 调用"]) --> A{"操作类型?"}
    A -->|"add(num)"| B["哈希表 cnt[num] 计数加 1"]
    A -->|"find(val)"| C["遍历 cnt 中的每个键 x, 算 y = val - x"]
    C --> D{"cnt 含 y 且满足 x ≠ y 或 cnt[x] ≥ 2?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F{"是否遍历完 cnt?"}
    F -->|"否"| C
    F -->|"是"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[170 Two Sum III - Data structure design.js](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/two-sum-iii-data-structure-design/description/
 */

class TwoSum {
    cnt = new Map();
    constructor(){}
    add(number) {
        this.cnt.set(number, (this.cnt.get(number) || 0) + 1);
    }
    find(value) {
        for (const [x, v] of this.cnt){
            const y = value - x;
            if (this.cnt.has(y) && (x !== y || v > 1)) {
                return true;
            }
        }
        return false;
    }
}
```

### Go

> 源码：[170 Two Sum III - Data structure design.go](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.go)

```go
// @desc see:https://leetcode.com/problems/two-sum-iii-data-structure-design/description/

type TwoSum struct {
	cnt map[int]int
}

func Constructor() TwoSum {
	return TwoSum{map[int]int{}}
}

func (this *TwoSum) Add(number int) {
	this.cnt[number] += 1
}

func (this *TwoSum) Find(value int) bool {
	for x, v := range this.cnt {
		y := value - x
		if _, ok := this.cnt[y]; ok && (x != y || v > 1) {
			return true
		}
	}
	return false
}

/**
 * Your TwoSum object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Add(number);
 * param_2 := obj.Find(value);
 */
```

### Rust

> 源码：[170 Two Sum III - Data structure design.rs](./170%20Two%20Sum%20III%20-%20Data%20structure%20design.rs)

```rust
// @desc see:https://leetcode.com/problems/two-sum-iii-data-structure-design/description/

use std::collections::HashMap;
use std::i32;

#[derive(Default)]
struct TwoSum {
    numbers: HashMap<i32, usize>,
    max: i32,
    min: i32,
}

impl TwoSum {
    fn new() -> Self {
        TwoSum {
            numbers: HashMap::new(),
            max: i32::MIN,
            min: i32::MAX,
        }
    }

    fn add(&mut self, number: i32) {
        self.max = i32::max(self.max, number << 1);
        self.min = i32::min(self.min, number << 1);
        self.numbers
            .insert(number, self.numbers.get(&number).unwrap_or(&0) + 1);
    }

    fn find(&self, value: i32) -> bool {
        if value < self.min || value > self.max {
            return false;
        }
        for (&a, &v) in &self.numbers {
            let b = value - a;
            if a == b && v == 2 {
                return true;
            }
            if a != b && self.numbers.contains_key(&b) {
                return true;
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #170](https://leetcode.cn/problems/two-sum-iii-data-structure-design/description/) · [LeetCode #170](https://leetcode.com/problems/two-sum-iii-data-structure-design/description/)。
