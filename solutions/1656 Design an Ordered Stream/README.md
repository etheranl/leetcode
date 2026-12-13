# [1656. 设计有序流 (Design an Ordered Stream)](https://leetcode.cn/problems/design-an-ordered-stream/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/design-an-ordered-stream/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-an-ordered-stream/description/) | 源码：[JavaScript](./1656%20Design%20an%20Ordered%20Stream.js) · [Go](./1656%20Design%20an%20Ordered%20Stream.go) · [Rust](./1656%20Design%20an%20Ordered%20Stream.rs)

## 题目描述

<p>有 <code>n</code> 个 <code>(id, value)</code> 对，其中 <code>id</code> 是 <code>1</code> 到 <code>n</code> 之间的一个整数，<code>value</code> 是一个字符串。不存在 <code>id</code> 相同的两个 <code>(id, value)</code> 对。</p>

<p>设计一个流，以 <strong>任意</strong> 顺序获取 <code>n</code> 个 <code>(id, value)</code> 对，并在多次调用时 <strong>按 <code>id</code> 递增的顺序</strong> 返回一些值。</p>

<p>实现 <code>OrderedStream</code> 类：</p>

<ul>
	<li><code>OrderedStream(int n)</code> 构造一个能接收 <code>n</code> 个值的流，并将当前指针 <code>ptr</code> 设为 <code>1</code> 。</li>
	<li><code>String[] insert(int id, String value)</code> 向流中存储新的 <code>(id, value)</code> 对。存储后：
	<ul>
		<li>如果流存储有 <code>id = ptr</code> 的 <code>(id, value)</code> 对，则找出从 <code>id = ptr</code> 开始的 <strong>最长 id 连续递增序列</strong> ，并 <strong>按顺序</strong> 返回与这些 id 关联的值的列表。然后，将 <code>ptr</code> 更新为最后那个  <code>id + 1</code> 。</li>
		<li>
		<p>否则，返回一个空列表。</p>
		</li>
	</ul>
	</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<p><strong><img alt="" src="./images/q1.gif" style="width: 682px; height: 240px;" /></strong></p>

<pre>
<strong>输入</strong>
["OrderedStream", "insert", "insert", "insert", "insert", "insert"]
[[5], [3, "ccccc"], [1, "aaaaa"], [2, "bbbbb"], [5, "eeeee"], [4, "ddddd"]]
<strong>输出</strong>
[null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]

<strong>解释</strong>
OrderedStream os= new OrderedStream(5);
os.insert(3, "ccccc"); // 插入 (3, "ccccc")，返回 []
os.insert(1, "aaaaa"); // 插入 (1, "aaaaa")，返回 ["aaaaa"]
os.insert(2, "bbbbb"); // 插入 (2, "bbbbb")，返回 ["bbbbb", "ccccc"]
os.insert(5, "eeeee"); // 插入 (5, "eeeee")，返回 []
os.insert(4, "ddddd"); // 插入 (4, "ddddd")，返回 ["ddddd", "eeeee"]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= n <= 1000</code></li>
	<li><code>1 <= id <= n</code></li>
	<li><code>value.length == 5</code></li>
	<li><code>value</code> 仅由小写字母组成</li>
	<li>每次调用 <code>insert</code> 都会使用一个唯一的 <code>id</code></li>
	<li>恰好调用 <code>n</code> 次 <code>insert</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组模拟

> **思考**
>
> 插入带编号的值，只有从当前指针起连续已填的一段才能输出。 $n$ 次插入各用不同编号，数组下标即编号。
>
> 写入 $\textit{data}[\textit{idKey}]$ 后，只要 $\textit{ptr}$ 处非空就弹出并右移指针，返回这段列表。

我们可以使用一个长度为 $n + 1$ 的数组 $\textit{data}$ 来模拟这个流，其中 $\textit{data}[i]$ 表示 $id = i$ 的值。同时，我们使用一个指针 $\textit{ptr}$ 来表示当前的位置。初始时 $\textit{ptr} = 1$。

