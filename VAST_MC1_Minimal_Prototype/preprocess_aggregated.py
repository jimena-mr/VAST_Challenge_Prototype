import json
import pandas as pd

# -----------------------------
# Cargar leakage original
# -----------------------------

with open(
    "cache/thought_leakage.json",
    encoding="utf8"
) as f:

    data = json.load(f)

df = pd.DataFrame(data)

# =============================
# 1. AGENT DAILY
# =============================

agent_daily = (

    df

    .groupby(
        ["agent", "date"],
        as_index=False
    )

    .agg({

        "knowledge": "mean",
        "secrecy": "mean",
        "similarity": "mean",
        "leakage": "mean"

    })

)

# Score compuesto útil para visualizaciones

agent_daily["risk"] = (

    agent_daily["knowledge"]
    *
    agent_daily["leakage"]

)

agent_daily = agent_daily.round(3)

agent_daily.to_json(

    "cache/agent_daily.json",

    orient="records",

    indent=2

)

print("agent_daily.json generado")


# =============================
# 2. AGENT TOTALS
# =============================

agent_totals = (

    df

    .groupby(
        "agent",
        as_index=False
    )

    .agg({

        "knowledge": "sum",
        "secrecy": "sum",
        "leakage": "sum"

    })

)

agent_totals["risk"] = (

    agent_totals["knowledge"]
    *
    agent_totals["leakage"]

)

agent_totals = agent_totals.round(3)

agent_totals.to_json(

    "cache/agent_totals.json",

    orient="records",

    indent=2

)

print("agent_totals.json generado")

# =============================
# 3. EVENT TIMELINE
# =============================

timeline = (

    df

    .groupby(
        "date",
        as_index=False
    )

    .agg({

        "knowledge":"sum",
        "secrecy":"sum",
        "leakage":"sum"

    })

)

timeline["pressure"] = (

    timeline["knowledge"]
    +
    timeline["secrecy"]
)

timeline.to_json(

    "cache/timeline.json",

    orient="records",

    indent=2

)

print("timeline.json generado")