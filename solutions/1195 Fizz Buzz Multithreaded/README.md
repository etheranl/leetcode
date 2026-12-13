# [1195. 多线程 Fizz Buzz (Fizz Buzz Multithreaded)](https://leetcode.cn/problems/fizz-buzz-multithreaded/description/)

> **难度**：中等 (`Medium`) | **分类**：`Concurrency` | **标签**：`多线程`
>
> [力扣中文题面](https://leetcode.cn/problems/fizz-buzz-multithreaded/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fizz-buzz-multithreaded/description/) | 源码：[Python](./1195%20Fizz%20Buzz%20Multithreaded.py)

## 题目描述

<p>编写一个可以从 1 到 n 输出代表这个数字的字符串的程序，但是：</p>

<ul>
	<li>如果这个数字可以被 3 整除，输出 "fizz"。</li>
	<li>如果这个数字可以被 5 整除，输出 "buzz"。</li>
	<li>如果这个数字可以同时被 3 和 5 整除，输出 "fizzbuzz"。</li>
</ul>

<p>例如，当 <code>n = 15</code>，输出： <code>1, 2, fizz, 4, buzz, fizz, 7, 8, fizz, buzz, 11, fizz, 13, 14, fizzbuzz</code>。</p>

<p>假设有这么一个类：</p>

<pre>
class FizzBuzz {
  public FizzBuzz(int n) { ... }               // constructor
  public void fizz(printFizz) { ... }          // only output "fizz"
  public void buzz(printBuzz) { ... }          // only output "buzz"
  public void fizzbuzz(printFizzBuzz) { ... }  // only output "fizzbuzz"
  public void number(printNumber) { ... }      // only output the numbers
}</pre>

<p>请你实现一个有四个线程的多线程版  <code>FizzBuzz</code>， 同一个 <code>FizzBuzz</code> 实例会被如下四个线程使用：</p>

<ol>
	<li>线程A将调用 <code>fizz()</code> 来判断是否能被 3 整除，如果可以，则输出 <code>fizz</code>。</li>
	<li>线程B将调用 <code>buzz()</code> 来判断是否能被 5 整除，如果可以，则输出 <code>buzz</code>。</li>
	<li>线程C将调用 <code>fizzbuzz()</code> 来判断是否同时能被 3 和 5 整除，如果可以，则输出 <code>fizzbuzz</code>。</li>
	<li>线程D将调用 <code>number()</code> 来实现输出既不能被 3 整除也不能被 5 整除的数字。</li>
</ol>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li>本题已经提供了打印字符串的相关方法，如 <code>printFizz()</code> 等，具体方法名请参考答题模板中的注释部分。</li>
</ul>

<p> </p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 四个线程分别打印 `fizz`、`buzz`、`fizzbuzz` 与数字，且须按 $1..n$ 的顺序。用 `number` 线程持有主许可，按 $i$ 是否被 $3$、 $5$ 整除唤醒对应线程；被唤醒者打印后交还主许可。非倍数则 `number` 自己打印并立即释放，保证同一时刻只有一种输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Four threads print `fizz`, `buzz`, `fizzbuzz`, and numbers, in order $1..n$. The `number` thread holds the main permit and, by divisibility of $i$ by $3$ and $5$, releases the matching thread; that thread prints and returns the permit. Otherwise `number` prints $i$ itself, so only one output proceeds at a time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 n、当前值与条件锁"]) --> A["线程加锁等待匹配当前数 i"]
    A --> B{"i 被 3 和 5 整除?"}
    B -->|"是"| C["fizzbuzz 线程输出并唤醒"]
    B -->|"否"| D{"i 仅被 3 或 5 整除?"}
    D -->|"是"| E["对应 fizz 或 buzz 线程输出"]
    D -->|"否"| F["number 线程直接输出数字 i"]
    C --> G["i 递增并 notifyAll 直至超出 n"]
    E --> G
    F --> G
    G --> Z(["四线程同步结束"])
```

## 代码实现 / Implementation

### Python

> 源码：[1195 Fizz Buzz Multithreaded.py](./1195%20Fizz%20Buzz%20Multithreaded.py)

```python
# @desc see:https://leetcode.com/problems/fizz-buzz-multithreaded/description/

# Time:  O(n)
# Space: O(1)

import threading


class FizzBuzz(object):
    def __init__(self, n):
        self.__n = n
        self.__curr = 0
        self.__cv = threading.Condition()

    # printFizz() outputs "fizz"
    def fizz(self, printFizz):
        """
        :type printFizz: method
        :rtype: void
        """
        for i in xrange(1, self.__n+1):
            with self.__cv:
                while self.__curr % 4 != 0:
                    self.__cv.wait()
                self.__curr += 1
                if i % 3 == 0 and i % 5 != 0:
                    printFizz()
                self.__cv.notify_all()

    # printBuzz() outputs "buzz"
    def buzz(self, printBuzz):
        """
        :type printBuzz: method
        :rtype: void
        """
        for i in xrange(1, self.__n+1):
            with self.__cv:
                while self.__curr % 4 != 1:
                    self.__cv.wait()
                self.__curr += 1
                if i % 3 != 0 and i % 5 == 0:
                    printBuzz()
                self.__cv.notify_all()

    # printFizzBuzz() outputs "fizzbuzz"
    def fizzbuzz(self, printFizzBuzz):
        """
        :type printFizzBuzz: method
        :rtype: void
        """
        for i in xrange(1, self.__n+1):
            with self.__cv:
                while self.__curr % 4 != 2:
                    self.__cv.wait()
                self.__curr += 1
                if i % 3 == 0 and i % 5 == 0:
                    printFizzBuzz()
                self.__cv.notify_all()

    # printNumber(x) outputs "x", where x is an integer.
    def number(self, printNumber):
        """
        :type printNumber: method
        :rtype: void
        """
        for i in xrange(1, self.__n+1):
            with self.__cv:
                while self.__curr % 4 != 3:
                    self.__cv.wait()
                self.__curr += 1
                if i % 3 != 0 and i % 5 != 0:
                    printNumber(i)
                self.__cv.notify_all()
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #1195](https://leetcode.cn/problems/fizz-buzz-multithreaded/description/) · [LeetCode #1195](https://leetcode.com/problems/fizz-buzz-multithreaded/description/)。
