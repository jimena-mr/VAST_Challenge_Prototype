import json
import pandas as pd


def load_data(path):

    with open(path, encoding="utf8") as f:
        data = json.load(f)

    rows = []

    for r in data["rounds"]:

        for msg in r["communications"]:

            state = msg.get("internal_state") or {}

            rows.append({

                "message_id": msg["message_id"],
                "agent": msg["agent_id"],
                "timestamp": msg["timestamp"],
                "channel": msg["channel"],

                "content": msg["content"],

                "reacting":
                    state.get("reacting",""),

                "rationalizing":
                    state.get("rationalizing",""),

                "deliberating":
                    state.get("deliberating","")

            })

    return pd.DataFrame(rows)