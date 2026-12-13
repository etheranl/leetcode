# @desc see:https://leetcode.com/problems/create-a-dataframe-from-list/description/

import pandas as pd


def createDataframe(student_data: list[list[int]]) -> pd.DataFrame:
    return pd.DataFrame(student_data, columns=['student_id', 'age'])
