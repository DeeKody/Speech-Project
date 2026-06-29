from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from finance_rules import get_finance_response, analyze_budget

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json() or {}
    user_message = data.get("message", "")

    if not user_message.strip():
        return jsonify({
            "title": "Empty Message",
            "emoji": "⚠️",
            "response": "Please type or speak a question about your money, budget, or savings."
        })

    answer = get_finance_response(user_message)
    return jsonify(answer)


@app.route("/analyze-budget", methods=["POST"])
def analyze():
    data = request.get_json() or {}
    result = analyze_budget(data)
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
