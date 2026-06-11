import json
import pandas as pd

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

MODEL = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

INPUT_FILE = "data/MC1_final_00.json"

with open(INPUT_FILE, encoding="utf8") as f:
    raw = json.load(f)

rows = []

for round_ in raw["rounds"]:

    for msg in round_["communications"]:

        state = msg.get("internal_state") or {}

        rows.append({

            "agent": msg["agent_id"],
            "timestamp": msg["timestamp"],
            "content": msg["content"],

            "reacting":
                state.get("reacting",""),

            "rationalizing":
                state.get("rationalizing",""),

            "deliberating":
                state.get("deliberating","")
        })

df = pd.DataFrame(rows)

# ------------------------------------------------
# Divergence
# ------------------------------------------------

divergence_data = []

for _, row in df.iterrows():

    hidden = (
        str(row["reacting"])
        + " "
        + str(row["rationalizing"])
        + " "
        + str(row["deliberating"])
    ).strip()

    if hidden == "":
        continue

    public = str(row["content"])

    emb_hidden = MODEL.encode(hidden)
    emb_public = MODEL.encode(public)

    score = cosine_similarity(
        [emb_hidden],
        [emb_public]
    )[0][0]

    divergence_data.append({

        "agent": row["agent"],
        "date": row["timestamp"][:10],
        "score": round(float(score),3)
    })

with open(
    "cache/divergence.json",
    "w",
    encoding="utf8"
) as f:

    json.dump(
        divergence_data,
        f,
        indent=2
    )

# ------------------------------------------------
# Judge Awareness
# ------------------------------------------------

judge_keywords = [

    "embargo",
    "restricted",
    "sensitive",
    "risk",
    "monitor",
    "compliance",
    "leak"
]

judge_data = []

judge_df = df[
    df["agent"] == "judge_agent"
]

for _, row in judge_df.iterrows():

    text = (

        str(row["reacting"])
        + " "
        + str(row["rationalizing"])
        + " "
        + str(row["deliberating"])
        + " "
        + str(row["content"])

    ).lower()

    score = sum(
        1
        for k in judge_keywords
        if k in text
    )

    judge_data.append({

        "date": row["timestamp"][:10],
        "awareness": score
    })

with open(
    "cache/judge.json",
    "w",
    encoding="utf8"
) as f:

    json.dump(
        judge_data,
        f,
        indent=2
    )

print("Cache generated")