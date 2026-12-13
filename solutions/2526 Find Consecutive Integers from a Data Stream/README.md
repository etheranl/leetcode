# [2526. 找到数据流中的连续整数 (Find Consecutive Integers from a Data Stream)](https://leetcode.cn/problems/find-consecutive-integers-from-a-data-stream/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`哈希表`、`计数`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/find-consecutive-integers-from-a-data-stream/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/) | 源码：[JavaScript](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.js) · [Go](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.go) · [Rust](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.rs)

## 题目描述

<p>给你一个整数数据流，请你实现一个数据结构，检查数据流中最后&nbsp;<code>k</code>&nbsp;个整数是否 <strong>等于</strong> 给定值&nbsp;<code>value</code>&nbsp;。</p>

<p>请你实现&nbsp;<strong>DataStream</strong>&nbsp;类：</p>

<ul>
	<li><code>DataStream(int value, int k)</code>&nbsp;用两个整数 <code>value</code>&nbsp;和 <code>k</code>&nbsp;初始化一个空的整数数据流。</li>
	<li><code>boolean consec(int num)</code>&nbsp;将&nbsp;<code>num</code>&nbsp;添加到整数数据流。如果后 <code>k</code>&nbsp;个整数都等于&nbsp;<code>value</code>&nbsp;，返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。如果少于&nbsp;<code>k</code>&nbsp;个整数，条件不满足，所以也返回&nbsp;<code>false</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["DataStream", "consec", "consec", "consec", "consec"]
[[4, 3], [4], [4], [4], [3]]
<strong>输出：</strong>
[null, false, false, true, false]

<strong>解释：</strong>
DataStream dataStream = new DataStream(4, 3); // value = 4, k = 3 
dataStream.consec(4); // 数据流中只有 1 个整数，所以返回 False 。
dataStream.consec(4); // 数据流中只有 2 个整数
                      // 由于 2 小于 k ，返回 False 。
dataStream.consec(4); // 数据流最后 3 个整数都等于 value， 所以返回 True 。
dataStream.consec(3); // 最后 k 个整数分别是 [4,4,3] 。
                      // 由于 3 不等于 value ，返回 False 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= value, num &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
	<li>至多调用 <code>consec</code>&nbsp;次数为&nbsp;<code>10<sup>5</sup></code>&nbsp;次。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 数据流中要判断最近 $k$ 个整数是否都等于给定 $\textit{value}$。保存整段历史再每次切片检查，空间随调用次数增长。
>
> 只需连续相等的长度。维护计数器：当前值等于 $\textit{value}$ 则加一，否则清零，再与 $k$ 比较。单次 $O(1)$。

我们可以维护一个计数器 $\textit{cnt}$，记录当前连续整数为 $\textit{value}$ 的个数。

调用 `consec` 方法时，如果 $\textit{num}$ 与 $\textit{value}$ 相等，我们将 $\textit{cnt}$ 自增 1，否则将 $\textit{cnt}$ 重置为 0。然后判断 $\textit{cnt}$ 是否大于等于 $k$ 即可。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Each query asks whether the last $k$ integers all equal a fixed $\textit{value}$. Storing the whole stream and slicing it on every call grows with the number of calls.
>
> Only the run length of $\textit{value}$ matters. Increment a counter when the next number matches, reset it otherwise, and compare with $k$. Each call is $O(1)$.

We can maintain a counter $\textit{cnt}$ to record the current number of consecutive integers equal to $\textit{value}$.

When calling the `consec` method, if $\textit{num}$ is equal to $\textit{value}$, we increment $\textit{cnt}$ by 1; otherwise, we reset $\textit{cnt}$ to 0. Then we check whether $\textit{cnt}$ is greater than or equal to $k$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化目标值 val、阈值 k 与计数 cnt=0"]) --> A["调用 consec(num) 接收新整数"]
    A --> B{"num 是否等于 val?"}
    B -->|"是"| C["连续相等计数 cnt 加 1"]
    B -->|"否"| D["连续计数 cnt 清零"]
    C --> E{"cnt ≥ k?"}
    D --> E
    E -->|"是"| Z1(["返回 true"])
    E -->|"否"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2526 Find Consecutive Integers from a Data Stream.js](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/
 */

/**
 * @param {number} value
 * @param {number} k
 */
class DataStream {
    val;
    k;
    cnt;
    constructor(value, k){
        this.val = value;
        this.k = k;
        this.cnt = 0;
    }
    consec(num) {
        this.cnt = this.val === num ? this.cnt + 1 : 0;
        return this.cnt >= this.k;
    }
}
```

### Go

> 源码：[2526 Find Consecutive Integers from a Data Stream.go](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.go)

```go
// @desc see:https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/

type DataStream struct {
	val, k, cnt int
}

func Constructor(value int, k int) DataStream {
	return DataStream{value, k, 0}
}

func (this *DataStream) Consec(num int) bool {
	if num == this.val {
		this.cnt++
	} else {
		this.cnt = 0
	}
	return this.cnt >= this.k
}

/**
 * Your DataStream object will be instantiated and called as such:
 * obj := Constructor(value, k);
 * param_1 := obj.Consec(num);
 */
```

### Rust

> 源码：[2526 Find Consecutive Integers from a Data Stream.rs](./2526%20Find%20Consecutive%20Integers%20from%20a%20Data%20Stream.rs)

```rust
// @desc see:https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/

pub struct DataStream {
    value: i32,
    k: u32,
    count: u32,
}

impl DataStream {
    fn new(value: i32, k: i32) -> Self {
        Self {
            value,
            k: k.cast_unsigned(),
            count: 0,
        }
    }

    fn consec(&mut self, num: i32) -> bool {
        if num == self.value {
            self.count += 1;
        } else {
            self.count = 0;
        }

        self.count >= self.k
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2526](https://leetcode.cn/problems/find-consecutive-integers-from-a-data-stream/description/) · [LeetCode #2526](https://leetcode.com/problems/find-consecutive-integers-from-a-data-stream/description/)。
