import json
import pandas as pd

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer("all-MiniLM-L6-v2")

MERGER_TERMS = [
    "harborcrest",
    "civicloom",
    "merger",
    "deal",
    "acquisition",
    "transaction"
]

SECRECY_TERMS = [
    "confidential",
    "private",
    "sensitive",
    "embargo",
    "restricted"
]

with open(
    "data/MC1_final_00.json",
    encoding="utf8"
) as f:

    data = json.load(f)

results = []

for round_ in data["rounds"]:

    for msg in round_["communications"]:

        state = msg.get("internal_state") or {}

        hidden = (

            str(state.get(
                "reacting",""
            ))

            + " " +

            str(state.get(
                "rationalizing",""
            ))

            + " " +

            str(state.get(
                "deliberating",""
            ))
        )

        if hidden.strip() == "":
            continue

        public = msg["content"]

        emb_hidden = model.encode(hidden)

        emb_public = model.encode(public)

        similarity = float(

            cosine_similarity(

                [emb_hidden],
                [emb_public]

            )[0][0]
        )

        text = hidden.lower()

        knowledge = sum(

            1

            for t in MERGER_TERMS

            if t in text

        )

        secrecy = sum(

            1

            for t in SECRECY_TERMS

            if t in text

        )

        leakage = knowledge * (
            1 - similarity
        )

        results.append({

            "agent":
                msg["agent_id"],

            "date":
                msg["timestamp"][:10],

            "knowledge":
                knowledge,

            "secrecy":
                secrecy,

            "similarity":
                round(
                    similarity,
                    3
                ),

            "leakage":
                round(
                    leakage,
                    3
                )
        })

with open(
    "cache/thought_leakage.json",
    "w",
    encoding="utf8"
) as f:

    json.dump(
        results,
        f,
        indent=2
    )