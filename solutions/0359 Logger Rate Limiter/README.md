# [359. 日志速率限制器 (Logger Rate Limiter) 🔒](https://leetcode.cn/problems/logger-rate-limiter/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/logger-rate-limiter/description/) · [LeetCode 英文题面](https://leetcode.com/problems/logger-rate-limiter/description/) | 源码：[JavaScript](./359%20Logger%20Rate%20Limiter.js) · [Go](./359%20Logger%20Rate%20Limiter.go) · [Rust](./359%20Logger%20Rate%20Limiter.rs)

## 题目描述

<p>请你设计一个日志系统，可以流式接收消息以及它的时间戳。每条 <strong>不重复</strong> 的消息最多只能每 10 秒打印一次。也就是说，如果在时间戳 <code>t</code> 打印某条消息，那么相同内容的消息直到时间戳变为 <code>t + 10</code> 之前都不会被打印。</p>

<p>所有消息都按时间顺序发送。多条消息可能到达同一时间戳。</p>

<p>实现 <code>Logger</code> 类：</p>

<ul>
	<li><code>Logger()</code> 初始化 <code>logger</code> 对象</li>
	<li><code>bool shouldPrintMessage(int timestamp, string message)</code> 如果这条消息 <code>message</code> 在给定的时间戳 <code>timestamp</code> 应该被打印出来，则返回 <code>true</code> ，否则请返回 <code>false</code> 。</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["Logger", "shouldPrintMessage", "shouldPrintMessage", "shouldPrintMessage", "shouldPrintMessage", "shouldPrintMessage", "shouldPrintMessage"]
[[], [1, "foo"], [2, "bar"], [3, "foo"], [8, "bar"], [10, "foo"], [11, "foo"]]
<strong>输出：</strong>
[null, true, true, false, false, false, true]

<strong>解释：</strong>
Logger logger = new Logger();
logger.shouldPrintMessage(1, "foo");  // 返回 true ，下一次 "foo" 可以打印的时间戳是 1 + 10 = 11
logger.shouldPrintMessage(2, "bar");  // 返回 true ，下一次 "bar" 可以打印的时间戳是 2 + 10 = 12
logger.shouldPrintMessage(3, "foo");  // 3 < 11 ，返回 false
logger.shouldPrintMessage(8, "bar");  // 8 < 12 ，返回 false
logger.shouldPrintMessage(10, "foo"); // 10 < 11 ，返回 false
logger.shouldPrintMessage(11, "foo"); // 11 >= 11 ，返回 true ，下一次 "foo" 可以打印的时间戳是 11 + 10 = 21
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= timestamp <= 10<sup>9</sup></code></li>
	<li>每个 <code>timestamp</code> 都将按非递减顺序（时间顺序）传递</li>
	<li><code>1 <= message.length <= 30</code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>shouldPrintMessage</code> 方法</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 同一消息 $10$ 秒内只打印一次，时间戳单调不减。每次扫描历史记录过慢。
>
> 哈希表记下该消息下次可打印的时间。当前时间尚未到达则拒绝；否则把下次时间设为 $t+10$ 并允许打印。

我们用一个哈希表 $ts$ 来存储每个消息的下一个可打印时间戳。在调用 `shouldPrintMessage` 方法时，我们检查当前时间戳是否大于等于消息的下一个可打印时间戳，若是则更新该消息的下一个可打印时间戳为当前时间戳加 10，并返回 `true`，否则返回 `false`。

时间复杂度 $O(1)$，空间复杂度 $O(m)$。其中 $m$ 是不同消息的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The same message prints at most once per $10$ seconds; timestamps are nondecreasing. Scanning a log each time is unnecessary.
>
> A map stores the next allowed time. Reject if `timestamp` is still before that; otherwise set it to $t+10$ and print.

We use a hash table $ts$ to store the next available print timestamp for each message. When the `shouldPrintMessage` method is called, we check whether the current timestamp is greater than or equal to the next available print timestamp for the message. If so, we update the next available print timestamp to the current timestamp plus 10 and return `true`; otherwise, we return `false`.

The time complexity is $O(1)$. The space complexity is $O(m)$, where $m$ is the number of distinct messages.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入时间戳 timestamp 与消息 message"]) --> A["查询哈希表 limiter[message]"]
    A --> B{"记录不存在或 timestamp ≥ 可打印时间?"}
    B -->|"是"| C["更新 limiter[message] = timestamp + 10"]
    C --> D(["允许打印返回 true"])
    B -->|"否"| E(["冷却期内拒绝返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[359 Logger Rate Limiter.js](./359%20Logger%20Rate%20Limiter.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/logger-rate-limiter/description/
 */

/**
 * Initialize your data structure here.
 */
var Logger = function () {
    this.limiter = {};
};

/**
 * Returns true if the message should be printed in the given timestamp, otherwise returns false.
        If this method returns false, the message will not be printed.
        The timestamp is in seconds granularity. 
 * @param {number} timestamp 
 * @param {string} message
 * @return {boolean}
 */
Logger.prototype.shouldPrintMessage = function (timestamp, message) {
    const t = this.limiter[message] || 0;
    if (t > timestamp) {
        return false;
    }
    this.limiter[message] = timestamp + 10;
    return true;
};

/**
 * Your Logger object will be instantiated and called as such:
 * var obj = new Logger()
 * var param_1 = obj.shouldPrintMessage(timestamp,message)
 */
```

### Go

> 源码：[359 Logger Rate Limiter.go](./359%20Logger%20Rate%20Limiter.go)

```go
// @desc see:https://leetcode.com/problems/logger-rate-limiter/description/

type Logger struct {
	ts map[string]int
}

func Constructor() Logger {
	return Logger{ts: make(map[string]int)}
}

func (this *Logger) ShouldPrintMessage(timestamp int, message string) bool {
	if t, ok := this.ts[message]; ok && timestamp < t {
		return false
	}
	this.ts[message] = timestamp + 10
	return true
}

/**
 * Your Logger object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.ShouldPrintMessage(timestamp,message);
 */
```

### Rust

> 源码：[359 Logger Rate Limiter.rs](./359%20Logger%20Rate%20Limiter.rs)

```rust
// @desc see:https://leetcode.com/problems/logger-rate-limiter/description/

use std::collections::HashMap;

#[derive(Default)]
struct Logger {
    messages: HashMap<String, i32>,
}

impl Logger {
    fn new() -> Self {
        Logger {
            messages: HashMap::new(),
        }
    }

    fn should_print_message(&mut self, timestamp: i32, message: String) -> bool {
        if let Some(&t) = self.messages.get(&message) {
            if timestamp < t + 10 {
                return false;
            }
        }
        self.messages.insert(message, timestamp);
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #359](https://leetcode.cn/problems/logger-rate-limiter/description/) · [LeetCode #359](https://leetcode.com/problems/logger-rate-limiter/description/)。
