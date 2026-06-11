import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

from services.embeddings import embed


def hidden_public_similarity(row):

    hidden = (
        str(row["reacting"])
        + " "
        + str(row["rationalizing"])
        + " "
        + str(row["deliberating"])
    )

    public = str(row["content"])

    h = embed(hidden).reshape(1,-1)
    p = embed(public).reshape(1,-1)

    sim = cosine_similarity(h,p)

    return float(sim[0][0])


def judge_awareness(text):

    keywords = [

        "sensitive",
        "risk",
        "embargo",
        "restricted",
        "compliance",
        "monitor",
        "leak"
    ]

    text = str(text).lower()

    score = 0

    for k in keywords:

        if k in text:
            score += 1

    return score