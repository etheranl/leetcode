// @desc see:https://leetcode.com/problems/design-task-manager/description/

use std::collections::{BTreeSet, HashMap};

struct TaskManager {
    tasks: HashMap<i32, (i32, i32)>,
    ordered: BTreeSet<(i32, i32)>,
}

impl TaskManager {
    fn new(tasks: Vec<Vec<i32>>) -> Self {
        let mut tm = Self {
            tasks: HashMap::new(),
            ordered: BTreeSet::new(),
        };
        for task in tasks {
            tm.add(task[0], task[1], task[2]);
        }
        tm
    }

    fn add(&mut self, user_id: i32, task_id: i32, priority: i32) {
        self.tasks.insert(task_id, (user_id, priority));
        self.ordered.insert((priority, task_id));
    }

    fn edit(&mut self, task_id: i32, new_priority: i32) {
        if let Some(&(user_id, old_priority)) = self.tasks.get(&task_id) {
            self.ordered.remove(&(old_priority, task_id));
            self.tasks.insert(task_id, (user_id, new_priority));
            self.ordered.insert((new_priority, task_id));
        }
    }

    fn rmv(&mut self, task_id: i32) {
        if let Some((_, priority)) = self.tasks.remove(&task_id) {
            self.ordered.remove(&(priority, task_id));
        }
    }

    fn exec_top(&mut self) -> i32 {
        if let Some((_, task_id)) = self.ordered.pop_last() {
            if let Some((user_id, _)) = self.tasks.remove(&task_id) {
                return user_id;
            }
        }
        -1
    }
}
