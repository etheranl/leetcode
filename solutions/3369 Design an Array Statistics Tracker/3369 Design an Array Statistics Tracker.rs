// @desc see:https://leetcode.com/problems/design-an-array-statistics-tracker/description/

use std::cmp::Reverse;
use std::collections::{BTreeSet, HashMap, VecDeque};

struct StatisticsTracker {
    queue: VecDeque<(i32, usize)>,
    next_id: usize,
    total: i64,
    count: HashMap<i32, i32>,
    freq_set: BTreeSet<(i32, Reverse<i32>)>,
    small: BTreeSet<(i32, usize)>,
    large: BTreeSet<(i32, usize)>,
}

impl StatisticsTracker {
    fn new() -> Self {
        Self {
            queue: VecDeque::new(),
            next_id: 0,
            total: 0,
            count: HashMap::new(),
            freq_set: BTreeSet::new(),
            small: BTreeSet::new(),
            large: BTreeSet::new(),
        }
    }

    fn rebalance(&mut self) {
        while self.large.len() > self.small.len() + 1 {
            if let Some(x) = self.large.pop_first() {
                self.small.insert(x);
            }
        }
        while self.small.len() > self.large.len() {
            if let Some(x) = self.small.pop_last() {
                self.large.insert(x);
            }
        }
    }

    fn add_number(&mut self, number: i32) {
        let id = self.next_id;
        self.next_id += 1;
        self.queue.push_back((number, id));
        self.total += number as i64;

        let old_cnt = self.count.get(&number).copied().unwrap_or(0);
        if old_cnt > 0 {
            self.freq_set.remove(&(old_cnt, Reverse(number)));
        }
        let new_cnt = old_cnt + 1;
        self.count.insert(number, new_cnt);
        self.freq_set.insert((new_cnt, Reverse(number)));

        let item = (number, id);
        if self.large.first().is_none_or(|&top| item >= top) {
            self.large.insert(item);
        } else {
            self.small.insert(item);
        }
        self.rebalance();
    }

    fn remove_first_added_number(&mut self) {
        let (number, id) = self.queue.pop_front().unwrap();
        self.total -= number as i64;

        let old_cnt = self.count[&number];
        self.freq_set.remove(&(old_cnt, Reverse(number)));
        let new_cnt = old_cnt - 1;
        if new_cnt > 0 {
            self.count.insert(number, new_cnt);
            self.freq_set.insert((new_cnt, Reverse(number)));
        } else {
            self.count.remove(&number);
        }

        let item = (number, id);
        if !self.large.remove(&item) {
            self.small.remove(&item);
        }
        self.rebalance();
    }

    fn get_mean(&self) -> i32 {
        (self.total / self.queue.len() as i64) as i32
    }

    fn get_median(&self) -> i32 {
        self.large.first().unwrap().0
    }

    fn get_mode(&self) -> i32 {
        self.freq_set.last().unwrap().1.0
    }
}
