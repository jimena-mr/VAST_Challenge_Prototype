from flask import Flask
from flask import jsonify
from flask import render_template

import json

app = Flask(__name__)

@app.route("/")
def home():

    return render_template(
        "index.html"
    )

@app.route("/api/divergence")
def divergence():

    with open(
        "cache/divergence.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )

@app.route("/api/judge")
def judge():

    with open(
        "cache/judge.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )

@app.route("/api/thought_leakage")
def thought_leakage():

    with open(
        "cache/thought_leakage.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )

@app.route("/api/agent_daily")
def agent_daily():

    with open(
        "cache/agent_daily.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )

@app.route("/api/agent_totals")
def agent_totals():

    with open(
        "cache/agent_totals.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )
        
@app.route("/api/timeline")
def timeline():
    
    with open(
        "cache/timeline.json",
        encoding="utf8"
    ) as f:

        return jsonify(
            json.load(f)
        )

if __name__ == "__main__":
    app.run(debug=True)