在插入一个新的 $(\textit{idKey}, \textit{value})$ 对时，我们将 $\textit{data}[\textit{idKey}]$ 更新为 $\textit{value}$。然后，我们从 $\textit{ptr}$ 开始，依次将 $\textit{data}[\textit{ptr}]$ 加入答案中，直到 $\textit{data}[\textit{ptr}]$ 为空。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数据流的长度。

## Solution Explanation (English)

### Solution 1: Array Simulation

> **Thinking**
>
> Inserts carry ids; only the contiguous filled prefix starting at the pointer may be emitted. Each id is used once, so an array indexed by id is enough.
>
> After writing $\textit{data}[\textit{idKey}]$, emit while $\textit{ptr}$ is occupied and advance the pointer.

We can use an array $\textit{data}$ of length $n + 1$ to simulate this stream, where $\textit{data}[i]$ represents the value of $id = i$. At the same time, we use a pointer $\textit{ptr}$ to represent the current position. Initially, $\textit{ptr} = 1$.

When inserting a new $(\textit{idKey}, \textit{value})$ pair, we update $\textit{data}[\textit{idKey}]$ to $\textit{value}$. Then, starting from $\textit{ptr}$, we sequentially add $\textit{data}[\textit{ptr}]$ to the answer until $\textit{data}[\textit{ptr}]$ is empty.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the data stream.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化流大小 n 与指针 ptr = 1"]) --> A["开长 n + 1 数组 data"]
    A --> B["调用 insert(idKey, value) 写入 data[idKey]"]
    B --> C["创建本次结果列表 ans"]
    C --> D{"data[ptr] 是否非空?"}
    D -->|"是"| E["将 data[ptr] 加入 ans 并 ptr 加 1"]
    E --> D
    D -->|"否"| Z(["返回有序连续段 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1656 Design an Ordered Stream.js](./1656%20Design%20an%20Ordered%20Stream.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-an-ordered-stream/description/
 */

/**
 * @param {number} n
 */
class OrderedStream {
    ptr;
    data;
    constructor(n){
        this.ptr = 1;
        this.data = Array(n + 1);
    }
    insert(idKey, value) {
        this.data[idKey] = value;
        const ans = [];
        while(this.data[this.ptr]){
            ans.push(this.data[this.ptr++]);
        }
        return ans;
    }
}
```

### Go

> 源码：[1656 Design an Ordered Stream.go](./1656%20Design%20an%20Ordered%20Stream.go)

```go
// @desc see:https://leetcode.com/problems/design-an-ordered-stream/description/

type OrderedStream struct {
	ptr  int
	data []string
}

func Constructor(n int) OrderedStream {
	return OrderedStream{
		ptr:  1,
		data: make([]string, n+1),
	}
}

func (this *OrderedStream) Insert(idKey int, value string) []string {
	this.data[idKey] = value
	var ans []string
	for this.ptr < len(this.data) && this.data[this.ptr] != "" {
		ans = append(ans, this.data[this.ptr])
		this.ptr++
	}
	return ans
}

/**
 * Your OrderedStream object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Insert(idKey,value);
 */
```

### Rust

> 源码：[1656 Design an Ordered Stream.rs](./1656%20Design%20an%20Ordered%20Stream.rs)

```rust
// @desc see:https://leetcode.com/problems/design-an-ordered-stream/description/

struct OrderedStream {
    ptr: usize,
    data: Vec<Option<String>>,
}

impl OrderedStream {
    fn new(n: i32) -> Self {
        OrderedStream {
            ptr: 1,
            data: vec![None; (n + 1) as usize],
        }
    }

    fn insert(&mut self, id_key: i32, value: String) -> Vec<String> {
        self.data[id_key as usize] = Some(value);
        let mut ans = Vec::new();
        while self.ptr < self.data.len() && self.data[self.ptr].is_some() {
            ans.push(self.data[self.ptr].take().unwrap());
            self.ptr += 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1656](https://leetcode.cn/problems/design-an-ordered-stream/description/) · [LeetCode #1656](https://leetcode.com/problems/design-an-ordered-stream/description/)。
